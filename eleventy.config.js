import fs from "node:fs";
import path from "node:path";

import { normalizeKey, LOCALES_DIR } from "./scripts/i18n-keys.mjs";

// Everything that isn't built from a template is copied as-is, the way GitHub Pages published the repo
// before there was a build: anything but names starting with "." or "_", minus the build's own files.
const NOT_PUBLISHED = new Set([
    "node_modules", "_site", "src", "scripts", LOCALES_DIR,
    "package.json", "package-lock.json", "eleventy.config.js",
]);

function addPassthroughFiles(eleventyConfig, dir = ".") {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name.startsWith(".") || entry.name.startsWith("_") || NOT_PUBLISHED.has(entry.name)) continue;
        const file = path.posix.join(dir, entry.name).replace(/^\.\//, "");
        if (entry.isDirectory()) addPassthroughFiles(eleventyConfig, file);
        // .html pages are templates (English-only pages, rendered at the same path); .njk are the localized pages
        else if (!/\.(html|njk)$/.test(entry.name)) eleventyConfig.addPassthroughCopy(file);
    }
}

// locales/<code>.json maps each English string, as it appears in the templates, to its translation.
let translations = {};
const missing = new Map();

function loadTranslations() {
    translations = {};
    missing.clear();
    for (const file of fs.readdirSync(LOCALES_DIR)) {
        if (!file.endsWith(".json")) continue;
        translations[path.basename(file, ".json")] = JSON.parse(fs.readFileSync(path.join(LOCALES_DIR, file), "utf8"));
    }
}

const numberFormats = new Map();
function formatNumber(value, code) {
    if (!numberFormats.has(code)) {
        // Western digits everywhere, Arabic included: the chart and its numbers are the same on every page
        numberFormats.set(code, new Intl.NumberFormat(code, { numberingSystem: "latn", maximumFractionDigits: 1 }));
    }
    return numberFormats.get(code).format(value);
}

// {name} in a string is filled in from the object passed to the shortcode, numbers formatted for the page's language
function fillPlaceholders(text, values, code) {
    if (!values) return text;
    return text.replace(/\{(\w+)\}/g, (match, name) => {
        if (!(name in values)) return match;
        const value = values[name];
        return typeof value === "number" ? formatNumber(value, code) : String(value);
    });
}

// Placeholders every translated string can use for links, filled in with the page language's version of each page
// ({download} is /download/ in English, /de/download/ in German...). {en} is the hreflang attribute for links to pages
// that are only in English (the changelog and privacy policy), empty on English pages.
const PAGE_LINKS = {
    home: "",
    download: "download/",
    troubleshooting: "troubleshooting.html",
    guide: "lan-party-file-sharing-guide/",
    vslocalsend: "vs-localsend/",
    vsdcpp: "vs-dcpp/",
    vsdlan: "vs-d-lan/",
};

function linkPlaceholders(locale) {
    const base = locale?.path ?? "/";
    const links = Object.fromEntries(Object.entries(PAGE_LINKS).map(([name, subpath]) => [name, base + subpath]));
    links.en = locale && locale.code !== "en" ? ' hreflang="en"' : "";
    // support.microsoft.com's language, for languages it translates its articles into (microsoftSupport in locales.json)
    links.mssupport = locale?.microsoftSupport ?? "en-us";
    return links;
}

// {% t %}English{% endt %} renders the page language's translation of the English between the tags, falling back to
// the English when there isn't one. ta is the same for an attribute value, and tj for text inside a JSON string.
function translator(kind) {
    return function (content, values) {
        const code = this.ctx?.locale?.code ?? "en";
        values = { ...linkPlaceholders(this.ctx?.locale), ...values };
        let text = content;
        if (code !== "en") {
            const key = normalizeKey(content, kind);
            const translated = translations[code]?.[key];
            if (translated === undefined) {
                if (!missing.has(code)) missing.set(code, new Set());
                missing.get(code).add(key);
            } else if (kind === "tj") {
                text = JSON.stringify(translated).slice(1, -1);
            } else if (kind === "ta") {
                text = translated.replace(/"/g, "&quot;");
            } else {
                text = translated;
            }
        }
        return fillPlaceholders(text, values, code);
    };
}

// The newest release, for the pages that show the current version and link to the offline installer: app/latest.json,
// the app's update feed. The deploy workflow puts the release's own copy there before building; the one in the repo is
// a stand-in for local builds. Whatever is missing or unusable is left out, and the pages hide what depends on it.
function latestRelease() {
    let latest;
    try {
        latest = JSON.parse(fs.readFileSync("app/latest.json", "utf8"));
    } catch {
        return {};
    }
    const release = {};
    if (typeof latest.version === "string" && latest.version) {
        release.version = latest.version;
        // MSIX versions have four parts; the changelog leaves off a trailing .0
        release.shortVersion = latest.version.replace(/^(\d+\.\d+\.\d+)\.0$/, "$1");
    }
    if (!isNaN(new Date(latest.releasedAt))) release.releasedAt = latest.releasedAt;
    for (const file of ["setup", "bundle"]) {
        if (typeof latest[`${file}Url`] === "string") release[`${file}Url`] = latest[`${file}Url`];
        if (latest[`${file}Size`] > 0) release[`${file}Size`] = latest[`${file}Size`];
    }
    return release;
}

function escapeHtml(text) {
    return String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// The download page's "LANBucket 1.5.0, released October 6, 2026" line: a translated string with an empty <span> for
// the version and an empty <time> for the date, which this fills in. The page's script does the same in the browser
// when a newer release has come out since the build, so the two write the date the same way.
function fillReleaseDetails(html, release, code) {
    const date = new Date(release.releasedAt).toLocaleDateString(code, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
    const version = '<span data-latest="version"></span>';
    const time = '<time data-latest="date"></time>';
    if (!html.includes(version) || !html.includes(time)) {
        throw new Error(`[${code}] The release line needs both ${version} and ${time}: ${html}`);
    }
    return html
        .replace(version, `<span data-latest="version">${escapeHtml(release.shortVersion)}</span>`)
        .replace(time, `<time data-latest="date" datetime="${escapeHtml(release.releasedAt)}">${escapeHtml(date)}</time>`);
}

// A file's size in MB as Windows counts them (1 MB = 1024 × 1024 bytes), written the way the page's script writes it
function megabytes(bytes, code) {
    const format = new Intl.NumberFormat(code, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return `${format.format(bytes / 1048576)} MB`;
}

// The language menu's flags: just the ones src/_data/locales.json uses, from the flag-icons package (MIT, its licence
// copied alongside). src/flags/ has lighter versions where the package's is needlessly heavy for a 20px icon.
function addFlags(eleventyConfig) {
    const locales = JSON.parse(fs.readFileSync("src/_data/locales.json", "utf8"));
    for (const flag of new Set(locales.map((l) => l.flag))) {
        const own = `src/flags/${flag}.svg`;
        const source = fs.existsSync(own) ? own : `node_modules/flag-icons/flags/4x3/${flag}.svg`;
        eleventyConfig.addPassthroughCopy({ [source]: `flags/${flag}.svg` });
    }
    eleventyConfig.addPassthroughCopy({ "node_modules/flag-icons/LICENSE": "flags/LICENSE.txt" });
}

export default function (eleventyConfig) {
    addPassthroughFiles(eleventyConfig);
    addFlags(eleventyConfig);

    eleventyConfig.addWatchTarget(`./${LOCALES_DIR}/`);
    eleventyConfig.on("eleventy.before", loadTranslations);
    eleventyConfig.on("eleventy.after", () => {
        for (const [code, keys] of missing) {
            console.warn(`[i18n] ${code}: ${keys.size} string(s) not translated, shown in English. Run npm run i18n:check for the list.`);
        }
    });

    // Pages keep the paths they always had (/changelog.html, not /changelog/); the localized pages set their own
    eleventyConfig.addGlobalData("permalink", () => (data) => `${data.page.filePathStem}.${data.page.outputFileExtension}`);

    eleventyConfig.addGlobalData("release", latestRelease);
    eleventyConfig.addFilter("releaseDetails", (html, release, code = "en") => fillReleaseDetails(String(html), release, code));
    eleventyConfig.addFilter("megabytes", (bytes, code = "en") => megabytes(bytes, code));

    for (const kind of ["t", "ta", "tj"]) eleventyConfig.addPairedShortcode(kind, translator(kind));

    // On a right-to-left page "DC++" shows as "++DC", and the ® after "Steam" lands on the wrong side of the word: the
    // plus signs and the mark take the direction of the text around them. An invisible left-to-right mark after each
    // keeps it with the name, in text, attributes and JSON-LD alike.
    eleventyConfig.addTransform("rtl-names", function (content) {
        if (!this.page.outputPath?.endsWith(".html") || !/<html[^>]* dir="rtl"/.test(content)) return content;
        return content
            .replace(/DC\+\+(?!‎)/g, "DC++‎")
            .replace(/(<sup class="tm-mark">&reg;<\/sup>)(?!‎)/g, "$1‎");
    });

    // {{ 5693 | num(locale.code) }}: a number written the way the page's language writes it
    eleventyConfig.addFilter("num", (value, code = "en") => formatNumber(value, code));

    return {
        dir: { input: ".", includes: "src/_includes", data: "src/_data", output: "_site" },
        templateFormats: ["njk", "html"],
        htmlTemplateEngine: "njk",
    };
}

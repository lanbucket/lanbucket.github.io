# LANBucket Changelog

---
## 1.6.5 - December 29, 2026

- Fixes various rare crashes and stability issues.
- Sanitizes input in a couple places to prevent corruption.
- Sizes under 1 KB are shown as a whole number of bytes. Before, 1000 to 1023 bytes was formatted like 0.977 KB e.g.
- Fixes UI quirk where files of size 0 bytes would have a blank Size column.

## 1.6.4 - December 15, 2026

- Various small tweaks to the Simplified Chinese localization to improve comprehension, as well as some usability tweaks for users in the PRC.
- Added a link to the "Troubleshooting" page under the "Help" menu.
- Some small fixes for the case where you have shared a folder and then its contents change out from underneath you, or when the contents have been "locked" by another running program.

## 1.6.3 - December 1, 2026

- **New Zip creation tool.** Under Tools -> Create Zip. This utility zips up a folder much faster than Windows.
- Shared files that are no longer available on the network are now grayed out.
- Fixes an edge case for mixed IPv6 and IPv4 networks causing connection churn. Not sure how common this issue is in deployment, but it was causing problems in my CI environment.
- Various UI cleanups and simplifications.
- Updated some dependencies.

## 1.6.2 - November 20, 2026

- **Various UI improvements.** I had a LAN party last week and received very useful feedback from my guests about various UI elements and flows. This update is largely based on that feedback.
- **Faster .zip extraction.** Extracting .zip files is roughly 2x faster than it was before, when extracting to fast SSDs.
- **Fixes for sharing a portable program in a folder.** Now running a program directly out of a shared folder should work more reliably in more cases. Before it was possible that the program would fail to open since its files would be open by LANBucket.
- **Added button to stop uploading.** In some cases, it might be necessary to manually stop uploading from a completed download. There is now an option to do that, and to resume it once stopped. 

## 1.6.1 - November 13, 2026

- **Improved tuning for multi-gig NICs.** This update substantially improves throughput for users on 2.5 Gb, 5 Gb, and 10 Gb networks. 

## 1.6.0 - November 11, 2026

- **New messages tab.** Adds a P2P chat messaging panel. Useful for sending web links, IP addresses, shell commands etc.
- **New archive extraction support.** When opening a downloaded zip file (or .7z, .tar, .tar.gz) we now offer the user the chance to extract it, which can be much faster than extracting in Windows.
- **New time remaining estimator for file sharing.** When sharing an item for the first time, we now show an estimated ETA, as well as the current rate of progress.
- Added warning messages for the case where a user accidentally changes the contents of a file or folder after they have shared them. Also fixes some other bugs that could have occured in this case.
- Added settings option for "disk speed units" to match the existing "network speed units" option.
- We now show a "resume download" button for downloads that have been paused, instead of the generic "download" button.
- Added automatic updates to the non-Microsoft store version of the app.
- Improved sharing for folders containing large numbers of files.
- Fixed some weird edge cases around sharing files with the same names.
- Various other small UI tweaks and improvements.
- Updated Windows App SDK to v2.6, which should improve stability and performance in some cases.

## 1.5.9 - November 2, 2026

- Improved performance when finishing rechecks of folders containing thousands of files.
- Improved performance for using the search box when lots of files are shared.
- Improved handling for permissions errors when sharing folders.
- Improved IPV6 formatting in 'Transfer Details'
- Fixed sharing a folder with the same name as an already shared folder shows a warning.
- Fixed connection exhaustion problem which could happen at large LAN parties.
- Fixed issue where Double-clicking a folder that's still downloading would not open it in Explorer.
- Fixed rare issue where changing your configured 'Download' folder could cause corruption.
- Fixed weird bug that would show an error message when clicking 'Delete Download' on a file inside a partly downloaded folder.
- Fixes rare issue that could happen if your configured 'Download' folder is no longer accesible.
- Fixes performance issues when restarting LANBucket if you have downloaded files to a network share.
- Fixes error message when downloading a large file (> 4GB) to a FAT32 partition.

## 1.5.8 - October 28, 2026

- Improves UI responsiveness when thousands of items have been shared.
- Improved performance when sorting thousands of shared items.
- Improved performance when thousands of items are shared at once.
- Improved "Manually Add Peer" flow, allowing adding multiple peers.
- We now show a warning if the network ports LANBucket needs have been opened by another app.
- Fixes translations for the "Support LANBucket" dialog.
- Fixes issue when shutting down LANBucket taking too long under some circumstances.
- Fixes a rare crash when closing LANBucket while shared items are being loaded.
- Fixes some false alarm "Wi-Fi network may be misconfigured" warnings under some circumstances.

## 1.5.7 - October 22, 2026

- LANBucket uses less memory under some circumstances.
- Various fixes to sorting and searching in the shared file list.
- Fixes issue where under some circumstances the "are you sure you want to close?" warning would not be show.
- Fixes GUI issues for Transfer Details dialog on low resolution displays.
- Prevent PC from sleeping in more scenarios.
- Fixes issue where machines not connected to the internet could potentially show the incorrect LAN IP address.

## 1.5.6 - October 19, 2026

- The download speed now always fits in its column.
- Simplified design of "No Peers Found" dialog.
- Hovering over a download's progress ring now shows a stop button.
- The languages in "Settings" are now listed in unicode alphabetical order.
- Fixed a downloaded file briefly showing the "Download" button when LANBucket finds it again after a restart.
- Fixed messages and warnings sometimes not appearing when another dialog box was open.
- Cleaned up the status message when moving a download to not be so annoying.
- Fixed an issue when a permissions error would occur while moving a download to another disk drive.
- Fixes when cancelling the download of a folder, progress icons are now correct for any sub items whose download has completed.
- Fixes when sharing multiple items at once, correctly show an error if something goes wrong.
- Updated to Windows App SDK 2.5.

## 1.5.5 - October 16, 2026

- In response to user feedback, file list's columns are now in the order Name, Speed, ETA, Shared By, Size, Status.
- The download speed and time remaining are more accurate.
- Fixed issue with the theming of the minimize and maximize buttons when Windows theme changed.
- Various new error messages for certain disallowed file sharing edge cases.
- Fixed an item getting stuck on "Checking" after another program had one of its files open.
- Fixed several issues with the numbers on the Statistics screen.

## 1.5.4 - October 14, 2026

- Fixed a peer discovery issue when connecting to a network after starting LANBucket.
- Fixed bug where would not use the Light/Dark theme chosen in settings.
- Fixed resuming a download that stopped because of a disk error.
- Fixed several issues with the "Connected Peers" list pane.
- Fixed a rare crash while LANBucket is starting.
- Small visual improvements and fixes to the file tree and the welcome screen.

## 1.5.3 - October 13, 2026

- LANBucket now warns you before a download could overwrite your existing files.
- Fixed a visual issue when downloading a folder containing thousands of files.
- Fixed several issues with the Settings dialog.
- Fixed small issues with file access after LANBucket restarts.
- The slow network warning now recognizes more network adapters.

## 1.5.2 - October 11, 2026

- Sharing a folder containing thousands of files is slightly faster.

## 1.5.1 - October 10, 2026

- The app window can now be click-and-dragged while a dialog box is open.
- Fixed small issue with "Open in Explorer" option.
- Fixed rare issue where certain warning dialog boxes would fail to be shown.
- Various fixes to Unicode handling.

## 1.5.0 - October 6, 2026

- **Eleven more languages.** LANBucket is now available in 33 languages, adding Bengali, Czech, Danish, Dutch, Filipino, Hungarian, Persian, Romanian, Swedish, Tamil, and Urdu.
- *Major performance improvement* when sharing a folder containing thousands of small files.
- *More improvements to swarm throughput* allowing faster downloads over large groups of peers.
- Sharing a large file is several times faster on fast SSDs.
- Small translation tweaks to existing languages.
- Various fixes and improvements for moving the download location of a shared item.
- Downloads to FAT32 and exFAT drives, like a flash drive, no longer stall when the transfer is first starting.
- Introduced offline installer, allowing downloads outside of the Microsoft Store.
- Reduced latency of discovering files shared by peers when LANBucket is first started.
- LANBucket now keeps your PC from going to sleep while it downloads, rechecks, and uploads files, or when sharing an item.
- Improvements to the transfer statistics screen, including the "Swarm Throughput" number.
- Fixed a rare crash when closing LANBucket while the "sharing a file" dialog is open.

## 1.4.3 - September 18, 2026
- LANBucket now creates firewall rules during installation, skipping popup dialog.
- LANBucket no longer warns the user about the Windows "Public Network Profile".
- Slightly improved app startup time.
- Refined some tutorial text.

## 1.4.2 - September 8, 2026

- Fixes potential corruption issues that could arrise when running a newer LANBucket client with cache files still present from an older version.

## 1.4.1 - August 31, 2026

- **Nine more languages.** LANBucket is now available in 9 more languages: Chinese (Traditional), Hebrew, Indonesian, Malay, Polish, Thai, Turkish, Ukrainian and Nepali.

- Fixed issue causing the app to take longer than expected to close in some circumstances.

## 1.4.0 — August 23, 2026

- **Much faster file verification.** LANBucket now uses a faster hashing algorithm, for improved performance.
- **New shares reach other people sooner.** Reduced latency for when other clients will discover your shared file.
- **Usable on low-resolution displays.** The window can now be resized far smaller, so the interface stays workable on small or low-resolution screens.

---

## 1.3.1 — July 6, 2026

- **Confirmation when closing during active transfers.** Closing LANBucket while work is in flight now warns you.
- "Delete Download" is now greyed out for the person who originally shared an item.

---

## 1.3.0 — July 6, 2026

- **Name collisions handled properly.** Files and folders that share a name with something already present are no longer confused with each other.
- **Compression tip.** A notice now points out that LANBucket compresses files automatically as it sends them, so there's no need to zip them up first.
- Fixed the "Delete Download" context-menu item not working correctly.

---

## 1.2.2 — July 4, 2026

- **LANBucket is now available in 13 languages:** Arabic, Chinese (Simplified), English, French, German, Hindi, Italian, Japanese, Korean, Portuguese (Brazil), Russian, Spanish, and Vietnamese.

---

## 1.2.1 — July 4, 2026

- **More reliable shutdown.** Fixed the app exit path so LANBucket closes cleanly more reliably.
- Fixed a bug affecting transfers of very large folders.

---

## 1.2.0 — June 22, 2026

- **Reworked delete behavior.** Deleting a downloaded item, or a single file out of a downloaded folder, now behaves more predictably.

---

## 1.1.70 — June 12, 2026

- **Faster, steadier transfers.** New netcode improvements improved performance for swarm transfers.
- **Automatic transport selection.** LANBucket now picks the best protocol for your connection, depending on if your client is on WiFi or Ethernet.

---

## 1.1.2 — May 19, 2026

- **Better compression.** Improved compression ratio and throughput on compressible files.
- Fixed crashes introduced by the new compression support.

---

## 1.1.0 — May 17, 2026

- **Automatic compression during transfer.** Data is compressed as it's sent, improving throughput for compressible files.
- **Network problem detection.** LANBucket now recognizes and warns you about the most common causes of failed or slow transfers
- **Incompatible version warning.** Warns you if another user on your network is running an incompatible version of LANBucket.
- **UI cleanup** better file and folder icons, plus cleanup in the expert settings page.
- **Graceful handling when you run out of disk space** rather than a failed or corrupt download.
- Large-folder performance improvements.
- Fixed the heuristic that decides when to download a file in sequential mode.

---

## 1.0.142 — May 5, 2026

- **Meaningful progress for partial downloads.** Downloading part of a folder now reports progress accurately, and LANBucket automatically picks the best internal format based on how large the share is.
- **Collapse All**, plus a **light/dark mode setting**.
- Fixed the context menu behaving incorrectly during an active download, and fixed double-clicking items in the downloads list.
- Fixed deleting a download triggering an unwanted background re-fetch.

---

## 1.0.138 — April 30, 2026

- **Major transfer performance work** producing significantly higher and more consistent speeds when sharing a file to multiple machines.
---

## 1.0.39 — February 27, 2026

First public release!

- **Cloud discovery service.** Peers can now find each other even when local network discovery alone isn't enough to see one another.
- Restructured the About page and added a "report a bug" link.

---

## 1.0.32 — February 23, 2026

- **Fuzzy search**, so you can find shared items without typing names exactly.
- **Improved "add peer manually" flow**, including a warning if you enter your own address.
- "Open in Explorer" is now greyed out when the files or folders no longer exist on disk.
- More reliable peer status exchange, fixing peers showing stale or incorrect state.
- Fixed a flickering Download button and incorrect authorship display.
- Fixed a crash that could occur while the app was shutting down.

---

## 1.0 — November 2025 – February 2026

Start of the project, a complete rewrite of LANBucket in C++ with a native WinUI interface, replacing the previous C# prototype.

**Interface**

- Explorer-style tree view with lazy loading.
- Drag and drop files into the app to share them.
- Sorting shared items.
- Hashing progress dialog.
- Transfer statistics dialog.
- Resizable left pane and horizontal scrolling in the transfers list.
- First-run tutorial, settings dialog with validation, and an About dialog with acknowledgments.
- Shutdown spinner, since closing can take a moment while data is flushed.

**Fixes and refinements**

- Move and cancel in-progress downloads.
- Scalability and responsiveness fixes for folders containing large numbers of files.
- Fixed sharing single-file folders, and folder sharing bugs generally.
- Fixed the app freezing on close and various shutdown hangs.
- Fixed download progress and completion state not always updating correctly.

# CSV Compare

Compare two CSV snapshots by ID in a browser tab. All processing stays in memory. No accounts, network calls, analytics, build tools or external dependencies.

## Install on desktop Chrome or Edge

1. [Download the ZIP](https://github.com/itspsr/csv-compare/archive/refs/heads/main.zip) and extract it.
2. Open `chrome://extensions` or `edge://extensions` and turn on Developer mode.
3. Click **Load unpacked** and select the folder containing manifest.json. Keep that folder in place.
4. Open CSV Compare from Extensions. You can also open index.html directly for standalone use.

## Try the inventory demo

Click **Try inventory demo**. Two products changed, one was added, one was removed and two stayed the same. Select **Changed** to inspect four edits.

| Product ID | Column | Old value | New value |
|---|---|---:|---:|
|101|Price|50000|48000|
|101|Stock|20|18|
|103|Price|1200|1500|
|103|Stock|50|40|

Drop your own old and new files into their respective boxes. Choose a shared unique ID and click **Compare files**. Use the summary buttons to filter by record status. Search filters individual fields. Export includes all filtered pages. Formula-like values are prefixed with an apostrophe in exports.

## Matching rules

- Use comma-separated UTF-8 files with unique headers. Quoted commas, doubled quotes and embedded line breaks are supported.
- Row and column order can differ. Headers are trimmed. IDs match exactly, including leading zeros. Missing and duplicate IDs stop the comparison.
- Trim and case options apply only to non-ID values. A missing column counts as a change for each matched record. A dash indicates absence, while (empty) marks an empty field. Export presence flags distinguish the two.
- Very large files may slow the tab. Close the tab to discard the comparison. Downloaded reports remain on disk.

Run `node test.js` for parser and matching checks. Licensed under [MIT](LICENSE).

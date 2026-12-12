<p align="center"><img src="assets/icon.png" width="84" alt=""></p>
<h1 align="center">CSV Compare</h1>
<p align="center">Offline CSV diff by ID · Open source · MIT · Manifest V3</p>
<p align="center"><a href="https://itspsr.github.io/csv-compare/">Website</a> · <a href="https://itspsr.github.io/csv-compare/compare.html#demo">Interactive demo</a> · <a href="https://github.com/itspsr/csv-compare/archive/refs/heads/main.zip">Download ZIP</a> · <a href="#install">Install guide</a></p>

Compare two inventory exports, price lists or customer datasets. Rows can move and columns can change order. Match on a unique ID to find added, removed, modified and unchanged records.

<p align="center"><img src="assets/example.svg" width="660" alt="Inventory example with four changed cells across two products"></p>

## Try it in one minute

1. Open the [inventory demo](https://itspsr.github.io/csv-compare/compare.html#demo) and select **Changed**.
2. Search for **101**. The laptop price drops from 50,000 to 48,000 and stock from 20 to 18.
3. Click **Export filtered CSV** to save those two fields. Clear the search to review the keyboard too.

## Install

Desktop targets for manual installation. These browsers have not been individually tested. Browser names and marks belong to their respective owners.

| Browser | Paste into the address bar |
| --- | --- |
| <img src="assets/chrome.png" width="26" alt=""> Chrome | <code>chrome://extensions</code> |
| <img src="assets/edge.png" width="26" alt=""> Edge | <code>edge://extensions</code> |
| <img src="assets/brave.png" width="26" alt=""> Brave | <code>brave://extensions</code> |
| <img src="assets/opera.png" width="26" alt=""> Opera | <code>opera://extensions</code> |
| <img src="assets/vivaldi.png" width="26" alt=""> Vivaldi | <code>vivaldi://extensions</code> |

1. [Download the source ZIP](https://github.com/itspsr/csv-compare/archive/refs/heads/main.zip) and extract it. Keep the extracted folder in place.
2. Open the address above for your browser and enable **Developer mode**.
3. Select **Load unpacked** and choose the folder containing `manifest.json`.
4. Open **CSV Compare** from the extensions menu. Drop the old and new files, choose a shared ID column and click **Compare files**.

**Without installing** you can open `compare.html` directly from the extracted folder. Firefox and Safari do not have native packages here.

## Privacy and exports

The comparator runs locally without third-party scripts, accounts or a backend. It requests no host permissions. The hosted page needs a connection to load initially. Use the extracted files for offline work.

Summary counts represent records. Details show individual fields. Search narrows the selected category, and CSV export includes all filtered pages. Formula-like values receive an apostrophe prefix.

## Matching rules


- Use comma-separated UTF-8 files with unique headers. Quoted commas, doubled quotes and embedded line breaks are supported.
- Row and column order can differ. Headers are trimmed. IDs match exactly, including leading zeros. Missing and duplicate IDs stop the comparison.
- Trim and case options apply only to non-ID values. A missing column counts as a change for each matched record. A dash indicates absence, while (empty) marks an empty field. Export presence flags distinguish the two.
- Very large files may slow the tab. Close the tab to discard the comparison. Downloaded reports remain on disk.

Run `node test.js` for parser and matching checks. Licensed under [MIT](LICENSE).

## First test

Compare yesterday’s inventory with today’s using SKU as the key. Change a quantity, remove one SKU and add another to check all three result types.

[Try it in one minute](#try-it-in-one-minute) · [Explore more projects by Pratik Kumar](https://itspsr.github.io/projects.html#start-here)

## Support the project

CSV Compare is free for everyone. If it saves you time, optional Bitcoin donations are welcome.

<img src="assets/bitcoin.png" width="180" alt="Bitcoin donation QR code">

`bc1qgragphxhay3882rktetftvtkwejewskmaxtj64`

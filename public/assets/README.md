# UI Assets Folder

Use this folder to replace placeholder assets with production-quality files.

## Required packs
- `ui/icons/tools`: icons for every tool button.
- `ui/icons/status`: icons for cell states (`needs_water`, `growing`, `mature`, `thirsty`).
- `ui/backgrounds`: global app background and board overlay.
- `flowers`: element and tier icons shown in board, almanac, inventory.
- `audio`: short SFX clips (optional now, wired in manifest).
- `fonts`: custom web fonts (optional now, wired in manifest).

## Replace workflow
1. Keep file names from `manifest.json`, or update `manifest.json` with your file names.
2. Prefer SVG for icons and PNG/WebP for detailed art.
3. Keep tool/status icons square (`128x128` recommended).
4. Keep flower icons square (`256x256` recommended).
5. If you add/remap assets, hard-refresh browser (`Ctrl+F5`).

## Quality baseline
- Transparent background for icons.
- Readable at small sizes (`16-24px`).
- One visual style across all icon sets.

# December Music Box

- Keep this a static, standalone HTML gift. Edit template.html, gifts.json and source scripts. Never hand-edit generated index.html.
- Use the file guide and JSON schema in README.md. Keep 24 entries, numeric model IDs 1–24, and existing local progress keys. Use textContent for personal text. Never insert untrusted markup into templates.
- New scripts and assets must be embedded by scripts/build.py. Keep third-party licenses and avoid remote dependencies.
- Run python3 scripts/build.py and node scripts/clearance.cjs from the repository root. Check the editor, malformed JSON, gift export and offline reopening. Exercise drawer, collection, music and touch interactions in landscape and portrait.
- Do not commit personal gifts, photos, absolute local paths or credentials. Do not publish or change repository visibility without explicit authorization.

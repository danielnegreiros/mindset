# Still

A calm, static, privacy-first mindfulness website built with Vite and TypeScript.

## Development

```sh
npm install
npm run dev
```

Open the local address printed by Vite.

## Production

```sh
npm run build
npm run preview
```

The static output is written to `dist/` and can be deployed to GitHub Pages or Cloudflare Pages.

## Maintaining content

The website content is stored in plain JSON files under `src/content/`:

- `quotes.json` — daily thoughts and their attribution
- `exercises.json` — moments and activities
- `reflections.json` — daily reflection questions

A JSON editor or VS Code can be used to add, remove, or revise entries. Keep each entry in the existing format, preserve double quotes and commas, and keep the `id` field unique.

Available theme values are:

`mindfulness`, `stoicism`, `buddhist-philosophy`, `taoism`, `gratitude`, `self-compassion`, `focus`, `nature`, `movement`, and `reflection`.

For a quote that is not a verified quotation, set `attributionVerified` to `false` and leave `author` or `source` out. Run `npm run build` after a content change to check that the JSON is valid.

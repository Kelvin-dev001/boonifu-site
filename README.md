# Boonifu Studios website

The one-page site for Boonifu Studios: animated ads, AI video ads and explainer videos.

- **Words, services and the list of videos:** `lib/content.js`
- **Videos:** `public/clips` (silent previews), `public/films` (full videos), `public/posters` (stills)
- **Colours and layout:** `app/globals.css`

To add a video, put its three files in those folders and add a line to `FILMS` in `lib/content.js`.

```
npm install
npm run dev     # http://localhost:3000
npm run build
```

Every push to `main` goes live on Vercel.

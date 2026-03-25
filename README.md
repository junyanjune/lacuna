# Lacuna — Science & Technology Newsroom

> *lacuna* (Latin) — a gap, a missing piece, the space before understanding

A Rednote-style science newsroom where every paper can be explained through **Text, Audio, Video, Comics, and Stand-up Comedy**.

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Then open http://localhost:5173

## Build for Production

```bash
npm run build
npm run preview
```

The `dist/` folder is ready to deploy anywhere — Vercel, Netlify, GitHub Pages, or any static host.

## Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

## Deploy to Netlify

```bash
npm run build
# Drag the dist/ folder to netlify.com/drop
```

## Project Structure

```
src/
  components/
    Nav.jsx          — Top navigation with search
    TopicBar.jsx     — Scrollable topic filter chips
    Hero.jsx         — Featured paper + sub-cards
    PaperCard.jsx    — Masonry feed card
    DetailSheet.jsx  — Bottom sheet with all tabs
    ExplTabs.jsx     — Text / Audio / Video / Comic / Comedy tab content
    FmtPill.jsx      — Format badge pill
  data/
    papers.js        — All paper and explanation data
  hooks/
    useSheet.js      — Bottom sheet open/close state
  styles/
    global.css       — Design tokens and global styles
  utils.js           — Helpers: fmtNum, initials, drawCanvas
  App.jsx            — Root component
  main.jsx           — React entry point
```

## Adding Papers

Edit `src/data/papers.js`. Each paper follows this shape:

```js
{
  id: 5,
  topic: 'bio',           // matches TOPICS id
  topicLabel: 'Biology',
  tc: '#3a6e52',          // topic color
  tbg: '#f0f7f4',         // topic background
  title: 'Paper Title',
  journal: 'Nature · 2025',
  doi: '10.xxxx/...',
  url: 'https://...',
  tags: ['#Tag1', '#Tag2'],
  desc: 'One-line teaser',
  abstract: 'Full abstract text',
  authors: ['Author Name'], roles: ['Institution'],
  likes: 1000, views: 5000, comments: 42,
  imgH: 150,              // card image height px
  ic: '#f0f7f4',          // image background color
  ia: '#3a6e52',          // image accent color
  fmts: ['paper','text','audio','video','comic','comedy'],

  textExpls:   [ /* TextExpl objects */ ],
  audioExpls:  [ /* AudioExpl objects */ ],
  videoExpls:  [ /* VideoExpl objects */ ],
  comicExpls:  [ /* ComicExpl objects */ ],
  comedyExpls: [ /* ComedyExpl objects */ ],
}
```

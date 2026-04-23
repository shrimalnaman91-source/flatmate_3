# Flatmate Finder · Bangalore

A React + Vite app that visualises ~1,800 Bangalore flatmate listings on an interactive map. **No API keys, no signup, no billing.**

## Features

- **~1,780 listings** pre-processed from the source CSV into `src/data/listings.json`
- **Marker clustering** via Leaflet.markercluster — clusters break apart as you zoom
- **Price pills** colour-coded by rent band (green `<15k` · blue `<25k` · amber `<40k` · red `≥40k`)
- **BHK filter** with live count + median rent in the header
- **Popups** showing BHK, size, locality, society, furnishing, tenant type, deposit, bathroom count, and a link to the original listing
- **Dark CARTO basemap** — polished look, good contrast against the price pills

## Tech stack

- **React 18** + **Vite 6**
- **react-leaflet 4** + **react-leaflet-cluster 2** + **leaflet 1.9**
- **CARTO dark tiles** over **OpenStreetMap** data — free, no key required
- Hand-written CSS, no framework
- Static JSON data (no backend)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173. That's it — no environment variables, no setup.

## Deploy

The fastest path is **Vercel via CLI**:

```bash
npx vercel --prod
```

Follow the prompts (you'll need a free Vercel account). Live URL in under 2 minutes.

See `DEPLOY.md` for Netlify and GitHub Pages alternatives.

## Project structure

```
src/
├── App.jsx                   # Root, filter state
├── main.jsx                  # React entry
├── styles.css                # All styles
├── data/
│   └── listings.json         # Cleaned listings (lat, lng, rent, bhk, …)
├── components/
│   ├── MapView.jsx           # MapContainer + TileLayer + cluster group
│   ├── FilterBar.jsx         # BHK filter pills
│   └── ListingPopup.jsx      # Popup contents
└── utils/
    └── format.js             # ₹ / BHK band formatters
```

## Extending

- **Rent range slider** → add state in `App.jsx`, filter `listings` before passing to `MapView`
- **Locality search** → build an index `{locality → centroid}`, pan the map on match with `map.flyTo(...)`
- **Sidebar list view synced to viewport** → use Leaflet's `moveend` event + `map.getBounds()`
- **Heatmap mode** → swap `MarkerClusterGroup` for [`leaflet.heat`](https://github.com/Leaflet/Leaflet.heat)
- **Flatmate-specific fields** (room type, gender pref, existing occupants, move-in date) → extend the preprocessing step and `ListingPopup`

## Data preprocessing

`listings.json` was generated from the source CSV by parsing coordinates (`"13.055° N"` → `13.055`), filtering to Bangalore's bounding box, dropping rows with missing or invalid rent, and keeping only the fields the UI needs.

## Switching basemap

The tile URL is in `src/components/MapView.jsx`. A few alternatives:

| Style | URL |
|-------|-----|
| CARTO Dark (current) | `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png` |
| CARTO Light | `https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png` |
| OSM Standard | `https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png` |
| CARTO Voyager | `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png` |

All free and keyless. If you swap to a light basemap, tweak the popup/marker colours in `styles.css` for contrast.
# flatmate_3

# Le Piano · Café Restaurant

Static website for Le Piano café-restaurant (Remara): a 3D piano hero (Three.js), the menu with 9 categories, opening hours and contact.

## Files
- `index.html`: the whole site (HTML, CSS, JS, menu data)
- `logo.png`, `logo-round.png`: the café logo
- `three.min.js`: Three.js r128, bundled locally

## Run locally
Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Edit the menu
The menu lives in the `MENU` array at the bottom of `index.html`. Each item is `[name, description, price in DH, optional tag]`.

The dishes, prices and hours are placeholders until the café's real menu is added.

## Deploy
It is a plain static site: GitHub Pages (Settings → Pages → deploy from `main`), Netlify or Vercel all work as-is.

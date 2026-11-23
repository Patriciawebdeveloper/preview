# Storefront Templates

Seven original ecommerce homepage templates in plain HTML, CSS and JS. Brand names, copy and imagery are all placeholders, so each one can be rebranded for a client.

| Folder | Template | Niche | Key sections |
|---|---|---|---|
| `loom-lane/` | Loom & Lane | Fashion / loungewear | Hero slider, product rail with size chips, fabric banners, shop the look, app promo |
| `rivulet/` | Rivulet | Beverage / consumables | Promo code hero, category circles, how it works, flavour grid, logo marquee, social proof |
| `fieldhound/` | Fieldhound | Pet tech (dark theme) | Product finder quiz, comparison table, product rows, steps, FAQ |
| `verdant-daily/` | Verdant Daily | Supplements / wellness | Search header, press strip, trust points, bestseller rail, journal, reviews, brand grid |
| `nook-ash/` | Nook & Ash | Furniture | Slider with pause, 2-step configurator, bundles, accessory swatches, grouped FAQ, video |
| `gilt-garnet/` | Gilt & Garnet | Jewelry boutique | Centered header, filter sidebar collection, promo tiles, about, store locator |
| `voltreach/` | Voltreach | Electronics | Brand switcher, countdown hero, use-case tiles, feature showcase, tabbed grid, offer tiles |

## Structure

```
index.html          Gallery of all templates
assets/base.css     Shared components (header, mega menu, cards, grids, FAQ, footer...)
assets/base.js      Shared interactions (drawers, slider, tabs, toggles, demo cart)
<template>/index.html   Each homepage, themed with CSS variables in its <style> block
```

## Customising

- **Colours and fonts:** edit the `:root` variables at the top of each template's `<style>` block (`--accent`, `--bg`, `--ink`, `--display`, etc).
- **Images:** every grey/colour block is a `<div class="ph" data-label="...">` placeholder. Replace it with an `<img>` using the same ratio class (`r-1`, `r-45`, `r-169`...).
- **Cart, forms, filters:** these are front-end demos only. Wire them to Shopify, Wix or your platform of choice.

## Preview

Open `index.html` in a browser, or turn on GitHub Pages (Settings > Pages > Deploy from branch `main`, root).

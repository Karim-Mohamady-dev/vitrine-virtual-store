# VITRINE — Walk-in Virtual Fashion Store

An **original rebuild** of the "Vitrine" virtual Shopify store shown in a
SmartDuke Technologies Facebook reel (reel 4, demo: kuffi-demo.myshopify.com,
template page: studio.smartduke.com/templates/vitrine-shopify).

This project was built from scratch from the reel frames — what the video
shows is a walk-in virtual FASHION store (brand VITRINE) where the wall
colour changes and garments fly out from a clothing rack. No source code,
templates, images or assets from the seller were used or copied. All
visuals are CSS/SVG drawn in this repo, all copy and code are original.

## What it does

- **Hero** — giant "VITRINE", tagline "Step into the next-gen shopping
  experience...", buttons "Shop the new drop" and "Explore the lookbook",
  a hoodie visual and badges "FRESH DROP", "STEP INTO THE 3D WORLD",
  "Step into a new era of fashion", "Shop the drop".
- **Walk through 4 fashion walls** — Hoodies, Hats, Shoes, Bags — with
  arrows, dots and a slide/fade transition. Each wall has its own demo
  range (17 products total, demo prices).
- **Clothing rack scene** — garments hang from a rail beside a potted
  tree; tapping a product flies it out from the rack toward the viewer
  (fly-in animation on the product view).
- **Hero product** — "Heavyweight Hoodie" $105.00, "New drop 01", colours
  Orange and Lilac (plus Sage and Slate demo colours), sizes XS / S / M /
  L / XL, "Add to cart" and "Buy it now".
- **Wall colour changer** — dark slate #26342E (the reel's editor value,
  the default), cream, sage, terracotta, dusty blue and blush swatches
  repaint the walls live; the choice is saved in `localStorage`
  (`vitrine-wall`).
- **Product detail modal** — name, price, colour + size selectors,
  quantity, "Add to cart" and "Buy it now".
- **Cart drawer ("Your cart")** — line items with colour/size variants,
  quantities, per-line totals, remove, clear, subtotal, "Or continue
  shopping" and "View cart"; cart persists in `localStorage`
  (`vitrine-cart`).
- **Validated demo checkout** — name / email / address validation, then a
  demo order confirmation with an order number. No payment, nothing shipped.
- **Lookbook strip** — four looks from the new drop; "Shop this look"
  opens the matching product.
- **Bilingual EN/AR** with full RTL, saved language preference
  (`vitrine-lang`), and exact EN/AR locale key parity.
- **Wall search** filters the products on the current wall.
- **Footer** with contact block and a newsletter signup with email
  validation.

## Tech

React 19 + TypeScript + Vite + Tailwind CSS v4, Phosphor icons.
No external photos — all product art is inline SVG.

## Run

```bash
npm install
npm run build   # outputs dist/
npm run dev     # local preview
```

## Honest caveats

- The first build of this project misread the reel as a furniture/home
  store (Living Room / Bedroom / Studio, 15 home products). A second,
  frame-by-frame watch of SmartDuke reel 4
  (https://www.facebook.com/reel/1168834349061849) corrected it: the reel
  is a fashion store. The content model was reworked 2026-11-27 — the
  furniture rooms and home products were removed entirely and replaced
  with the 4 fashion walls, the hoodie hero product and the lookbook.
- All products, prices and orders are demo data; checkout takes no payment.

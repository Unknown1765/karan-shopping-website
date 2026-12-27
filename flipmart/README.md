# FlipMart — Modern Colorful Marketplace

A vibrant, responsive Flipkart-style e-commerce website built with semantic HTML5, modern CSS, and vanilla JavaScript (zero heavy frameworks required, 100% offline-ready local assets).

## Features
- **Colorful Sticky Header & Smart Search**: Category selector, live autocomplete dropdown with thumbnails, trending search chips, and account/orders/wishlist/cart badges.
- **Vibrant Category Strip**: Quick icon tiles for Top Offers, Mobiles, Electronics, Fashion, Home & Kitchen, Beauty, and Gaming.
- **Auto-Playing Hero Carousel**: 3 colorful festival banners with swipe support, dot indicators, and pause-on-hover.
- **Super Flash Deals**: Live ticking countdown timer (`HH:MM:SS`) and horizontal deal scroller with claimed-percentage progress meters.
- **Bento Spotlight Promos**: Gradient promo tiles highlighting flagship zones.
- **Full Product Filtering & Sorting**: Search, category chips, FlipMart Assured toggle, max price slider, minimum rating, discount %, brand checkboxes, active filter tags, and 5 sort modes.
- **Product Detail Modal (`<dialog>`)**: High-res preview, color/storage/size selector chips, live 6-digit Indian pincode delivery checker, specs table, and interactive review submission.
- **Cart Drawer, Wishlist, Promo Coupons & Checkout**:
  - Live quantity controls, Save for Later, promo codes (`FESTIVE10`, `WELCOME15`, `SUPER200`, `FREESHIP`).
  - Full checkout flow with Address + Payment mode (UPI / Card / COD) + Order Confirmation with confetti celebration!
  - Persistent `localStorage` for Cart, Wishlist, Orders, Reviews, and Demo Login.

## How to Run
Open `index.html` directly in your browser, or run a local server from inside `flipmart/`:

```bash
python -m http.server 4173
```

Then visit `http://localhost:4173`.

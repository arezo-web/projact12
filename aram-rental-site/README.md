# Aram Car Rental — Herat, Afghanistan

A multi-page car rental website for **Aram Car Rental**, a fictional but realistic car rental business based in Herat, Afghanistan.

## Features

- 🌐 **Bilingual** — Full English + Persian/Dari translation with RTL layout support
- 💵 **USD pricing** throughout
- 📄 **5 pages**: Home, Listing, Car Detail, About, Contact
- 🚗 **10 vehicles** in the fleet (sedans, SUVs, pickups, sports cars, 4x4s)
- 📅 **Live booking widget** with date range and price calculation
- 🔍 **Search & filter** by name, category, and rating
- 📱 **Fully responsive** (mobile, tablet, desktop)
- 🎨 **Clean orange/white brand** identity
- 🖼️ All car images have transparent backgrounds

## Tech Stack

- Pure HTML5 + CSS3 + vanilla JavaScript (no build step, no dependencies)
- Google Fonts: Inter (English) + Vazirmatn (Persian/Dari)
- Custom domain-aware i18n system with localStorage persistence

## File Structure

```
/
├── index.html          # Home page
├── listing.html        # Fleet listing with filters
├── detail.html         # Car detail with booking widget
├── about.html          # About + team
├── contact.html        # Contact form + info
├── css/
│   └── style.css       # All styles
├── js/
│   ├── data.js         # Car data + translations keys
│   ├── i18n.js         # English + Persian translations
│   └── layout.js       # Shared navbar/footer injection
└── assets/
    └── cars/           # 10 transparent PNG car images
```

## How to Use

1. Drop the entire folder into a GitHub repository
2. Enable GitHub Pages on the repo (Settings → Pages → branch: main, folder: /)
3. Your site will be live at `https://<username>.github.io/<repo-name>/`

No build step needed. Just static files.

## Customization

- **Add a car**: Edit `js/data.js`, add an entry to the `CARS` array
- **Change prices**: Edit the `price` field in `js/data.js`
- **Add languages**: Edit `js/i18n.js`, add a new locale to the `I18N` object
- **Brand colors**: Edit CSS variables at the top of `css/style.css`

## License

Demo / portfolio project. Free to use, modify, and deploy.

# Nary Porridge menu

Digital menu in Khmer and English, built with Next.js and Tailwind CSS.

    npm run dev     # http://localhost:3000
    npm run build

## Editing

- `src/data/menu.ts`: categories, dishes, prices (in riel), badges
- `src/data/shop.ts`: shop name, location, hours, exchange rate, phone numbers, banner photo
- `src/app/globals.css`: brand colours, at the top of the file

## Photos

Put a square photo in `public/menu/` and set `image: "/menu/file.jpg"` on the dish.
Prices are optional: add `khr: 8000` to a dish to show its price.

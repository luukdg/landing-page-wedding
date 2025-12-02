## Wedding Landing Page

[![Preview image](/public/img/preview.webp)](https://luukdg.github.io/landing-page-wedding/)

[Live demo](https://luukdg.github.io/landing-page-wedding/)

- **Project:** A fully responsive single-page landing site for a wedding announcement and RSVP.
- **Privacy:** All imagery and backgrounds are intentionally blurred in this repository and names are made anonymous for privacy.
  Replace images in `public/img` to display clear photos.

**Preview**

- **Develop (Vite):** Install dependencies and run the dev server:

```
npm install
npm run dev
```

**Features**

- **Responsive:** Works across mobile, tablet and desktop using fluid layout and CSS.
- **Image slideshow:** A responsive slideshow that showcases event photos and gallery rows from `public/img`.
- **Countdown:** A live countdown timer displaying days, hours, minutes, and seconds until the wedding.
- **Calendar invite:** Includes an `.ics` file at `public/ics/bruiloft.ics` for easy calendar import.
- **Simple structure:** Lightweight, no heavy frameworks required — uses plain JS/CSS and Vite for dev.

**Customization**

- **Images:** Replace photos in `public/img/` (or the `public/img/row*` folders). To show clear images, remove or adjust blur styles in `style.css`.
- **Text & Content:** Edit the HTML in `index.html` or the JS in `src/main.js` to change text, times, or links.
- **Calendar invite:** Edit `public/ics/bruiloft.ics` to update date/time or descriptions.

**Deployment**

- Build and deploy like a standard Vite site (adapt to your host). Common steps:

```
npm run build
npm run deploy
```

**Notes**

- If you plan to publish public photos, remove the blur and verify guest consent.
- If you want help customizing copy or removing the blur safely, open an issue or ask for help here.

**License**

- This repository contains personal event assets — treat content as private unless you have permission to share.

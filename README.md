# honar.graphic

Story-style portfolio for **Honar Nizar Hassan** — Graphic Designer & Video Editor.

7 screens (like Instagram stories): socials · about · tools · best work · brand reels · VIP courses · for companies.
Kurdish / English / Arabic, guitar music button, glass (iOS) style.

## Add your videos
Open `app.js` and fill the lists at the top:

```js
const BEST_WORK = [
  { video: 'videos/work1.mp4', link: 'https://www.instagram.com/reel/...', title: { ku: '...', en: '...', ar: '...' } },
  ...
];
const BRAND_REELS = [
  { video: 'videos/reel1.mp4', link: 'https://www.instagram.com/reel/...', type: 'edit' }, // or 'design'
  ...
];
```

Put short, muted `.mp4` files in a `videos/` folder (keep each under ~10 MB).

# Static site engineering

The site uses native HTML navigation and a shared stylesheet. The travel explorer keeps filtering and saved-destination parsing in destinations.js; travel.js renders cards using textContent and restores keyboard focus after rerender. Local storage is optional, and the contact form previews text locally without transmitting it.

## Test

```sh
node --test travel.test.js
python verify.py
python -m http.server 8000
```

Sixteen local Node checks passed after adding order-independent multi-term search. The existing CI validates local asset paths and page landmarks. The two binary media files were not downloaded for this local audit. No new browser compatibility or accessibility score is claimed.

## Deployment

The app can be served by a static HTTPS host. Before publishing a live demo, verify navigation, media playback, search/favorites, contact preview, mobile layout, focus and keyboard paths against the hosted URL. GitHub repository visibility is not a live deployment.

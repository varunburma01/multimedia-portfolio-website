# Multimedia Web Portfolio & Solo Traveler Guide

A dependency-free, multi-page portfolio and interactive travel-planning demonstration built with HTML, CSS and vanilla JavaScript. It explores semantic markup, responsive layouts, client-side filtering, persistent local preferences and native multimedia controls.

The portfolio and travel guide draw on COMP-597 Multimedia & Web Development coursework at Rivier University. The site uses static files so it can run locally without an account, server-side application or database.

## Features

- Five independently navigable portfolio pages: About, Courses, Contact, Audio and Video.
- Separate Solo Traveler Guide with 30 example countries and cities across six regions.
- Case-insensitive and accent-insensitive search, region filtering, empty states, manually controlled destination spotlight, and saved destinations using local storage.
- External map searches for lodging; no claims about real-time prices, availability or verified hostels.
- Validated contact-message preview, with no backend, transmission or persistence.
- Original two-second non-musical frequency sweep and six-second silent educational loop; native audio/video controls and text descriptions.
- Responsive layouts, semantic landmarks, keyboard focus styling, labeled controls and live result announcements.

## Run locally

Requires Python 3 for serving files; Node.js 20+ for unit tests. No package installation, API credentials or database required.

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/` for the portfolio or `http://localhost:8000/solo-traveler-guide.html` for the travel application.

## Architecture

```text
HTML pages + styles.css
    ├── contact.js → native form validation → text-only preview
    └── destinations.js → pure search / filter / storage parsing functions
                         ↓
                      travel.js → DOM rendering / spotlight / localStorage
```

| File | Responsibility |
| --- | --- |
| index.html / courses.html | Portfolio landing and academic overview |
| contact.html / contact.js | Local message composition |
| audio.html / signal.wav | Audio playback demonstration |
| video.html / wave.mp4 | Silent educational animation |
| solo-traveler-guide.html | Travel explorer interface |
| styles.css | Shared responsive style system |
| destinations.js | Immutable example data and reusable search utilities |
| travel.js | DOM rendering and interaction logic |
| travel.test.js | Node.js unit tests |
| verify.py | Static page/reference checks |

## Reproducible quality checks

```bash
node --test travel.test.js
python3 verify.py
```

Local verification (January 2027): all 13 Node.js unit tests passed; static checks validated six HTML pages, local links/media references, unique IDs, titles and main landmarks. FFprobe verified the included media durations. Unit tests cover search, region combinations, accents, empty results, saved-only filtering, spotlight wrapping and corrupted storage recovery. No browser compatibility, Lighthouse, automated accessibility, or production performance score is claimed. A full interactive browser test remains a next step.

## Design decisions and limitations

- Static architecture deliberately avoids server operations, authentication, and third-party API keys.
- Search uses a small in-memory array rather than AI or a database. This is a web engineering project, not an ML model.
- Dynamic user text is inserted with `textContent`, not HTML interpolation. Favorites are local preferences only; private browsing can prevent persistence.
- Example travel data is a curated illustrative list; it is not a live tourism dataset. External map searches are provided for research only.
- Deployment: serve any static host after reviewing the hosting configuration. This public repository has no verified publicly deployed demo. Original coursework, real hostel data, and production contact delivery are not included.

## Future work

Recover the original course artifacts, run cross-browser and mobile usability checks, add browser-level interaction tests, publish a reviewed live demo, and record screenshots from that deployment.

## Coursework provenance
The current repository is an AI-assisted reconstruction with newly generated sample media. Original coursework submissions and media were not recovered; this is not the original submission.

### January 2027 search update
Multi-term search matches terms in any order. Three new Node tests exercise city/country search, missing terms and accented input; 16 unit tests passed locally.

See [engineering guide](ENGINEERING.md) for design and deployment validation.

Personal reproduction and extension tasks: [contribution record](https://github.com/varunburma01/portfolio-project-roadmap/blob/main/CONTRIBUTIONS.md#multimedia-website).

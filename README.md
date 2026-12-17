# MovieMind

SCSE3103 Cognitive Computing · Group 3

MovieMind helps viewers pick a movie by genre, mood and available viewing time.

## Phase 2

The current scope is a browser-only interface built with HTML, CSS and JavaScript. The proposed Java Spring Boot service and MovieLens CSV integration are deferred.

- `frontend/` contains the movie finder, styles, scripts and artwork.
- `docs/` contains design and review notes.
- `data/` reserves a place for future CSV inputs outside the frontend.

## Open the preview

Open [frontend/index.html](frontend/index.html) from your local checkout in a modern browser with JavaScript enabled. No installation or server is needed. A static web server also works and enables the optional motion modules. The page requests Funnel fonts from Google Fonts and falls back to local system fonts offline.

## Try the interface

| Genre | Mood | Time | Expected result |
| --- | --- | --- | --- |
| Comedy | Uplifting | 88 | A Very Small Parade matches both choices |
| Adventure | Emotional | 120 | Three partial matches, shortest first |
| Any | Any | 600 | All six fictional titles |
| Any | Any | 60 | Empty result with an option to edit preferences |
| Any | Any | 0 | Browser validation prevents submission |

The preview uses a small in-memory list in [preview.js](frontend/js/preview.js). It filters by duration and orders by the number of matching preferences, then by runtime. These rules only demonstrate the interface. They do not implement clustering, fuzzy logic or the final recommendation model.

## Frontend files

- [index.html](frontend/index.html) defines the finder, help dialog and result states.
- [main.css](frontend/css/main.css) handles the responsive layout.
- [finder.js](frontend/js/finder.js) renders picks and resets stale results.
- [assets](frontend/assets/) holds original SVG posters and the MovieMind mark. The optional motion and moments modules come from design-taste-frontend.

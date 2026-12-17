# MovieMind

**SCSE3103 Cognitive Computing · Group 3**

MovieMind helps viewers choose a film that fits their mood, preferred genre and available time. Each recommendation includes a short explanation so viewers can see which preferences it matches.

The browser prototype uses **six fictional films** to demonstrate filtering, ranking and explanations. It runs locally with HTML, CSS and JavaScript. No account, API key or backend is required.

## Run MovieMind

1. [Download the repository](https://github.com/maydayen/MovieMind-G3/archive/refs/heads/main.zip) and extract it, or clone it with Git.
2. Open `frontend/index.html` from the project folder in a modern browser with JavaScript enabled.
3. Choose a genre and mood, enter a time limit of 1–600 whole minutes and select **Find movies**.
4. Select **Edit preferences** to change the search.

For a quick demonstration, choose **Comedy**, **Uplifting** and **88 minutes**. *A Very Small Parade* matches both preferences and fits the time limit exactly. Reduce the limit to 87 minutes and the interface offers ways to broaden the search.

## How recommendations work

1. **Filter by time.** Exclude films longer than the available viewing time.
2. **Match preferences.** Award one point for an exact genre match and one for an exact mood match. An open preference contributes no points.
3. **Rank and explain.** Show films with at least one match, highest score first. Break ties by shorter runtime. When both preferences are open, show all films within the time limit, shortest first.

The score counts matching preferences. It does not estimate how likely someone is to enjoy a film. MovieMind processes the selections in the browser without saving a viewing history.

## Demonstration cases

| Genre | Mood | Minutes | Expected outcome |
| --- | --- | ---: | --- |
| Drama | Emotional | 120 | *Under the Ice* matches both choices and ranks above *Postcards from June*, which matches the mood only. |
| Adventure | Emotional | 120 | Three one-point matches appear in runtime order, starting with *The Quiet Trail*. |
| Any genre | Any mood | 600 | All six films appear, shortest first. |
| Any genre | Any mood | 60 | No film fits. The viewer can edit the preferences. |
| Any genre | Any mood | 0 | The browser blocks submission. |

## Data and scope

The [sample catalogue and ranking rules](frontend/js/preview.js) make the demonstration reproducible. The separate **Popular in Malaysia** section shows a snapshot of the [Netflix Malaysia movie chart](https://www.netflix.com/tudum/top10/malaysia) for 7–13 December 2026. The chart does not update automatically or affect recommendations.

The project uses [MovieLens Latest Small](https://grouplens.org/datasets/movielens/latest/) from GroupLens Research as its research dataset. The [dataset snapshot and licence](https://github.com/maydayen/MovieMind-G3/tree/e019c8e8d54857c69b673ab6525e759a7343ea73/data) and [data dictionary](https://github.com/maydayen/MovieMind-G3/blob/e019c8e8d54857c69b673ab6525e759a7343ea73/data/data-dictionary.md) are available separately. The browser prototype uses the rules above. MovieLens-based clustering and fuzzy inference remain part of the proposed model.

## Project guide

| File | Responsibility |
| --- | --- |
| [frontend/index.html](frontend/index.html) | Preference form, results, help dialog and popularity chart |
| [frontend/css/main.css](frontend/css/main.css) | Responsive layout, typography and controls |
| [frontend/js/finder.js](frontend/js/finder.js) | Form handling, result rendering and preference changes |
| [frontend/js/preview.js](frontend/js/preview.js) | Fictional film records, matching rules and explanations |
| [frontend/js/landscape.js](frontend/js/landscape.js) | Canvas illustration behind the finder |
| [DESIGN.md](DESIGN.md) | Visual design and interaction guidelines |

## Credits

The interface uses original SVG posters, Funnel Display and Funnel Sans from Google Fonts, and optional motion modules from design-taste-frontend. System fonts are used when offline.

F. Maxwell Harper and Joseph A. Konstan (2015). [The MovieLens Datasets: History and Context](https://doi.org/10.1145/2827872). *ACM Transactions on Interactive Intelligent Systems*, 5(4), Article 19.

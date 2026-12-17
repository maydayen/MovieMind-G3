# MovieMind Phase 2 working design

These notes describe the running demo and the decisions that still need team review.

## 3.4 Interface and API

The finder accepts a genre, mood and maximum whole minutes. Either preference can be Any. The results keep the controls available and explain each match. Changing a preference clears the old results and cancels pending requests.

```http
POST /api/recommendations
Content-Type: application/json

{"genre":"Adventure","mood":"Uplifting","minutes":105}
```

The response is a JSON array. Its first item for this example is shown below.

```json
{"movie":{"title":"The Sky Beyond Pine Lake","genre":"Adventure","mood":"Uplifting","minutes":105},"reason":"Matches your genre and mood","matches":2}
```

The server rejects unknown categories and limits outside 1–600 minutes with HTTP 400. A valid request with no candidates returns HTTP 200 and an empty array. The demo filters by duration, counts exact matches and breaks ties by shorter duration. Any does not score a point. With both options open the shortest films come first. No score represents a probability.

## 5.1 Proposed data source

[MovieLens Latest Small](https://files.grouplens.org/datasets/movielens/ml-latest-small-README.html) from GroupLens, University of Minnesota, contains 100,836 ratings and 3,683 tag applications across 9,742 films and 610 users in the September 2018 snapshot. Record the actual download date and checksum before experiments. Acknowledge [Harper and Konstan (2015)](https://doi.org/10.1145/2827872), retain the licence conditions on redistribution and obtain permission before commercial use. No MovieLens records are bundled here.

## 5.3 Representation and storage

| Source | Fields used | Intended purpose |
| --- | --- | --- |
| movies.csv | movieId, title, genres | Catalogue and multi-genre matching |
| ratings.csv | userId, movieId, rating, timestamp | Offline preference profiles |
| tags.csv | userId, movieId, tag, timestamp | Candidate mood evidence |
| links.csv | movieId, imdbId, tmdbId | External identifier lookup |
| Proposed enrichment | movieId, runtimeMinutes, source, reviewed mood labels | Time filter and explanations |

Join on movieId. Keep raw CSVs read-only outside the public web directory. The demo only handles four simple fields without quoting. Use a CSV parser with quoted-field support before importing real titles. Preserve multiple genres and unknown values. Review the runtime provider's terms and have two members review ambiguous mood labels before use.

## 5.4 Privacy and limitations

MovieLens IDs are pseudonymous. Do not link them to visitors. Limit raw records to the project team and review deletion after assessment. The catalogue dates from 2018 and lacks structured mood, runtime and demographics. Exclude unknown runtimes when a time limit applies and never describe an unknown mood as a match.

## 7.1–7.3 Responsible AI checks

| Risk | Control or planned check | Evidence to collect |
| --- | --- | --- |
| Invalid requests | Server allowlists and time bounds | MVC tests for invalid categories and durations |
| Privacy | No accounts or stored preference profiles | Check logs and storage for submitted values before deployment |
| Misleading output | Explain only actual matches and allow edits | Compare reasons with inputs for each returned film |
| Popularity bias | Compare exposure of the most-rated fifth of films against a popularity baseline | Record top-10 exposure and relevance by genre and mood once ratings exist |
| Empty or unavailable service | Show a recovery message and retain editable inputs | Test a 60-minute request and a stopped backend |
| Stale results | Abort superseded requests | Change a field before a delayed response arrives |

The demo does not establish demographic fairness or meet a measured accuracy target. For Chapter 6, define how partial lists count toward the proposed 70% top-10 target and measure the three-second target end to end.

## Integration decisions

Agree on runtime provenance, mood definitions and whether to keep the strict time limit. For Chapter 4, define how anonymous genre preferences map to trained clusters and how fuzzy scores affect ranking. Without visitor ratings the app cannot exclude films already seen. Keep the current ranker as a comparison baseline. Record the dataset version, method and test evidence separately from the synthetic demo.

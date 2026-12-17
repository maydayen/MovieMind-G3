# MovieMind data dictionary

**Phase 2 · Sections 5.1 and 5.3**
[Source and citation](README.md) · [Original GroupLens documentation](raw/ml-latest-small/README.txt)

MovieLens Latest Small (26 September 2018) supplies movie titles, genre labels, rating histories, tags and external identifiers. MovieMind can use these records to study patterns in historical ratings. The six fictional films in the interface preview and the separate popularity chart are outside this dataset.

## 5.1 Snapshot inventory

| File | One record represents | Records | Planned use |
| --- | --- | ---: | --- |
| [movies.csv](raw/ml-latest-small/movies.csv) | A catalogue entry | 9,742 | Display titles and match genres |
| [ratings.csv](raw/ml-latest-small/ratings.csv) | One user's rating of a film | 100,836 | Form preference profiles for clustering |
| [tags.csv](raw/ml-latest-small/tags.csv) | One free-text tag applied to a film | 3,683 | Review possible evidence for mood rules |
| [links.csv](raw/ml-latest-small/links.csv) | A movie's external identifiers | 9,742 | Look up permitted supplementary metadata |

Counts exclude headers. There are 610 distinct raters, 58 distinct taggers and 1,589 distinct tag strings. Tag applications count repeated uses of a tag across films or users.

## 5.3 Field definitions and storage

The four original UTF-8 files reside in `data/raw/ml-latest-small/`. Use a CSV reader that respects quoted commas and escaped quotes. Types below are proposed application types for the existing Java design. CSV fields are stored as text. Only `links.tmdbId` contains empty fields in this snapshot.

### movies.csv

| Field | Java type | Example | Definition and constraints |
| --- | --- | --- | --- |
| movieId | int | 1 | Primary key. Positive MovieLens identifier, unique per catalogue entry. IDs are not consecutive. |
| title | String | Toy Story (1995) | Display title, usually with a release year. Preserve punctuation and Unicode. Titles are not unique. |
| genres | String | Adventure&#124;Animation&#124;Children&#124;Comedy&#124;Fantasy | One or more pipe-separated labels. Match whole labels. The literal `(no genres listed)` indicates unknown genres. |

The 19 observed labels are Action, Adventure, Animation, Children, Comedy, Crime, Documentary, Drama, Fantasy, Film-Noir, Horror, IMAX, Musical, Mystery, Romance, Sci-Fi, Thriller, War and Western. The current interface offers a subset. “Any genre” is a UI choice.

### ratings.csv

| Field | Java type | Example | Definition and constraints |
| --- | --- | --- | --- |
| userId | int | 1 | Pseudonymous historical rater ID shared with tags. Unrelated to a MovieMind visitor. |
| movieId | int | 1 | Foreign key to movies.movieId. |
| rating | double | 4.0 | Explicit rating in half-star steps from 0.5 to 5.0 inclusive. Missing interactions carry no score. |
| timestamp | long | 964982703 | Time the rating was recorded, in Unix seconds since 1970-01-01 00:00 UTC. |

The pair `(userId, movieId)` is unique in this snapshot. The example records a four-star rating for Toy Story. A rating matrix can use users as rows and movies as columns, preserving the distinction between unrated and low-rated films.

### tags.csv

| Field | Java type | Example | Definition and constraints |
| --- | --- | --- | --- |
| userId | int | 2 | Pseudonymous tag author, in the same ID space as ratings.userId. |
| movieId | int | 60756 | Foreign key to movies.movieId. A movie can receive multiple tags. |
| tag | String | funny | User-supplied text. Treat as subjective evidence, never as a verified mood label. |
| timestamp | long | 1445714994 | Tag application time in Unix seconds, UTC. |

A user can apply more than one tag to a film. The triple `(userId, movieId, tag)` is unique in this release. No separate tag-event ID is supplied.

### links.csv

| Field | Java type | Example | Definition and constraints |
| --- | --- | --- | --- |
| movieId | int | 1 | Primary key and foreign key to movies.movieId. One link row per film. |
| imdbId | String | 0114709 | Numeric portion of an IMDb title identifier. Preserve leading zeroes. Prefix with `tt` only when constructing an IMDb identifier. |
| tmdbId | Integer | 862 | Optional TMDB movie identifier. A blank maps to null. For example, movieId 791 has no TMDB ID. |

### Relationships and observed gaps

```text
movies.movieId (1) ─── (1)     links.movieId
movies.movieId (1) ─── (0..*)  ratings.movieId
movies.movieId (1) ─── (0..*)  tags.movieId
```

All movie references resolve to catalogue entries. There is no separate users table. Joining all ratings and tags directly by movieId would repeat ratings for each tag. Summarise each source per movie first when producing a catalogue view.

| Observation from the downloaded snapshot | Implication for MovieMind |
| --- | --- |
| 9,742 movie IDs but 9,737 distinct titles | Use movieId for joins. |
| 9,724 movies have ratings. 18 have none. | Preserve the full catalogue when attaching rating summaries. |
| 1,572 movies have tags. 8,170 have none. | A missing tag gives no evidence about mood. |
| 34 entries have no listed genre. | Do not claim a genre match for these films. |
| 8 entries have a blank TMDB ID. | Check the identifier before relying on external metadata. |

### Proposed enrichment, separate from the raw files

Neither running time nor a structured mood label is included. The following fields are proposals for review with the model and rules teams.

| Proposed field | Type | Meaning |
| --- | --- | --- |
| movieId | int | Reference to the original movie entry. |
| runtimeMinutes | Integer | Positive duration from a permitted source, null if unverified. |
| runtimeSource | String | Source reference for a verified duration. |
| moodLabel | String | Reviewed mood assignment. Use one row per movie and mood if multiple labels apply. |
| moodEvidence | String | Rule or tag evidence supporting the proposed classification. |

A strict viewing-time limit requires a verified duration. Only explain a mood match when a reviewed assignment supports it. No supplementary metadata, cleaning or train/test split has been applied here.

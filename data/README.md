# MovieMind data sources

[Data dictionary and coverage checks](data-dictionary.md) · [Raw files and licence](raw/ml-latest-small/README.txt)

## MovieLens Latest Small

GroupLens Research at the University of Minnesota released this development snapshot on **26 September 2018**. We retrieved the [official archive](https://files.grouplens.org/datasets/movielens/ml-latest-small.zip) on 17 December 2026. Its activity covers 29 March 1996 through 24 September 2018. GroupLens sampled users who had rated at least 20 films. The [release documentation](https://files.grouplens.org/datasets/movielens/ml-latest-small-README.html) describes the sampling and file formats.

- Archive SHA-256 is `696d65a3dfceac7c45750ad32df2c259311949efec81f0f144fdfb91ebc9e436`.
- Keep the original files in `raw/ml-latest-small/` unchanged. The download URL can change in place. Use the recorded snapshot for repeatable class experiments.
- Keep enrichment and processed outputs separate. Do not serve this directory as static web content. The browser demo uses six fictional titles.
- Treat user IDs as pseudonyms. Avoid attempts to identify or contact raters. No demographic fields are supplied.

## Usage and attribution

The GroupLens terms apply to the dataset and transformations. Acknowledge GroupLens, retain the same terms when redistributing, and avoid implying endorsement. Commercial or revenue-generating use requires prior permission. See the full usage licence in the original README included with the snapshot.

Cite F. Maxwell Harper and Joseph A. Konstan (2015), [The MovieLens Datasets: History and Context](https://doi.org/10.1145/2827872), ACM Transactions on Interactive Intelligent Systems, 5(4), article 19.

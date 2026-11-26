# World News in One Image — 25 November 2026

![make.fun](https://make.fun/badge/news-image-20261125.svg)
![rank](https://make.fun/badge/news-image-20261125/muammarkhadafi/makefun-news-image-20261125/rank.svg)
![reward](https://make.fun/badge/news-image-20261125/muammarkhadafi/makefun-news-image-20261125/reward.svg)

One image summing up the world news of Wednesday, 25 November 2026, for the
[make.fun bounty](https://make.fun/bounty/news-image-20261125).

The image is a newspaper-style front page drawn from the day's reporting:
China carrying Pakistan's first astronaut into orbit, fresh attacks on
shipping in the Strait of Hormuz, Huawei's conviction in a US trade-secrets
trial, Colombia freeing every hostage in a Cartagena supermarket siege,
dozens trapped in a flooded gold mine in West Java, Indonesia, and
Bangladesh raising garment wages 36% after weeks of protests.

## Entry

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. The run is deterministic: both runs write the same
bytes.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`entry.png` is 1024x1024, under 1 MiB.

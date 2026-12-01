# Pitch & progress film

**Watch:** [`private-by-jmac-pitch.mp4`](private-by-jmac-pitch.mp4) (82 s, 1920×1080, silent)

A short film about Private by JMAC: the private upload, funding from a browser wallet, the two-provider commit and reveal, the Evaluation receipt and its three checks against the contract, the disagreement, timeout and refund paths, and the project's progress from Sep 28 to Nov 30.

The film rebuilds the app's real components from source, using their real labels, and takes its values from `docs/m4/evidence/anvil-settlement.md`, `docs/m4/acceptance.md` and `git log`. `REVIEW.md` lists every source and flags the few illustrative values.

## Editing

The video is HTML rendered with [HyperFrames](https://hyperframes.heygen.com). Each scene is one file in `compositions/`, and `index.html` sets when each scene plays.

```sh
cd docs/pitch-film
npx hyperframes@0.10.4 preview   # live preview in the browser
npx hyperframes@0.10.4 render -q delivery -o private-by-jmac-pitch.mp4
```

`SPEC.md` is the shot list and design rules, and `REVIEW.md` has the review notes and known weak spots. Leave feedback with a timestamp, for example "t=41s: checks tick too fast".

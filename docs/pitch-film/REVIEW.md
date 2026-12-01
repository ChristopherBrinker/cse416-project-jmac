# Review: Private by JMAC pitch & progress film

82.3 s · 1920×1080 · 30 fps · 7 scenes · silent

## Creative calls

- Followed the brief's scene order as the storyboard, so no alternative storylines were written.
- One carrier runs through the film: the `66.7%` score. It starts as an unverified number from one host, becomes the landing receipt, is reproduced by two providers, and comes back as the verified receipt.
- Worlds: light for the product (landing, dashboard, receipt, progress, end card), dark for the protocol and the failure case. Transitions: zoom through a button, an iris out of cobalt, colour floods (light→dark, Accepted step→light), a dip cut, a whip, a mark assembly.
- UI is rebuilt from the components' source at about 2x (`apps/web/src/components/dashboard/*`, `app/page.tsx`), using their real labels: Upload a benchmark, Start a new evaluation, Fund job · 0.0005 ETH, JobTimeline steps, the Evaluation receipt with its 3 checks, Refund job, Wrong network.

## Facts and where they come from

- Tx hashes, provider wallets, contract address, reverts (`Job not complete`, `Commit deadline passed`): `docs/m4/evidence/anvil-settlement.md`. Completion tx = the reveal B tx of the accepted job (assumed to emit JobComplete).
- Landing receipt values (`dc01d803…47c08c`, `0x051bd1…0a342`, `0xbe98b0…35898`): `app/page.tsx`.
- 91 contract tests and 138 worker tests: `docs/m4/acceptance.md`. E2E: `.github/workflows/evaluation-e2e.yml`.
- Ledger dates/PRs/commit hashes: `git log`. Docker = 0984561 (in #6's branch); wallet signing = 7cfb545 (#20).
- **Made-up example values:** chain `1` in the Wrong network banner (the UI shows whatever chain the wallet is on). The SHA-256 callout in the upload beat is a film overlay. The real upload dialog shows "Benchmark uploaded" and a benchmark ID, not the hash.
- The honest limitation is on screen: the receipt's own sentence "it does not prove either ran the model honestly".

## What was measured / looked at

- `hyperframes check`: ok (no errors). The remaining warnings are kept on purpose:
  - `line_unread` (31): mostly short-lived UI status text (Uploading…, Approve in your wallet…, commit counters) that is meant to read as a state change, and long receipt paragraphs where only the highlighted part is the read.
  - `text_below_floor` (7): UI detail (badges, chips) at 20–26 px. Titles and key values are 40–112 px.
  - `film_silent`: no music source (HeyGen not signed in).
- Looked at: review sheets, every seam, phone-width sheet. At 360 px only the titles read. This is a landscape pitch film.
- Nobody has watched it at full speed with sound, because there is no sound.

## Weakest shot

- Upload (12–25 s) is the densest: three dialogs in 12.8 s. With more time, cut the New evaluation dialog to one beat or give the scene ~2 s more.
- Progress ledger rows are 30 px over a long list. They are readable, but the scroll is quick.

## Next

- Add music + click/whoosh effects once a source is available (`npx hyperframes auth login`, then the bgm catalog).

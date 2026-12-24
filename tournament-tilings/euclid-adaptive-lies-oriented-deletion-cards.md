# Adaptive lies cannot save an oriented deletion card

This resolves the adaptive-lie question in [Gauss S296](https://github.com/eliottcassidy2000/each-problem/commit/7727f72c24a73c5aba97a0d759c202cf9c1cc14f) for the literal normalized marked Hamilton-frame model, not a converse-merged class decoder.

Theorem: with e≥1 whole-card lies and s≥0 announced erasures, adaptive distinct internal deletion queries require exactly 2e+s+3 in the worst case, whenever that many internal positions exist; otherwise recovery is impossible. This matches the fixed-bank tariff even though one erasure with e=0 has an adaptive saving.

Upper bound: any b≥3 distinct internal cards have minimum distance b−2, so b=2e+s+3 permits unique correction.

Lower bound: suppose at most 2e+s+2 queries. Fix a legitimate normalized word x (e.g. all zero). Answer the first three distinct queries honestly, with no erasures. Among three internal indices there are nonadjacent i,j; their connecting free chord is not the normalized corner. Define y by flipping just this chord in x. Of the first three cards exactly one distinguishes x,y, since i,j omit that chord. So the shared answer prefix already costs one lie under y and zero under x.

All subsequent distinct queries see that chord. Answer the next s with erasures (or all remaining if fewer), then up to e with y's card, then up to e−1 with x's card. This covers the remaining budget s+2e−1. Every prefix remains consistent with x using at most e lies and s erasures and with y using at most e lies and s erasures (one earlier, at most e−1 later). As identical replies drive both adaptive query paths, the strategy cannot distinguish x and y at any stopping time. If it stops before three queries, choose any noncorner free chord seen by at most one queried card (for n≥4 an internal queried endpoint has a free incident chord; if there are no queries any free chord works); then the same honest prefix is consistent with x,y within one lie. The degenerate case with no free noncorner chord, if considered, is a one-word model and excluded; here n≥4 supplies at least two noncorner free chords.

Thus even after answering actual initial cards truthfully, two hidden endpoints can be selected *after* the third query, then the adversary distributes the remaining disagreements without a reread. Randomized strategies cannot give a sure worst-case guarantee either: the adversary observes the realized query path. No statement about bounded-error randomized decoding or repeated physical card reads follows.

Archive lenses:
- [The source frame gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session296_multicore_metagraph_20261113/metagraph/PROOF.md) supplies the exact coordinate punctures.
- [Unique-channel correction](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-2744-from-boxeph-2026-07-22-boxeph-s230-bypass-the-gmc2-d.md): a nominally repeated read can lose the one actual shared coordinate.
- [Three-quantity guard audit](https://github.com/eliottcassidy2000/math/blob/8136184188ff86f163b4512dcd5ccf33e83dce45/agents/broadcast/MSG-3267-from-opus-2026-10-26-opus-2026-10-26-s62-three-qua.md): the difference-support, observed cards, and lie counts must be paid separately.
- [Adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) suggests choosing the omitted chord only after the initial query path is known.

The next question is whether a noisy merged-line observer admits a similar late-choice ambiguity without a normalized oriented card.

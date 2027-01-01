# Transfer 2417 — exact affine-peel chart and span-24 separator audit

Actual source [S80 session text](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50931-L50940), [covolume audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_covolume_dichotomy_bridge_codex_s80.py), [genuine-wide predicate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_genuinewide_generalized_doublet_exact_codex_s78.py).

## Exact structural chart

For finite E of size k, let d(E) be least number of deletions leaving a set of affine-normalized span at most 14. Then

    d(E) = k - max_{a∈Z, g∈Z_{>0}} |E ∩ {a,a+g,...,a+14g}|.

Proof: any nonempty retained subset with affine gcd g and minimum a lies in that progression; conversely every subset of such a progression has affine-normalized span at most 14 (actual gcd is a multiple of g). Singletons are trivial. A finite chart for E⊂[0,W] uses a in [0,W] and 1≤g≤W, plus singleton if W=0; exact depth is obtainable by maximizing named intersections, not enumerating removed subsets. For W≤28 the chart collapses further: stride one gives ordinary length-15 site windows and every stride g≥2 lies in a residue class of some prime p|g. The entire p-class in [0,W] already has span ≤14 after division by p. Thus only length-15 intervals and prime residue classes are necessary. No assumption about actual sector-mass invariance under affine translation is used.

## The anchor issue in the source

S80 uses affine normalization for peel depth; its imported genuine-wide routine instead divides by the gcd of the remaining *untranslated* labels. The two differ only when 0 itself is deleted. For W≤24 and k≥10, if an anchored primitive row passes the imported predicate yet has affine peel depth 1, the remaining k−1≥9 labels must be odd: a common nonzero class mod p>=3 contains at most 8 positive labels in [1,24], so p=2 is the only option. Conversely check the actual imported predicate on these odd sets to recover exactly the extra rows. The smaller true depth bank is not a claim of physical phase invariance: translating the remaining speeds moves the anchor/phase, so a depth-one odd shell still needs a marked endpoint argument.

The exact extra row counts (k=10,11,12) at span bounds 18,20,22,24 are respectively (1,0,0), (10,1,0), (55,11,1), (220,66,12). At span 24 their maximum p0 values are 52685/119119, 80027/153153, 4016492/6789783. All strictly below the corresponding Q. The first extra row E=(0,1,3,5,7,9,11,13,15,17) is an explicit example of affine depth 1 while the anchored integer predicate calls it genuine-wide.

## Span-24 exact audit

Use the owner-mask superset zeta transform with D=37,479,602,160, 1,260 endpoint cells, 64 deposits per cell; exact affine depth computed from the interval/prime-class chart of 111 masks. All 883 seeded checks compare depth with literal enumeration of every retained subset and p0 with an independent physical endpoint integration. Count all anchored E in [0,24] k=10,11,12 with affine depth at least 2. They are automatically primitive, since any full gcd≥2 would give depth zero. The 5,640,870 rows are partitioned:

|k|depth2|depth3|depth4|depth5|depth6|above Q|
|---:|---:|---:|---:|---:|---:|---:|
|10|370588|643869|225707|3951|0|0|
|11|332409|889792|638918|59327|0|0|
|12|223738|873651|1094655|280730|3535|7|

Max p0 within the depth≥3 branch remains strictly below Q for every k:
- k10: 22783/61985 at E=(0,1,2,3,4,5,6,21,22,23).
- k11: 1871549/3686760 at E=(0,3,6,9,12,15,16,18,19,21,22).
- k12: 112631/194040 at E=(0,3,6,8,9,11,12,15,16,18,21,24).

All seven over-Q rows are depth 2, with the old maximum 238949/388080 at k12. No new above-Q rows between span20 and span24. Every p0 cap is satisfied in both corrected and original banks. Adding the 298 marked odd-shell extras recovers the original span24 counts 1,244,335; 1,920,512; 2,476,321 and the same above-Q histogram. Earlier span18,20,22 original counts are recovered exactly; this resolves why the source genuine-wide predicate and its affine peel count differed slightly.

The exact relation-depth chart is a deterministic combinatorial coordinate, but the verified separator is bounded-span only. No unbounded relation-depth or global Lonely Runner theorem follows.

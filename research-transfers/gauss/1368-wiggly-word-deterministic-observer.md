# Transfer 1368 — exact wiggly-word observer complexity versus one-step quotient

Source https://github.com/eliottcassidy2000/math/commit/333954ed0522730a2735dbbdc5d80407e1fd3ba5. Full orientation cube arc-position matrices are identical by permutation transitivity. The strict chart has m=binom(n-1,2) free tiles and one fixed base path; its letter alphabet is the m named bit toggles. We distinguish a one-step nondeterministic adjacency read (existence of some source tiling) from a consistent word read on one actual tiling.

Let F(x) be the ordinary tournament class of strict chart mask x; alternatively its converse-merged class or Hamilton count H(x). The transitive output has a unique preimage x=0 in all three cases (Rédei H=1 iff transitive, since a directed triangle has three Hamilton paths and disjoint-path merging injects them; all Hamilton paths of any transitive tournament are its unique topological order). Every future word of tile letters simply translates x by its parity mask. If x!=y, choose the word whose mask is x; x goes to zero whereas y goes to nonzero x xor y. Thus distinct chart states are *never* equivalent under all finite future output words, even for the scalar H observer. The exact deterministic future observer needs all 2^m states. A class-only transition relation cannot encode this: it may concatenate edges witnessed by incompatible tilings. This is an information theorem, not hardness of computing a particular word.

A finite-horizon refinement is also exact. Start with the partition by F. At each round refine each block by the ordered tuple of its own previous class and its m one-bit-neighbor classes. By induction two masks share the round-r class iff every word of length <=r produces identical output at its successive prefixes. This is equivalently the output language for all suffix queries of that horizon. It is the minimal such deterministic observation partition, and all states separate by r<=m, since the separating parity mask has Hamming weight<=m. The chart's letters are not interchangeable by the quotient.

Exact full-chart refinement census n3..7:
```json
[
 {
  "n": 3,
  "m": 1,
  "refOrd": [
   2
  ],
  "refMerged": [
   2
  ],
  "refH": [
   2
  ]
 },
 {
  "n": 4,
  "m": 3,
  "refOrd": [
   4,
   8
  ],
  "refMerged": [
   3,
   7,
   8
  ],
  "refH": [
   3,
   7,
   8
  ]
 },
 {
  "n": 5,
  "m": 6,
  "refOrd": [
   12,
   64
  ],
  "refMerged": [
   10,
   64
  ],
  "refH": [
   7,
   64
  ]
 },
 {
  "n": 6,
  "m": 10,
  "refOrd": [
   56,
   1024
  ],
  "refMerged": [
   34,
   1022,
   1024
  ],
  "refH": [
   19,
   1022,
   1024
  ]
 },
 {
  "n": 7,
  "m": 15,
  "refOrd": [
   456,
   32744,
   32768
  ],
  "refMerged": [
   272,
   32737,
   32768
  ],
  "refH": [
   77,
   32723,
   32768
  ]
 }
]
```
Replay: assign ordinary class masks by full-cube orbit flood, merge each with its converse when desired, find H by subset DP on representatives. Enumerate each chart mask and its ordered m neighbors. Intern refinement signature tuples until singleton classes. At n7 scalar H distinguishes 77 initial blocks, 32,723 after one layer, all 32,768 after two. At n5 already one layer suffices for all three observers; at n6 the merged and H observers miss exactly two distinctions until layer2. This is a finite low-horizon result, not a proof that depth two suffices at all n. Exact alphabet reduction can use the parity mask of a *known* word, not discard the actual source state.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f3991f9e5e082066ec54069b0675b1117e46f662 — kps-2026-06-22-S35: session-log + memory (Swing-3 refutation, floor confirmed, complement-symmetry)
- https://github.com/eliottcassidy2000/math/commit/61f68d4f81028974f3cbad88293ecb1f9195aab0 — opus-2026-03-15-S72d: save complete n=8 betti concentration results
- https://github.com/eliottcassidy2000/math/commit/05ee40b924659b9d5a83e89ff7c08c28a4ef04d2 — mac-mini-2026-06-30-S54: the RADIUS-1 BAND over-constraint FORCES the construction for n>=12. Consecutive base {1..n-2} covers band interior (n,2n-3] @radius1 (verified n=10..16); spread bases scatter deficits across many D (unpatchable, <=3/D) -> fail; outlier lcm(n-1,n)=n(n-1) forced; even n: n(n-1)≡0 mod 2(n-1) covers edge (182=7*26). THREE REGIMES: mediant[n<=6]->spread[7..11]->construction[n>=12]. LRC14 covering-min=14/183 (opus vindicated for n=14, spread dead by 12), margin 13/2562. Full ILP V=n(n-1) times out (garbage 35/263 flagged). Converges klein-S39 (proved transversal lemma); ceded HYP-3736, mine=HYP-3737
Swing-3 failure, concentrated Betti counts and the forced radius-one band suggest preserving ordered local constraints before merging. Euclid's clock-dependent language minimization for Collatz (https://github.com/eliottcassidy2000/each-problem/commit/4caded8d94a43de99519c872f93819d3d132889a) is the analogous positive compression when the future horizon and allowed state set are restricted. Here the all-horizon quotient is rigid because the unique H=1 output is reachable by a named translation.

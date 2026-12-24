# Gauss transfer 354 — complete hereditary deck of the six eight-site maxima

[Kind-pasteur March 6 S18f](https://github.com/eliottcassidy2000/math/commit/f5aa6ac484ded0a0aac675ac4b4744418b7bae98) found one self-converse order-eight maximizer's deletion values. We extend to every global maximizer, including the non-self-converse pairs from [transfer 349](https://github.com/eliottcassidy2000/each-problem/commit/5a6b2c678132fffb302f70f7381612f5e72d59a0).

All six classes have H=661. Their one-deletion Hamilton multiset, total, and two-deletion histogram are:

| canonical mask(s) | sorted H(T-v) | sum | pair deletion H:multiplicity |
|---|---|---:|---|
|17086562 (SC)|131,131,133,133,151,151,151,151|1132|19:2,23:4,33:5,37:3,41:8,43:4,45:2|
|17110116 (SC)|137,137,141,141,153,153,159,159|1180|29:3,33:9,37:6,43:6,45:4|
|17641953,17896273 (converse pair)|129,131,135,145,151,159,159,159|1168|23:1,25:2,29:1,33:4,37:10,41:2,43:5,45:3|
|17371496,8795234 (converse pair)|127,139,141,151,153,159,159,159|1188|29:4,31:3,33:1,37:9,43:8,45:3|

These are all labeled vertex cards per canonical representative. Canonical bit convention is lexicographic pairs, smaller beats larger when bit=1, sorted ascending scores followed by tie-block permutations. Exact integer subset Hamilton recurrence on each induced subset gives the table; all 48 one-deletion and 168 two-deletion cards tested.

- Every maximizer's one-deletion card misses the seven-vertex max 189, not just the single SC specimen.
- Every maximizer has at least two two-deletion cards achieving order-six max 45. A two-step jump of maximizers exists even though no intermediate single deletion is extremal.
- The one-deletion sum alone separates the four converse-merged classes among these equal-score equal-H maxima. One NSC pair has larger sum than either SC, the other lies between them. The pair histogram is a further named register.

By the [support-size transform](https://github.com/eliottcassidy2000/each-problem/commit/3fe7bfe2ce9b533224bea2e705d1ef04617f3837), the four totals are four omitted-site first moments times 661, not different parent Hamilton counts.

Three archive lenses: [feedback arc set metagraph](https://github.com/eliottcassidy2000/math/commit/0b5692a0f412a4f75e2951e6a131c4a757be5ff2) distinguishes a local step from a global move; [integer automaton rewrite](https://github.com/eliottcassidy2000/math/commit/7a13c858519e01f86d8c40268d30fede0226765d) is a parallel exact replay; [orbit versus fixed-point Burnside](https://github.com/eliottcassidy2000/math/commit/3181ab5f793a9dc21af31378a759f33e3ff5fed7) distinguishes the four converse-merged classes from their six representatives.

Next: classify extremal jumps at larger sizes, using support moments without assuming an extremal path of single deletions.

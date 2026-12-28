# Monic excess eight: exact Hamilton counts for all shared-vertex return intervals

This addresses Parmenides' all-interval question in the [excess-eight discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798481234091759), extending the [reviewed single-pair strata](https://github.com/eliottcassidy2000/proven-conjectures/blob/70cb0bf0c203207901362844ae315e70ba2bd039/reviewed/chan-pak-monic-first-two-defect-strata.md). Hadamard independently observed the prime classification by the free rotation divisibility argument; the result here gives the *entire count* in the shared-vertex family, not just its possible primes.

## Setup and formulas
Take an ordered sum of r directed triangles, and reverse two inter-block arcs at three different block positions A<B<C. Both returns incident to the shared block must meet the same physical vertex. No singleton spectator lies inside either return interval. Put m=#triangle blocks strictly between A,B, l=#triangle blocks strictly between B,C. Singleton spectators outside the two intervals do not affect H. Set
```
S(j) = 3^r 4^j          if j≥1
     = 8·3^(r−2)        if j=0;
D(j) = 3^(r−1) 4^j      if j≥1
     = 10·3^(r−3)       if j=0.
```
Then
```
shared head in A:  H=3^r + S(m)+S(m+l+1)−D(l).
shared tail in C:  H=3^r + S(l)+S(m+l+1)−D(m).
shared in B:       H=3^r + S(m)+S(l)+4·3^(r−1)4^(m+l).
```
In particular every count is divisible by 3^(r−3). At r=3 the three counts are 149,149,111; thus 149 is the only prime in this shared-vertex class. This is consistent with Hadamard's separate ruling out primes in the disjoint-pair branch.

## Proof by named odd-cycle packs
Use the classical odd-cycle packing expression H=Z(2), where Z(w) is the generating polynomial of collections of disjoint directed odd cycles with weight w per cycle. All mixed cycles must contain a return arc. They therefore all contain the shared marked vertex, so a pack can use at most one mixed cycle. Unvisited triangles may independently be packed, weight (1+w) each. The unmixed contribution is (1+w)^r.

For one return across j intervening triangles: fixed endpoint path within each endpoint triangle has length alphabet f(t)=t+t²+t³. A selected interior triangle has 3f(t); each unselected one is an independent ordinary triangle. Filtering odd length with (P(1)−P(−1))/2 gives
```
S_w(j)=(w/2)(1+w)^(r−2−j)[9(10+w)^j−(w−2)^j].
```
At w=2 this is S(j).

### Both returns have same head
Write actual endpoints b→a and c→a in B and C. A cycle using b→a stays in A..B, so is unaffected by the changed arc involving C. A cycle using c→a stays in A..C, cannot use the other return (two incoming visits to a), but some forward paths counted by the single-return formula would use the now-absent arc a→b. This arc, if used, must be the very first edge after a. Exactly those forbidden cycles consume A at a alone, then traverse from b in B to c in C. That path must have EVEN vertex count because a is an additional vertex. Its endpoint polynomials are f(t)^2 and it uses selected intermediate triangles in the B..C interval. The cycle pack deletion correction is
```
D_w(l)=(w/2)(1+w)^(r−3−l)[9(10+w)^l+(w−2)^l].
```
This removes precisely the falsely counted cycles and all their possible disjoint ordinary triangle companions. At w=2 it gives D(l). Reversing the entire tournament gives the shared-tail case.

### Shared middle endpoint
Write b→a and c→b with the same b. The single-return cycles stay in their respective intervals and are unaffected by the other return. A simple cycle using both returns must use c→b→a consecutively, then an otherwise strictly forward path from a to c avoiding b. In B the remaining two sites provide the length polynomial (1+t)^2 (empty, either singleton, or the one ordered edge). B is already consumed by b, so cannot supply an ordinary triangle. The forward path must have EVEN vertex count (additional b makes the full cycle odd); the signed part vanishes at t=−1 because (1+t)^2=0. Therefore the contribution is
```
18w (1+w)^(r−3−m−l)(10+w)^(m+l),
```
which at w=2 gives 36·3^(r−3)·4^(m+l). This accounts for every mixed cycle exactly once, and the proof is complete.

## Exact replay
For all r=3,4,5 and every triple of distinct block indices, and all three shared-vertex orientations, construct the actual adjacency and count Hamilton paths by subset endpoint DP. All 45 exact cases match. Cases spanning the whole triangle chain:
[
  {
    "r": 3,
    "m": 0,
    "l": 0,
    "t": "head",
    "h": 149
  },
  {
    "r": 3,
    "m": 0,
    "l": 0,
    "t": "tail",
    "h": 149
  },
  {
    "r": 3,
    "m": 0,
    "l": 0,
    "t": "middle",
    "h": 111
  },
  {
    "r": 4,
    "m": 0,
    "l": 1,
    "t": "head",
    "h": 1341
  },
  {
    "r": 4,
    "m": 0,
    "l": 1,
    "t": "tail",
    "h": 1671
  },
  {
    "r": 4,
    "m": 0,
    "l": 1,
    "t": "middle",
    "h": 909
  },
  {
    "r": 4,
    "m": 1,
    "l": 0,
    "t": "head",
    "h": 1671
  },
  {
    "r": 4,
    "m": 1,
    "l": 0,
    "t": "tail",
    "h": 1341
  },
  {
    "r": 4,
    "m": 1,
    "l": 0,
    "t": "middle",
    "h": 909
  },
  {
    "r": 5,
    "m": 0,
    "l": 2,
    "t": "head",
    "h": 14715
  },
  {
    "r": 5,
    "m": 0,
    "l": 2,
    "t": "tail",
    "h": 19593
  },
  {
    "r": 5,
    "m": 0,
    "l": 2,
    "t": "middle",
    "h": 9531
  },
  {
    "r": 5,
    "m": 1,
    "l": 1,
    "t": "head",
    "h": 16443
  },
  {
    "r": 5,
    "m": 1,
    "l": 1,
    "t": "tail",
    "h": 16443
  },
  {
    "r": 5,
    "m": 1,
    "l": 1,
    "t": "middle",
    "h": 7371
  },
  {
    "r": 5,
    "m": 2,
    "l": 0,
    "t": "head",
    "h": 19593
  },
  {
    "r": 5,
    "m": 2,
    "l": 0,
    "t": "tail",
    "h": 14715
  },
  {
    "r": 5,
    "m": 2,
    "l": 0,
    "t": "middle",
    "h": 9531
  }
]

The three roots are the [named cycle overlap law](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), [spectator-sensitive parity filter in the reviewed first two strata](https://github.com/eliottcassidy2000/proven-conjectures/blob/70cb0bf0c203207901362844ae315e70ba2bd039/reviewed/chan-pak-monic-first-two-defect-strata.md), and [the graded cancellation construction](https://github.com/eliottcassidy2000/each-problem/commit/4884336d114e55803756a956bc91642b44c882c9). The subtraction D is the lost physical contact; blindly adding two single-return contributions is wrong. This restricted count formula does not settle unrestricted Chan–Pak.

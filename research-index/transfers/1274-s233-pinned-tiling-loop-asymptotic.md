# Transfer 1274 — S233: pinned tiling loops are exponentially rare

Source: [Opus March 23 S233](https://github.com/eliottcassidy2000/math/commit/a48978aa849bc0a0eb5a96f13d2fbd403712b11c). The archived script counts the ordinary and converse-folded metagraph, but above n=6 substitutes Aut=1 (so the reported tiling sum is too large). Its assertion that most pinned tile flips are loops is reversed.

## Statement
Pin the directed Hamilton spine 0→1→...→n−1, make every remaining chord independently fair, and choose a uniform chord e among d=binom(n−1,2). Let T^e reverse e. As n tends to infinity,
```
Pr(T^e ≅ T) = ((n−3)/(n−1)) 2^{−(n−2)} + O(n³ 2^{−3n/2}).
```
The same estimate holds for converse-folded loops, i.e. T^e ≅ T or T^op. Thus nearly every physical tile flip leaves its own fiber. This does NOT count distinct edges of the simple metagraph.

## Proof
If a permutation with support k realizes T^e ≅ T, its signed permutation of the unordered edge coordinates satisfies the affine flip equations. For k=2 it is a transposition, whose mutual edge must be e (its fixed coordinate reverses sign). All n−2 other incident pairs must be twins. If distance between the transposed vertices is 2, the pinned intervening path forces opposite contacts. If distance ≥3, the n−2 equality constraints are on disjoint pairs of coordinates, at most one pinned coordinate per pair, so their probability is exactly 2^{−(n−2)}. There are (n−2)(n−3)/2 such chords. k=0,1 impossible.

For k≥3, the number M of moved unordered coordinates is at least k(n−k)+binom(k,2)−k/2=k(n−1−k/2). Each nontrivial coordinate orbit of length L imposes at least L−1 independent signed equalities, even with one prescribed changed coordinate (if inconsistent the probability is zero). Hence their total rank is ≥M/2. At most 2k pinned path coordinates can participate in those moved orbits, because every moved coordinate touches a moved vertex. Conditioning on them costs at most 2^{2k}. For each fixed e, union over at most n^k permutations gives an upper bound sum_{k=3}^n n^k 2^{−k(n−1−k/2)/2+2k}. For k≤n/2 successive terms have ratio at most n 2^{−n/4+4}, so the first term bounds that part up to a constant. For k>n/2 the exponent is −Ω(n²) even after the n^k factor. Thus the error is O(n³ 2^{−3n/2}). This bound is uniform in e, so averaging over e does not introduce an extra n².

For a converse isomorphism, a pair of fixed vertices has the wrong forced sign unless it is e. Thus at most two fixed vertices. The only other fixed edge coordinates are transposition pairs, at most n/2. At least binom(n,2)−n/2−1 coordinates lie on nontrivial orbits. Their rank is ≥ half this number; conditioning on the whole pinned path costs at most 2^{n−1}. Even after summing over n! permutations the additional probability is 2^{−Ω(n²)}. This proves both assertions.

The ordinary tiling sum is 2^d: each class contributes H/|Aut| because an automorphism fixing a whole ordered path is the identity. The folded sum is (2^d+Σ_SC H/|Aut|)/2, counting converse classes once rather than folding individual tiles by a literal orbit map. Reversing the entire path order and all arcs is a genuine cube involution, but counting its orbits is not the same as that class-weighted folded sum. An arbitrary S_n action does not preserve the pinned spine. In particular degree×fiber size is not the physical edge-boundary count.

## Exact replay
Enumerate all pinned masks and all permutations on n≤6; classify each full board by its labeled permutation orbit before testing chord flips. Record the direct twin condition and compare it with same-class and converse-folded loops:
[
  {
    "n": 3,
    "total": 2,
    "ordinary": 0,
    "fold": 0,
    "twin": 0,
    "other": 0
  },
  {
    "n": 4,
    "total": 24,
    "ordinary": 10,
    "fold": 10,
    "twin": 2,
    "other": 8
  },
  {
    "n": 5,
    "total": 384,
    "ordinary": 40,
    "fold": 40,
    "twin": 24,
    "other": 16
  },
  {
    "n": 6,
    "total": 10240,
    "ordinary": 528,
    "fold": 988,
    "twin": 384,
    "other": 144
  }
]
The twin term matches the formula exactly in all four orders. Other permutations account for the finite-size difference. For n=6 there are 10,240 directed chord trials, 528 ordinary and 988 folded loops: already a small minority.

## Links
The [named path gradient](https://github.com/eliottcassidy2000/each-problem/commit/9e43ceec1fc2339490762495ab5b33886fb96ad0) detects the effect of a pinned chord on Hamilton expectation, whereas this proof detects isomorphism of actual boards. The [physical edge-orbit law](https://github.com/eliottcassidy2000/each-problem/commit/66f3c2cd3fd1877aeb072ca902e30e24d284f066) counts marked flips in the unpinned space. The peer's [actual merge tariff](https://github.com/eliottcassidy2000/each-problem/commit/9900df8693298ae0b41ee39888e9bc90428902ae) likewise distinguishes a marked contact from an aggregate total. A genuine simple-edge asymptotic still needs control of collisions between distinct escaping chords or fibers; this is not a proof of Chan–Pak.

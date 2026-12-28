# S245 — sharp first asymptotic for true parallel-edge excess in the simple tournament metagraph

Source [Opus S245](https://github.com/eliottcassidy2000/math/commit/486441557cac784042019cbc59f26e6240c5402b) separated simple cross-edges, parallel cross-edges, and self-loops but did not give an all-order law for parallel excess. The [signed two-mismatch witness asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/414fb1fd9d92f69c6b913d328b658ee21cf737de) counts permutations, not distinct parallel edges. We now pass from its witness law to actual simple-graph parallel excess.

Use ordinary (not converse-merged) tournament isomorphism classes. Let m=binom(n,2). For distinct classes C,D let k_CD count the physical unordered cube-edge orbits with those endpoints. The true parallel excess, excluding all loops, is P_n=Σ_(C<D)(k_CD−1)_+.

**Theorem.**
`P_n ~ 144 binom(n,4)·2^(m−2n)/n! ~ 6 n^4·2^(m−2n)/n!.`

This is an asymptotic for actual orbit excess, not just witnesses. It yields the leading cross-multiedge correction to the archived decomposition. It does not yet give the exact all-order edge count.

## 1. Two leading labeled configurations

A cross parallel pair at a class T means two distinct Aut(T)-orbits of arcs with isomorphic reversal targets T^e and T^f, neither target isomorphic to T. Choose a witness g with g(T^e)=T^f. If gT=T then e,f belong to the same arc orbit, which is excluded. Otherwise the mismatch set is {g(e),f} and has size two. The signed displacement law shows that support at most four has only two possible permutation types: a 3-cycle and two disjoint transpositions.

*Type A: a cyclic triple C with one exceptional outside vertex x.* For a 3-cycle witness, the two mismatches must lie in a single length-three positive pair-orbit. If it is the internal orbit, the triple is a transitive homogeneous module: its adjacent reversals are both loops and hence do not contribute cross-parallel excess. Otherwise the triple is internally cyclic and every external vertex except one sees the triple uniformly. The exceptional vertex x has a nonconstant contact word of length three. Of its three contacts, the two edges with the majority orientation can be flipped individually to give isomorphic targets, by a rotation of the triple. The two oriented witness rotations yield this same unordered pair of arcs; it is the only distinct pair yielded by these rotations. (Indeed if mismatch set is {a,b}, candidate pairs are {g^(-1)(a),b} and {g^(-1)(b),a}; one is a repeated arc when g has a 3-cycle on the orbit.) There is thus exactly one candidate cross collision per such named configuration, provided it is not itself a loop and the two arcs are not already automorphic.

The probability of this configuration at specified C,x on a uniform labeled board is (1/4)(3/4)·(1/4)^(n−4)=48·2^(−2n). The expected configuration count over all choices is 48 binom(n,3)(n−3)·2^(−2n).

*Type B: a checkerboard between two pairs.* For two transpositions, the two mismatches are forced to be the internal marked arcs. Contacts to the other n−4 vertices are uniform within each pair. The 2×2 cross matrix is invariant under simultaneous row-column swap, hence is either constant or a checkerboard. Constant makes the two pairs twins, giving only loops. A checkerboard instead gives one candidate cross collision of the two internal arcs, via simultaneous endpoint swaps. A specified unordered matching of four sites satisfies this with probability (2/16)(1/4)^(n−4)=32·2^(−2n). There are 3binom(n,4) choices, so its expected count is 96binom(n,4)·2^(−2n).

Let L_n be total expected named count of types A,B. Since binom(n,3)(n−3)=4binom(n,4),
`L_n=288binom(n,4)·2^(−2n).`

## 2. Almost all these configurations are genuine cross collisions

For two distinct configurations, the equality constraints on the arcs from any vertex y outside their combined support have combined rank ≥3. Each configuration imposes rank two: equality across the three sites of C or equality separately within the two pairs. Distinct constraints have combined rank ≥3. The exception of two type-A configurations with the same triple but different exceptional vertices is logically impossible. Thus the pair overlap probability is ≤2^(−3(n−8)) and summing over O(n^8) choices is o(L_n). The same argument rules out a coincident twin pair except when that pair lies within the triple or equals one of the two type-B pairs. The former is excluded by the internal directed triangle and the latter by the checkerboard. Therefore the chance of a configuration together with a transposition at displacement one is o(L_n).

The total probability of any displacement-one witness of support ≥4 is also o(L_n): the 4-cycle imposes 3(n−4) exterior constraints, and for support ≥5 the moved/fixed pair orbits impose (n−s)ceil(s/2) constraints. For s≤n/4 the geometric support sum is O(poly(n)2^(−9n/4)); for larger s the constraint rank is Ω(n²), beating n!. The same large-support bound applies to automorphisms, while automorphisms have odd order, so the only possible smaller nontrivial support is a 3-cycle. If its triple equals a type-A triple then the exceptional contact excludes it; otherwise its exterior equality span combines with the configuration to rank ≥3. Thus a configuration accompanied by any nontrivial automorphism also has probability o(L_n).

By the first- and second-moment union estimate (or inclusion-exclusion truncated at two), the probability of exactly one A/B configuration and neither a loop witness nor nontrivial automorphism is L_n−o(L_n). Every such labeled board has trivial automorphism group and an actual parallel cross pair of distinct arc-orbits. Counting orbit classes gives a lower bound (2^m/n!)(L_n−o(L_n)) for the total directed outgoing excess.

## 3. The upper bound survives stabilizers

For each class T, group arc-orbits with the same distinct target class. A group of k arc-orbits contributes k−1 excess and has binom(k,2) unordered collision pairs. Every pair of distinct arc-orbits has a witness as in section 1. If a short-support witness exists, the pair must be the unique candidate supplied by a type-A or type-B configuration; the loop-only types cannot give cross targets. Distinct unordered collision pairs with short witnesses are therefore at most the number of configuration orbits under Aut(T).

Summing these configuration orbits over T is Burnside on labeled boards with one named A/B configuration. The identity term is exactly (2^m/n!)L_n. A nonidentity automorphism preserving a configuration fixes its four core vertices pointwise: for A it preserves the exceptional x and the directed triple, whose rotation is killed by the nonconstant contact; for B its odd order forbids permuting the two pairs or exchanging their endpoints. The remaining automorphism lies in the automorphism group of the outside tournament on n−4 vertices, which is uniformly random even after conditioning on the given configuration. Its expected nonidentity automorphism count is O(poly(n)·2^(−n/2)) by the signed unordered-pair orbit bound of the [normalized-gap proof](https://github.com/eliottcassidy2000/each-problem/commit/4f2ed19c0be2119b2da8663ec073132856f0ce39). Hence the total short-configuration orbit contribution is (2^m/n!)L_n(1+o(1)).

For collision pairs having no short witness, use distinct displacement-two outputs gT, not g themselves. All permutations yielding a fixed output gT form a right coset of Aut(T) and hence have the same size |Aut(T)|. A fixed output differs on two arcs {a,b}, and allows at most two candidates {g^(-1)(a),b} or {g^(-1)(b),a}. Precomposing g with an automorphism changes its candidate arc only within its orbit. If a short witness produces that output, the same candidates are already covered; otherwise every member of its coset has long support. Thus the number of collision pairs needing long support is bounded by 2A_long(T)/|Aut(T)|, where A_long counts long permutations at displacement two. Summation over unweighted isomorphism classes cancels the stabilizer:
`Σ_[T] 2A_long(T)/|Aut(T)| = (2/n!)Σ_(T labeled) A_long(T).`
The [signed displacement analysis](https://github.com/eliottcassidy2000/each-problem/commit/414fb1fd9d92f69c6b913d328b658ee21cf737de) bounds the labeled expectation on the right by O(poly(n)2^(−9n/4))=o(L_n). The directed outgoing excess is therefore at most (2^m/n!)(L_n+o(L_n)), matching the lower bound.

Finally, for distinct classes C,D the outgoing marked-arc-orbit count in each direction equals k_CD: cube-edge reversal bijects the two directed orbit sets and cannot exchange endpoints within different isomorphism classes. Thus the total directed outgoing excess is 2P_n. Dividing by two proves the theorem.

## Exact finite reference

The literal class-and-arc-orbit replay through n7 gives:
```json
[
  {
    "n": 3,
    "classes": 2,
    "simple": 1,
    "multi": 0,
    "directedMarkedLoops": 2
  },
  {
    "n": 4,
    "classes": 4,
    "simple": 5,
    "multi": 0,
    "directedMarkedLoops": 6
  },
  {
    "n": 5,
    "classes": 12,
    "simple": 30,
    "multi": 6,
    "directedMarkedLoops": 16
  },
  {
    "n": 6,
    "classes": 56,
    "simple": 290,
    "multi": 33,
    "directedMarkedLoops": 58
  },
  {
    "n": 7,
    "classes": 456,
    "simple": 4086,
    "multi": 208,
    "directedMarkedLoops": 324
  }
]
```
Algorithm: enumerate every orientation once by orbit fill under all permutations; retain its automorphism group and representatives of its arc orbits. Compute each reversal target class, omit self-targets and sum multiplicities minus one. The archived n5 count 6 agrees. The asymptotic constant is proved by the two local configurations plus the negligible longer permutation class, not by fitting this small bank.

Three archive bridges: [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [complement-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The peer's [exact cyclic rainbow defect](https://github.com/eliottcassidy2000/each-problem/commit/dbddf4856f4de3e98e0f834768dd430b7e9aa685) keeps physical repairs rather than counting only holonomy, analogous to removing duplicate witnesses here.

## Corollary: sharp three-scale expansion of the ordinary simple metagraph edge count

Let E_n denote the number of simple edges, T_n the number of directed one-arc-marked tournament classes, and SL_n the number of directed marked self-flip classes. The endpoint-toggle involution pairs the two orientations of every nonloop edge orbit; the physical loop term cancels from the directed count. Consequently E_n=(T_n−SL_n)/2−P_n exactly.

For m=binom(n,2), Burnside on T_n gives the identity contribution m·2^m/n!, and the next term comes from a single 3-cycle with binom(n−3,2) fixed pairs and probability 2^(−2n+4) of fixing the orientation. No other nonidentity permutation moving ≤4 vertices can stabilize a tournament. The long-support bound already proved makes all further contributions o(n⁴·2^(m−2n)/n!). Thus

`T_n = (2^m/n!)[m+2 binom(n,3)binom(n−3,2)·2^(−2n+4)+o(n⁴·2^(−2n))].`

By the [exact loop-shell estimate](https://github.com/eliottcassidy2000/each-problem/commit/1c3501e40044ff66cfd2c0d0bbb8ee78e3493ad9), SL_n=R_(n−1)+O(R_(n−3)). The rooted identity term is R_(n−1)=(2^m/n!)n(n−1)2^(−n+1)(1+O(poly(n)4^(−n))); all the remaining loop terms are o(n⁴·2^(m−2n)/n!). Combining these with the new true parallel-excess theorem yields the explicit expansion

`E_n = (2^m/n!)[m/2 − 2m·2^(−n) + (16binom(n,3)binom(n−3,2)−144binom(n,4))·2^(−2n) + o(n⁴·2^(−2n))].`

The first exponential correction is the twin-loop deficit. At the next exponential scale, the automorphism correction (degree five in n) precedes the parallel-cross deficit (degree four in n). This replaces the archived factorial extrapolation by an asymptotic with explicit physical coefficients. The simple-edge exact recurrence is still unknown.

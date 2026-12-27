# Transfer 928 — Rooted perspectives are exactly marked twin arcs, not unpointed extensions

Source [Opus S92t](https://github.com/eliottcassidy2000/math/commit/e0091bee562c27a2e78f32ececc4f2cab0bb5b52) counts P(n), vertex-rooted tournament classes, and T(n), unrooted classes. It observes P(2)=T(3), P(3)=T(4), P(4)=T(5), then speculates that adding a vertex gives a bijection and later score ties break it. We give the actual map, its precise multiplicity correction, a closed cycle-index inverse for the omitted classes, and an all-order inequality.

## 1. A canonical cloning bijection, with its mark retained

Call an arc a→b a twin arc if a,b have identical orientations to every third vertex. This is a homogeneous two-vertex module. Replace the root v of a rooted tournament by a→b, giving both vertices the old contacts of v to every other vertex. Mark this arc. Conversely contract a marked twin arc and mark the resulting vertex. These operations commute with isomorphisms and are inverse. Thus
```
P(n) = sum over (n+1)-vertex classes of number of Aut-orbits of twin arcs.
```
Forgetting the mark is surjective exactly onto tournaments having some twin arc, not onto all tournaments. Every tournament is obtainable by an *unrestricted* vertex extension, so the old claimed orphan count for unrestricted extension is wrong.

Let C(m) count unrooted tournaments with no twin arc and let E(m) be the summed excess of twin-arc orbit counts above one over classes having a twin arc. Then exactly
```
T(n+1) − P(n) = C(n+1) − E(n+1).
```
The first coincidences are cancellations between missing classes and multiple preimages, not a bijection of unmarked classes. At n=2, the two rooted transitive pairs both clone to the transitive triple, and the cyclic triple is omitted. At n=3 the three rooted transitive triples all clone to the transitive four-tournament; the two source/sink extensions of the cyclic triple are omitted. In neither case does the bare map become injective just because cardinalities agree. Also max score is not a unique root (the cyclic triple already has three tied vertices).

Exact direct orbit audit on the existing isomorphism representatives:
| m | T(m) | C(m), twin-free | twin-arc orbit sum P(m−1) | E(m) | T(m)−P(m−1) |
|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 1 | 2 | 1 | 0 |
| 4 | 4 | 2 | 4 | 2 | 0 |
| 5 | 12 | 5 | 12 | 5 | 0 |
| 6 | 56 | 26 | 48 | 18 | 8 |
| 7 | 456 | 255 | 296 | 95 | 160 |

## 2. Canonical maximum transitive twin blocks

A vertex has at most one outgoing twin arc and at most one incoming twin arc: two different outgoing twin neighbors would require their shared edge to have opposite directions. In a directed path of twin arcs v1→v2→…→vk, propagating the old contacts gives vi→vj for every i<j. This excludes directed cycles of twin arcs. Each component is therefore a directed path, whose vertex set is transitive and homogeneous (all outside contacts propagate along consecutive twin arcs). Singletons count as length-one paths. Contract all these blocks. The quotient is twin-free: if two quotient blocks A→B are twins, the last vertex in the transitive block A and first vertex in B are twins in the original, contradicting maximality. Conversely inflating each vertex of a twin-free tournament by a nonempty transitive block produces exactly these maximum blocks; if two vertices across distinct blocks were twins, the two quotient vertices would be twins. Hence there is a unique twin-free core with positive integer block sizes, up to automorphism of the core.

This is a different, more restrictive reduction than the earlier SCC/strong module decompositions. Within a block the order is rigid, and automorphisms act on blocks exactly by core automorphisms preserving sizes.

## 3. Exact cycle-index inverse for twin-free classes

For any family F of tournaments, let Z_F(p1,p2,…) be its cycle index: sum over classes of (1/|Aut|) times sum over automorphisms of the monomial recording cycle lengths. Let Z_T be the full tournament cycle index and Z_C the twin-free one. The canonical block decomposition proves
```
Z_T(p1,p2,…) = Z_C(p1/(1−p1),p2/(1−p2),…).
Z_C(p1,p2,…) = Z_T(p1/(1+p1),p2/(1+p2),…).
```
For clarity, a core automorphism cycle of length d must have the same positive block size r on all its vertices; the induced permutation on inflated vertices has r cycles of length d. The sum of its weight possibilities is precisely p_d+p_d²+… . This proves the substitution by grouping assignments and their stabilizers, without treating unlabeled objects as independently labeled weights. Formal inversion is legitimate in every finite total degree.

For an odd partition λ=(d1,…,ds), define o(λ)=Σ_i (d_i−1)/2+Σ_{i<j}gcd(d_i,d_j) and z_λ=∏d^a_d a_d!, with a_d the multiplicity of part d. Each pair orbit carries one independent orientation, since every vertex cycle is odd; even parts admit no fixed tournament. Thus the ordinary generating series of C is exactly
```
C(z)= sum_(λ odd) (2^o(λ)/z_λ) ∏_(d∈λ) [z^d/(1+z^d)].
```
The empty partition contributes 1. Exact coefficient evaluation produces:
```
n=0..16:
1,1,0,1,2,5,26,255,4602,147095,8228360,
814376271,144675514036,46750576790829,
27782162886369788,30627747826224835041,63068062296297157506286.
```
The small coefficients coincide with the direct twin-arc audit above, and no numerical enumeration of large tournaments is needed. For labeled twin-free counts use the identity cycle-index sector alone: if L_n=2^binom(n,2), then for n≥1
```
L_core(n)= n! sum_(m=1..n) (−1)^(n−m) binom(n−1,m−1) L_m/m!.
```
The two formulas distinguish labeled and unlabeled contraction; using the second formula on unweighted class counts is not valid.

A useful combinatorial restatement of the inverse: a tournament with k selected twin arcs contracts to a tournament of order n−k with a multiset of k marked vertices (size of each block minus one). Each selected chain contracts independently, and conversely inflate each vertex to its marked transitive chain. The signed alternating sum over k of the numbers of such classes is C(n). Indeed any Automorphism of a tournament has odd order, so its induced cycles on twin-arc subsets are odd; the signed sum of invariant subsets is ∏(1−1) if any arc exists, and 1 if none exists. Thus even the sign cancellation itself keeps the correct isomorphism fibers.

## 4. Divergence persists at every order, and rare symmetries decrease in proportion

Direct odd-part Burnside evaluation gives strict T(n+1)>P(n) for n=5,…,14 (the table of T,C,P includes all these coefficients). For all n≥15 let B_n=2^binom(n,2)/n!. A permutation moving s≥3 vertices with only odd cycles loses at least s(2n−s−1)/3 independent pair-orbit decisions relative to the identity: every pair not entirely fixed lies in a length≥3 orbit. At most n^s permutations have support s. Hence
```
T(n)/B_n ≤ 1+sum_(s=3..n) n^s 2^(−s(2n−s−1)/3)
          ≤ 1+r^3/(1−r),    r=n·2^(−(n−1)/3).
```
For n≥15 r<.60 and decreases, giving T(n)<2B_n. Therefore P(n)≤nT(n)<2nB_n and T(n+1)≥B_(n+1)=2^n B_n/(n+1)>2nB_n. Thus exactly the small n=1,2,3,4 equalities occur (including n=1); all n≥5 strictly diverge. The same estimate as n→∞ implies T(n)~B_n and P(n)~nB_n, so T(n+1)/P(n)~2^n/[n(n+1)]. The source's assertion that symmetries grow in *proportion* is backwards.

In fact a random labeled pair is twin with probability 2^(−(n−2)). For two disjoint candidate pairs the joint probability is 2^(−2n+5) (three equality constraints on the cross 2×2 block); for overlapping pairs it is 2^(−2n+4) (the middle vertex must sit between the other two). Thus the union probability is asymptotic to binom(n,2)2^(−(n−2)). Nonidentity Burnside correction for moving s=3 is O(n³2^(−2n)); s=4 is impossible, and for s≥5 the coarse bound r^5/(1−r)=o(n²2^(−n)). This error is negligible relative to the twin probability. Applying Burnside to the invariant twin-containing subclass transfers the same asymptotic to unweighted classes. In particular **C(n)/T(n)→1**, with deficit ~binom(n,2)2^(−(n−2)). More intricate small cores become possible as n grows, but a uniformly chosen large class almost always has no twin pair.

Archive lenses: [the original perspective periodicity tower](https://github.com/eliottcassidy2000/math/commit/38239e22efdff2236c21cb8fabf3fbce701ae55a) now receives a literal clone-pair interpretation; [marked insertion](https://github.com/eliottcassidy2000/math/commit/1e448c9e99271956c20b6ac13723919d9aac9056) distinguishes the insertion mark from the unmarked result; [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) motivates quotienting only genuine fibers. Gauss's [normalized Burnside bits](https://github.com/eliottcassidy2000/each-problem/commit/44a1bb4ccafbf6756dcf5cd4bd27ca72c17b5362) preserve each odd-part term; the inverse above preserves those same terms while removing the transitive twin inflation. In contrast to the source's numerical coincidence, this gives a genuine all-order combinatorial correspondence. Next test: determine whether the normalized binary bits of C(n) retain a simple prime detector or introduce different repeated-part sectors.

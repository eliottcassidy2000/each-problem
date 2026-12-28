# Transfer 852 — the arborescence wall is larger, and a rooted pairing repairs it

Source [Klein S355 / THM-1580](https://github.com/eliottcassidy2000/math/commit/500763a2735e0cb4bc4cf926793bffed7e30b224). The archived counts "5 groups unsplit by sum of rooted trees; 69 unsplit by H; 2 unsplit by both" measure entirely monochromatic spectral groups, not all remaining pairs. In a group of size three the invariant can split one site from two, leaving one collision even though the group was counted as split. This transfer uses literal pair collisions, proves a universal padding obstruction, and reads the missing root register.

## 1. Exact pair census

Let A be 0/1 adjacency, L=D_in−A the column-sum-zero Laplacian, S=sum_r a_r the sum of rooted out-arborescence counts (principal cofactors of L), H the Hamilton-path count. Use Lminus=L(T^op). Let the joint rooted deck D(T) be the sorted multiset
```
(a_r(T), a_r(T^op), outdegree_T(r)).
```
Exact residual **unordered pairs of distinct isomorphism classes** (not groups):
| n | classes | spec A | spec A,S | spec A,H | spec A,S,H | spec A,S,H,both full L spectra | spec A,out-root multiset | spec A,D |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|5|12|4|0|4|0|0|0|0|
|6|56|42|8|28|4|4|0|0|
|7|456|718|53|304|27|27|8|0|

Thus there are 27 pairs, not two pairs total, at n7; the two archive groups are merely the completely monochromatic entire adjacency groups. All 27 residual pairs match BOTH full Laplacian spectra and degree multisets, so no additional scalar Laplacian characteristic coefficient can separate them. The out-root multiset separates 23 of the 27; the joint rooted deck plus adjacency spectrum separates every pair, even without computing H. Indeed the joint rooted deck ALONE is injective on n5/6 and has only one remaining pair at n7; adjacency spectrum separates that pair. The cheap named mark has more discrimination than the hard scalar here.

The two named archive witnesses (S,H)=(1680,47),(2380,143) are distinguished already by respective out-root multisets:
```
[48,72,120,240,240,240,720] vs [60,96,100,144,200,480,600],
[140,220,236,340,348,532,564] vs [172,196,236,340,348,476,612].
```
The sorted Hamilton-start count vectors distinguish 23 of 27; even the sorted two-endpoint Hamilton count matrix distinguishes only 8/27.

Replay: use the source BFS under literal single-arc flips, canonicalizing by stable out-neighbor color refinement and exhaustive permutations within colors. The flip graph on labeled tournaments is connected, so BFS on the quotient is exhaustive; the isomorphism-class counts agree with the archive. For each representative compute integer characteristic polynomials via Faddeev–LeVerrier, cofactor determinants, and direct permutation Hamilton counts. Group by tuples of observations, and count sum binom(group size,2), not count groups with all equal observations. 524 isomorphism classes, 718 n7 adjacency-cospectral pairs. Root deck computed through all 524 classes, using exact principal minors of both orientations.

## 2. No amount of ordinary padding adds information beyond full L

For a tournament ordinal sum T→U, L_in is block upper triangular with diagonal blocks L_T and L_U+nI, n=|T|. A tournament has a unique source SCC reaching all vertices, hence L has precisely one zero eigenvalue (rooted spanning out-tree exists; all principal cofactors have positive sum). By matrix-tree theorem any sum of principal cofactors is the product of nonzero eigenvalues. Consequently
```
S(T→U)=S(T) det(nI+L_U).
S(C_r→T)=(r−1)! det(rI+L_T), r>=1,
```
where C_r is the transitive tournament of size r (notation local to this note). Hamilton paths concatenate uniquely across an ordinal cut, so H is multiplicative. Adjacency spectra concatenate; score multiset fixes the first trace of L.

For two n-vertex adjacency-cospectral boards with equal S, their polynomials det(tI+L) match the leading coefficient, coefficient of t^(n−1), coefficient of t^(n−2), t coefficient, and constant. The second leading nontrivial coefficient is fixed because tr L²=sum indegrees² (no reciprocal arcs), and adjacency spectrum fixes c3=tr A³/3, hence sum binom(indegree,2)=binom(n,3)−c3. Therefore their difference is t² times a polynomial of degree at most n−5. Any n−4 distinct positive source padding sizes determine whether the whole Laplacian polynomial agrees (n>=5). This is an exact finite probe bound, not a statement that all such probes are independent on actual tournament pairs. The 27 n7 residual pairs survive every source or sink padding, indeed every fixed ordinal-sum context of arbitrary tournament blocks, because both spectra and H already agree.

## 3. Strong counterexample family at every multiple of seven

Take the first archive collision T with bitmask out-neighbor rows (least bit is vertex 0)
```
T=(96,1,3,7,15,30,62),
U=(64,65,3,7,15,31,60).
```
The census verifies both strong and nonisomorphic, U is isomorphic to T^op, and the common characteristic polynomial of L is
lambda^7−21lambda^6+183lambda^5−847lambda^4+2192lambda³−2996lambda²+1680lambda.
The outdegree multiset is (1,2,2,3,4,4,5), symmetric under d→6−d. The unique degree-one vertex has root count 48 in T and 96 in U, while S=1680 in both.

Replace every vertex by the same transitive t-site fiber F, preserving all cross arcs. The converse construction is the converse up to within-fiber order reversal and coarse relabeling, so adjacency spectra and H still agree, and both boards remain strong. For L_in, the direct sum of zero-sum spaces inside all fibers is invariant, because all cross blocks are scalar multiples of J_t and the internal L_F has column sums zero. On that invariant subspace the restriction is L_F|_0 + t d_in(v) I on each fiber. The quotient map is the vector of fiber sums; the induced operator is t L_T. Therefore
```
chi_L(T[F]) = det(lambda I_n−tL_T) *
             prod_v det((lambda−t d_in(v))I_(t−1)−L_F|_0).
```
The two base spectra and indegree multisets agree, so this full L spectrum agrees at every t; the converse L spectra agree as well. Exact spectral checks for t=1,2,3 included.

To prove all pairs remain nonisomorphic without relying on unproved uniqueness of modules, normalize the positive root cofactor vector by its sum. This is the unique probability vector in ker L. Fiber sums satisfy tL_T s=0 and total mass one, hence exactly the base normalized cofactor vector. A fine vertex in fiber v has outdegree t d_out(v)+d_F, with 0<=d_F<t. Thus the total normalized root mass in the degree band [t,2t) is an intrinsic marked invariant; it is 48/1680 versus 96/1680 no matter how large t is. This gives infinite strong collisions for both directed Laplacian spectra, adjacency spectrum, H, and score multiset; the root-degree mass separates them.

## Three archive connections and peer result

- [Arborescence Walsh contracted-forest imbalance](https://github.com/eliottcassidy2000/abstract-structures/commit/43d82cb0e08489e686039fa08c4d10127e4cc1b8): odd claw transfer detects directions absent in Hamilton counts. Here the rooted mark is an even cheaper separating direction.
- [42/40 rooted Boolean covering tree](https://github.com/eliottcassidy2000/numerology/commit/0570b6a68d89cf5056bc61865bcf9059edee2fbd): conditional branch factors differ even when pooled counts hide the root. The cofactor mass band supplies a physical root read.
- [Balanced root splitting to two floor clocks](https://github.com/eliottcassidy2000/translations/commit/2533001352bd70852d2ebe7bbda8cd7a16d31a8e): a scaled deletion-root coordinate is not its unmarked aggregate. Here the exact matrix quotient is the vector of fiber sums.
- Peer [sharp strong odd-packing collision threshold with full-width audit](https://github.com/eliottcassidy2000/each-problem/commit/8baf97fe1ff6517271ffb49a90535e787e929c83) also distinguishes the scalar key from actual collisions, and checked a high-bit canonicalization hazard. Our enumeration uses unbounded Python integers, no fixed-width sentinel.

Scope: exact finite classification and infinite strong collision family for named invariants, not a universal reconstruction theorem or Chan–Pak proof.

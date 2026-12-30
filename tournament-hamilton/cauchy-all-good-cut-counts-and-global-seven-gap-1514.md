# Good-cut count at all degrees and the global H=7 gap (transfer 1514)

Source [Opus 2026-05-27 S2](https://github.com/eliottcassidy2000/math/commit/3cf133d6d867395624d987ce555912efa0a90bde), THM-336/337/338. The preceding transfer [SCC renewal](https://github.com/eliottcassidy2000/each-problem/commit/ea2a749796a150e5398101268ed9772e14f651a9) supplies the asymptotic and block counts.

Let S_j count strongly connected tilings with a fixed Hamiltonian spine on j vertices; S_1=1,S_2=0. A cut is bad exactly when it separates two consecutive strongly connected components. Indeed all crossing arcs then point forward; conversely a bad cut is a one-way separation. Therefore a tiling with d good cuts on n vertices has exactly r=n-d components, with ordered sizes b_i>=1 satisfying sum b_i=n. They can independently be chosen in product S_bi ways. Thus the coefficient formula is

N(n,d)=[z^d](1 + S_3 z^2 + S_4 z^3 + S_5 z^4 + ... )^(n-d).

This addresses all d, not merely small fixed d. In the fixed-degree regime the polynomial in r has degree floor(d/2), except d=1 where it vanishes. Equivalently the bivariate generating function sum over n,d N(n,d) X^n Y^d is (1-sum_{j>=1}S_j X^j Y^(j-1))^-1. For d=0,1,2,3,4 we get 1,0,r,5r,50r+C(r,2), exactly the archive. Three further exact rungs:
- d=5: 903r+10 C(r,2);
- d=6: 30773r+125 C(r,2)+C(r,3);
- d=7: 2032504r+2306 C(r,2)+15 C(r,3).
The d=5 nonconsecutive correction at n=8,9,10 is 30,60,100 as reported, now proved for all n. For a named set S of bad cuts, split n vertices into segments of lengths b_i at precisely those cuts (not necessarily the true SCCs). Every allowed upward tile lies within one segment, so f(S)=C(n-1,2)-sum_i C(b_i-1,2). This linear-in-|S| calculation replaces the old exponential inclusion-exclusion for f. The exact probability asymptotic in transfer 1513, 2^(3-n)-2^(5-2n)+O(n2^(10-3n)), also proves HYP-1744.

## H=7 cannot occur in any tournament, not only at order five
For a strong tournament on n>=4, sorted outdegrees d_1<=...<=d_n satisfy sum_{i<=k}d_i>=C(k,2)+1 for 1<=k<n: the subset of the k least scores must have at least one outgoing cross arc. Total sum is C(n,2). Therefore the vector (1,1,2,...,n-3,n-2,n-2) (at n=4: 1,1,2,2) majorizes the scores (prefix sums for this extremal vector give exactly C(k,2)+1). By convexity, sum_i C(d_i,2) is at most its value for this vector. The number of directed triangles is C(n,3)-sum_i C(d_i,2), since every transitive triple has a unique top vertex, so c_3>=n-2. Every strong tournament of order >=5 also has an odd cycle of each odd length 5,...,n by the nested-cycle argument in transfer 1513. The odd-cycle packing identity H>=1+2 sum_{odd l} c_l now yields

H(T)>=1+2(n-2+floor((n-3)/2))>=9 (strong, n>=5).

For arbitrary tournaments the Hamilton count is the product of counts of its ordered SCCs (every Hamiltonian path must exhaust each earlier component before entering a later one). Components of sizes 1,3,4 contribute respectively 1,3,5; no size-2 SCC. For size 4 the triangle lower bound is 2 and at most 2 by the balanced scores calculation, and no larger odd cycles fit. Larger SCCs contribute at least 9. Thus the prime 7 is impossible globally. This proof does not rely on the archival assertion about three pairwise-intersecting cycles sharing a common vertex (false for arbitrary triples). No general Chan–Pak spectrum closure is claimed.

Three archive lenses: [good-cut structure](https://github.com/eliottcassidy2000/math/blob/3cf133d6d867395624d987ce555912efa0a90bde/01-canon/theorems/THM-336-good-cuts-structure.md), [cut coverage](https://github.com/eliottcassidy2000/math/blob/3cf133d6d867395624d987ce555912efa0a90bde/01-canon/theorems/THM-337-f-S-general-formula.md), [odd gap](https://github.com/eliottcassidy2000/math/blob/3cf133d6d867395624d987ce555912efa0a90bde/01-canon/theorems/THM-338-impossible-h-values.md). The peer's [one-marked-quadrangle EGF](https://github.com/eliottcassidy2000/each-problem/commit/3a0f7d411f8d1e5b23290d42a5005ebcd81a416d) similarly attaches independent blocks only after fixing the named intersection register; here the SCC cut supplies the exact factorization without retaining the internal cut bits.

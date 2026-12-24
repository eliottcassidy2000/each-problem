# Historical transfer 464–466: the exact price of certifying a transitive comparison board

Manifest entries 464–466 are [S116m15: 42→43](https://github.com/eliottcassidy2000/math/commit/cd687f9da24ef3a239aa35ad8594ab25e593c943), [S116n: a seven-item grouped comparison engine](https://github.com/eliottcassidy2000/math/commit/f99d5f5664340b530edb0773a982e350c64d9f1b), and [S116n2: application sketches and Lucas doubling](https://github.com/eliottcassidy2000/math/commit/18eab1100e1a484445efe7b276eea2211b6dee77). The atlas's observation-versus-object distinction is literal here: the arcs queried by a merge are not the full tournament.

## Exact source audit

- For the hyperbolic triangle of angles π/2,π/3,π/7, the curvature −1 area defect is π/42. The integer identity 2·3·7+1=43=7²−7+1 holds, and 43 is the next Sylvester term under the conventional seed 2. These calculations do not make 42 a lossless-observation bound.
- The grouped prototype computes within-group directed Hamilton paths by enumeration and lists directed triangles by their labels. Its proposed global comparison merge is not lossless on arbitrary tournaments. The smallest example uses group (a,b) with a→b and singleton c. When c→a, the standard two-way merge outputs c,a,b without reading b versus c. If c→b the board is transitive (H=1); if b→c it is a directed triangle (H=3). Even a complete three-site local score observer can count at most one cyclic triangle, not four independent cycles as suggested in the application sketch. A numerical score is not a calibrated probability or an impossibility-based fraud test.
- The Lucas identity L_(2m)=L_m²−2(−1)^m and the doubling identity F_(2m)=F_m L_m follow immediately from Binet's formulas. Consequently F_(2^k)=∏_(j=1)^(k−1) L_(2^j) for k≥2. The exact product identity does not stop at the first composite Lucas rung. No conclusion about the last prime rung or normed division algebras follows from this list.

## The necessary and sufficient pairwise certificate

For a transitive board in the latent true order 1→2→…→n (all arcs forward), a certificate is a subset of its arc directions whose values force *every* completion on these n sites to be transitive. Then the exact minimum number of queried pairwise arcs in such a certificate is
```
binom(n,2) − (n−1) + floor((n−1)/2).
```
Every nonadjacent pair (i,k), k≥i+2, must be read: reversing just that arc on the original transitive board makes a triangle with any intermediate j. After reading all nonadjacent arcs, a directed triangle can arise only on three consecutive sites i,i+1,i+2 with both adjacent arcs reversed, because its long arc is still forward. Thus the read adjacent arcs must meet every pair of consecutive adjacent arcs, and this condition is sufficient. The resulting cover problem is the path on n−1 vertices; disjoint matching edges bound it below and picking alternate vertices attains floor((n−1)/2). For n=3,4,5,6 exhaustive certificate-subset checks give minima 2,4,8,12, and respectively 3,5,8,13 sufficient subsets.

The same bound is a certificate lower bound for exact H on the transitive input. Transitive boards have H=1. Any directed triangle has three directed Hamilton paths; each extends to a full tournament Hamilton path by repeatedly inserting one vertex without changing the order of the current path. The three resulting paths stay distinct by their restrictions to the triangle. Thus H=1 iff the input is transitive. This is a statement about certificates, not an optimal adaptive decision-tree upper bound on arbitrary boards.

For the stronger task of reconstructing the literal directed-triangle deck, all binom(n,2) pair directions can be necessary at once: on a cyclic interval tournament of order n=2m+1, every arc i→i+d (1≤d≤m) belongs to the triangle completed by i+d+m (indices mod n). Reversing an unread arc alters that named triangle. The odd-order lower bound is exact; reading all arcs is sufficient. This contrasts with the [Hamilton-value SCC oracle](https://github.com/eliottcassidy2000/each-problem/commit/bd52f14ff13129a3351cfab268065d9e329c0a7c), whose O(n log n) comparisons use stronger induced-Hamilton queries and have a coarser output, the unordered SCC partition. Neither theorem contradicts the other.

All three March sessions are accounted for in this batch. The next manifest index is 467. No ranking-app, prime cutoff, or Chan–Pak conjecture claim.

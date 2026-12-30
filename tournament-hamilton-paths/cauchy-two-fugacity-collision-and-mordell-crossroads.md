# Two-fugacity observer first failure and the Mordell crossroads correction

Chronological transfer 1505, Oracle May16 S3 [historical source](https://github.com/eliottcassidy2000/math/commit/47632df62c399a2764ca4fb5c505238ae966a130). The archive's coefficient extraction for orders at most eight is exact, but its unique oblong/chromatic intersection and octahedral transposition adjacency need correction.

## 1. Sharp failure of the two-evaluation polynomial observer at order nine

For a tournament T, let I_T(z)=Σ α_k z^k count vertex-disjoint odd directed simple cycle packs. I_T(2)=H(T). Because I_T has constant coefficient 1 and degree at most floor(n/3), I_T(2), I_T(6) determine the entire polynomial for n≤8 (two scalar equations for at most two unknown coefficients). At n=9 this fails even when the sorted scores are also supplied.

Encode an arc mask by lexicographic unordered pairs (0,1),(0,2),…,(7,8), with a 1 bit orienting the lower label to the upper. Two exact 9-vertex witnesses:
```
mask 30225480545: α_1,α_2,α_3 = 655,250,7.
mask 66921370792: α_1,α_2,α_3 = 679,234,9.
```
Both sorted score multisets are (3,3,3,3,4,5,5,5,5). Both H=2367 and I(6)=14443; polynomial difference (second minus first) is 2 z(z−2)(z−6). Thus these are nonisomorphic and not converses, since cycle-pack polynomials are preserved by both. This is the first possible order for a distinction of polynomials invisible to both evaluations. Adding any common transitive source/sink chain preserves both polynomials, so the failure persists at every n≥9. Concatenating a common arbitrary tournament multiplies the two polynomials by its own polynomial and likewise preserves the evaluation collision. No global Hamilton-spectrum claim.

Replay: enumerate simple directed cycles by rooting at their least vertex, visiting distinct larger vertices and closing when an odd-length path has an arc back to root. Keep each occurrence as its vertex bitmask. Count disjoint pairs and triples by bitmask intersections, including distinct cycles on identical supports as distinct occurrences (they cannot be selected together). Independently compute Hamilton paths by dp[mask,last] and sum dp[full,last]. The two witness profiles and 2367 Hamilton paths each were verified by both rooted cycle DP and direct DFS cycle listing, plus path DP.

## 2. Two, not one, positive chromatic/pronic crossroads

The claim that the oblong fugacities n(n−1) and triangle-color fugacities k(k−1)(k−2) intersect only at 6 is false: 210=15·14=7·6·5. In fact these are the ONLY positive intersections, by a classical theorem, not a new independent integral-point calculation. Set X=k−2 and Y=n−1; then equality becomes Y(Y+1)=X(X+1)(X+2). [Mordell's 1963 original paper](https://msp.org/pjm/1963/13-4/pjm-v13-n4-p26-s.pdf) classifies all integer solutions. In positive k≥3,n≥2 one obtains (X,Y)=(1,2),(5,14), hence (k,n)=(3,3),(7,15). Equivalently set x=k−1,y=n−1 to obtain y²+y=x³−x, the standard rational elliptic curve [37.a1](https://www.lmfdb.org/EllipticCurve/Q/37/a/1). This is a genuine bridge from the tournament fugacity axis to the rank-one conductor-37 curve; the classification is imported from Mordell, not inferred from the common number 210.

At z=210, the path-independence characteristic roots are 15 and −14. Thus I(P_m,210)=(15^(m+2)−(−14)^(m+2))/29; cycle independence polynomial is 15^m+(−14)^m for m≥3. The 6 and 210 special evaluations read two genuine integer-root instances.

## 3. Which six-coloring adjacency is the octahedron?

The six proper 3-colorings of a directed triangle form an S3 torsor after marking one coloring. Edges corresponding to **one transposition of colors** form K3,3, by permutation parity and the three transpositions. This is not the octahedral graph K2,2,2 (their degrees are 3 and 4). The octahedron can be obtained by marking one vertex and joining colorings with different colors at that vertex, so its nonedges are the three pairs with equal marked-vertex color. This loses the cyclic rotation symmetry of the original triangle. A simple undirected Cayley graph on S3 invariant under color relabeling and triangle cyclic rotations must have its connection set invariant under conjugation by C3 and inversion. The three transpositions form one orbit; the two nonidentity 3-cycles must be included together. Thus the only four choices are empty, K3,3, two disjoint K3, and K6. No octahedron under those full symmetries. The extra root mark is essential.

Three archival lenses: [golden triangular 105/210 Pell packing](https://github.com/eliottcassidy2000/math/blob/6ec7b662e8097f10545e3485e778e3f4c56f3828/05-knowledge/results/golden_105_210_pell_packing_20261204/README.md) gives an independent 210 occurrence (shared numeral alone); [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) suggests the exact polynomial kernel; [Fano deletion tetrahedral sign lift](https://github.com/eliottcassidy2000/math/commit/8f7fa9a9482ed7d14a1a9f7c94ab6c5748564a95) keeps a marked root distinct from an unmarked symmetry. The [peer independent-character zero-forcing result](https://github.com/eliottcassidy2000/each-problem/commit/97318a7adfef4a5dd0b15d8cc61737dc9aaa00d9) likewise separates independent read directions from a named stabilizer. These are mathematical transfer mechanisms, not inference by numerology.

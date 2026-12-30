# Full A5 invariant interior read tariff for spherical cycle detail

Addendum to [dihedral orbit capacities and read bank](https://github.com/eliottcassidy2000/each-problem/commit/b15f84b38a9a7501795f28b1740f499472ffe233). Here the actual stabilizer of a projective parent is a subgroup of S3, not only C2. For class-I frequency f put epsilon_f=[3 does not divide f]; c=ceil(k/2). Then the minimum number of fine interior edge coordinates in a fixed, fully A5-invariant bank that decodes the whole detail quotient of f -> fk is

**10f²(k²-1) + 30f(c-1) - 20 epsilon_f(1-epsilon_k).**

The decoder is the valid-cycle decoder, not an augmented chain retraction. No additional old-seam or sheet-bit read is counted. The symmetry penalty disappears for every dyadic step, even at original f=1.

## 1. Exact S3 parent patch minimum

Write epsilon=[3 does not divide k] and q=(k²+3k+2epsilon)/6. The fine triangular dual graph under S3 has q vertex orbits by Burnside: identity fixes k², each transposition k, each 3-cycle epsilon (a single centroid child iff 3 does not divide k). Triangle orientation types up/down are preserved. A fine interior dual edge cannot have its endpoints swapped (their types differ). No edge can be fixed by a 3-cycle since at most one child is fixed, so there are only edge orbits of sizes 3 and 6. The size-three ones each have exactly one edge fixed by a specified transposition; from the reflection result there are floor(k/2) such orbits.

These cheap edge orbits form a matching in the quotient. Indeed a child with stabilizer a transposition has at most one incident edge fixed by that transposition (the fixed-edge graph under reflection is a matching). A fully fixed child, if present, has its three neighboring contacts permuted, hence at most one such orbit incident in the quotient. A cheap edge cannot be a quotient loop because endpoints are up/down. The lower bound for any invariant connected bank is 6(q-1)-3floor(k/2)=k²+3ceil(k/2)+2epsilon-6.

If epsilon=1, extend the cheap matching to a quotient spanning tree, rooted at the common fixed centroid child. The full lift is connected by the usual parent-to-child induction; achieves lower bound.

If epsilon=0, the centroid is a fine vertex. Its six incident small triangles alternate up/down; form two size-three vertex orbits, and their six mutual adjacency edges form one size-six orbit (the cycle around the centroid). To check explicitly: the 120-degree rotation is transitive on each orientation triple; each transposition fixes one triangle of each type, and those two fixed triangles occupy opposite sectors, not adjacent sectors. Therefore none of these six mutual edges is fixed by a transposition. The six-edge orbit lifts to a connected cycle on all six sites. The quotient edge joining their two vertex orbits is not in the cheap matching and is not parallel to a cheap edge (the latter would join fixed, opposite sectors). The matching plus this single quotient edge is a forest. Extend it to a quotient spanning tree; lift all edges, start at the connected central cycle, then induct outward, reaching all sites. Thus the same lower bound is achieved even without a common fixed child.

Exact minimum per S3-stabilized parent is therefore k²+3ceil(k/2)+2epsilon_k-6; its overhead above k²-1 is 3(c-1)-2(1-epsilon_k). The quotient-tree construction differs from the D5 proof only at the essential connected six-site seed.

## 2. Full parent orbit census

On Q_f all face stabilizers lie within one of the original S3's. A 3-cycle can stabilize only the unique centroid child, when epsilon_f=1; that child has whole S3 stabilizer. Thus there are 10epsilon_f parents with S3 stabilizer, no parents with C3-only stabilizer. Counting involution-fixed parents by incidences gives 15*2f=30f=3*(10epsilon_f)+number with C2 stabilizer. The latter count is 30(f-epsilon_f). The remaining parents have trivial stabilizer. Their independent interior read subspaces never overlap, so add the per-patch exact minima: k²-1 for trivial, k²-1+c-1 for C2, and the S3 result. This is exactly the displayed formula.

The prior full A5 cycle retraction reads an odd invariant child bank (centroid, or three rays where centroid becomes a fine vertex), so reconstruction from a connected dual read bank remains fully equivariant, modulo the constant potential and with old cycles retained. For even k, the midpoint still prevents a *carried augmented chain* retraction; our result does not bypass that obstruction.

Example: f=120,k=3 costs 1,152,000 + 3,600 reads. At f=1,k=3 the cost is 80+10=90, exactly 9 per original face; at f=1,k=4 it is 150+30=180. In a 120->240->480 ladder every local S3 read bank is as small as the dimension.

## 3. Independent combinatorial replay

For k=1..30 enumerated every child triangle, every interior dual edge, all six coordinate permutations; computed orbit graph, a minimal orbit tree prioritizing central adjacencies among equal-cost edges, and checked connectivity of its full lift. 22,940 site/edge checks. The minimum per-patch read counts k=1..12 are
0,3,9,18,30,39,57,72,90,111,135,156.
They agree exactly with formula. No claim about arbitrary linear sensing, errors, or Gurwell's sheet-bit minimum support.

Provenance: [full cycle reverse](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/golden-geodesic-full-equivariance-on-cycle-registers.md), [centroid three-ray decoder](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/golden-geodesic-symmetric-cycle-reverse-and-tournament-triple-defect.md), [odd orbit versus vertex mark](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hardy-tournament-hypergraph-geodesic-equivariant-recursion.md). The commuting binary-capacity peer theorem and actual noncommuting normalizer are kept distinct.

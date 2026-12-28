# Transfer 1195 — cube-product neutral rank cost and the false G5 sphere

Source [Opus March 22 S201, polygon-simplex-tournament trinity](https://github.com/eliottcassidy2000/math/commit/2d1bd1a9960cbae654610ba6c523cf7e76f4ba52). The tournament's labeled edge space is a Boolean cube, but quotienting does not preserve its metric or topology. The claim that the twelve-class order-five graph is planar merely because its V,E match the icosahedron is false. We give a literal subgraph certificate and a separate all-order product theorem for the neutral-mark exponent.

## Cartesian cube layers always admit a separable optimal height

For a connected bipartite graph G let S(G)=max_H sum_v |H(v)-med H| over unit-edge integer heights H. The [rank-repair law](https://github.com/eliottcassidy2000/each-problem/commit/9d0a3e9826021d4ff9d7540cc26336cd9b30c707) gives K(G)=floor(|V|²/4)-S(G). Here we prove that for every d>=0 a maximizing height on G □ Q_d can be taken of the form

    H(v,x)=H_0(v)+|x|,

where Q_d is the d-cube, x is its binary label, and H_0 is an admissible height on G. More generally this holds for a convex translation-invariant function of the height multiset, not just median spread.

Proof by iterating one layer. If the two heights above v are u_v,w_v with |u_v-w_v|=1, their multiset is {c_v-1/2,c_v+1/2} for their center c_v. The center satisfies |c_v-c_z|<=1 on each base edge by the triangle inequality. For a convex translation-invariant objective of the full height multiset, the induced objective of the center vector is convex, being the same objective applied to the fixed affine list of shifted centers. Anchor one center at zero. The finite Lipschitz polytope is compact, so a convex objective attains a maximum at a vertex. At a vertex the tight edges |c_v-c_z|=1 connect the entire base (otherwise translate a nonanchored tight component infinitesimally in both directions). Along the tight paths the values are integers with bipartite parity, so EVERY base edge has odd difference of magnitude <=1, necessarily one. Thus this optimal center is itself a valid height, and the multiset can be realized by taking the two full layers to be c and c+1 after a global translation. This proves the one-step assertion; after splitting, the induced objective on the smaller base retains convexity and translation invariance, and existing fixed shifts can be kept as literal entries. Iterate d times. For median spread convexity follows from the balanced sign maximum (equal plus/minus teams, one zero in odd size).

In particular Q_d itself has maximum spread at the Hamming-weight height:
    S(Q_d)=sum_k binom(d,k)|k-d/2|
          = d binom(d-1,floor((d-1)/2)),
    K(Q_d)=4^(d-1)-d binom(d-1,floor((d-1)/2))   (d>=1).
The identity follows by symmetry and telescoping (d-2k)binom(d,k)=d[binom(d-1,k)-binom(d-1,k-1)]. Thus d=1,2,3,4 gives K=0,2,10,52, not a universal pair-cycle exponent.

## Exact even-prism exponent

The cube-layer reduction means it suffices to maximize the median spread of the combined multiset A and A+1, where A is a unit-height cycle C_(2m). The ordinary cycle tent estimate is S(A)<=ceil(m²/2) (each positive/negative excursion about a median is bounded by its unit-slope tent; the total on either side of length p is <=F(p)=floor((p+1)^2/4)). This latter bound follows by merging run lengths since F is superadditive.

Write the two middle values of A as a_m,a_(m+1). If they differ by one, the median intervals of A and A+1 meet, hence combined spread is twice the original and <=2ceil(m²/2). If they agree at t, choose t+1/2 as reference for the combined list. Its total deviation equals 2 S(A)+z, where z is the number at t. Let p,q be counts strictly above and below; both <=m-1 and z=2m-p-q. Then the combined spread is at most
    2F(p)+2F(q)+2m-p-q <=4 floor(m²/4)+2
since 2F(p)-p is nondecreasing. The two layer-offset distance tents attain the larger of these bounds: for even m their central level has multiplicity two, for odd m their median interval has length one. Therefore for every m>=2,

    S(C_2m □ K2) = 2 floor(m²/2)+2,
    K(C_2m □ K2) = 3m²-2 (m even), 3m²-1 (m odd).

This independently matches the peer boundary-spacing law, and the product proof supplies a new extension to arbitrary bipartite bases and repeated cube layers. The finite check enumerates every balanced sign word on the upper rim and every independent ±1 rung shift; reject when the lower rim is not a unit-height cycle. Counts of accepted profiles for m=2,3,4,5,6: 38,282,2214,17906,147578; maxima S=6,10,18,26,38. Anchor upper vertex zero. This tests the full two-layer space, not just separated heights.

## G5 nonplanarity: nine explicit arc flips

Use lexicographic pair bit order 01,02,03,04,12,13,14,23,24,34, bit 0 for smaller-to-larger orientation. Canonicalize by the minimum mask among the 120 relabelings. The complete list of twelve ordinary isomorphism classes is
    [0,2,4,5,8,9,10,11,12,40,41,76].
Their simple flip degrees (forget loops) are
    [6,3,7,4,6,7,7,3,6,3,6,2],
summing to 60, so E=30. But masks {8,12,41} and {4,9,10} form a K3,3 subgraph. Each cell gives the flipped arc and the permutation of old labels to new (01234 means identity):

| left / right | 4 | 9 | 10 |
|---|---|---|---|
| 8 | 34;01243 | 01;01234 | 02;01234 |
| 12 | 04;01234 | 01;41023 | 23;01324 |
| 41 | 04;10234 | 13;01234 | 02;41203 |

All six classes are distinct by the minimum mask test. This is an explicit nonplanarity certificate, not merely the degree mismatch with the icosahedron. It corroborates the separate [Gauss converse-merged ten-class minor audit](https://github.com/eliottcassidy2000/each-problem/commit/ca6a956b59d07cc071ad863d065e2b048be0da24), while not confusing the ten- and twelve-vertex graphs. The equality E=3V-6 is necessary for a simple planar triangulation but not sufficient.

## Three archive lenses

- [All-degree symmetric cube distance](https://github.com/eliottcassidy2000/math/commit/e348e05b9bb5dcff695aaef9a95242924ce1324d): a symmetric extremizer is proved via an actual obstruction against nonsymmetric approximations. Here the extreme-point argument permits separable cube layers without assuming symmetry.
- [Five-cube marked valuation transport](https://github.com/eliottcassidy2000/math/commit/a56423a172120e61b991dac55f17519627485910): preserving the mark conditional law is what makes a transport identity exact. Here a center replaces a pair only because the entire conditional multiset is precisely center±1/2.
- [Cyclic prism's second cut weight](https://github.com/eliottcassidy2000/math/commit/901e994e0d59a5f840a3e4f49c634e77b7b94a10): actual rim and rung incidences determine the spectrum; the same product operation here changes the neutral exponent through the shifted height deck, not its scalar curvature.

Status: exact finite and all-size graph statements, not a proof of an unrestricted conjecture or a topological identification from an f-vector. No claim that all optimizing heights are separable, only existence of one.

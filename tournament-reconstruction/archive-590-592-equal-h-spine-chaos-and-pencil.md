# Transfer 590–592: equal-H chaos separators and a joint two-dimensional moment pencil

The finite separators below refine the earlier equal-H examples by fixing both reflected observables, not just ordinary Hamilton count. The limit pencil answers the signed-Pascal analogy for the earlier [signed residual](https://github.com/eliottcassidy2000/each-problem/commit/5cf9143cd04f079b954e6d3343a1c9984e21c5d3); no claim of an integral Hankel realization is made.

## Finite equal-count fibers

Use labels 0,...,7 and reflection j↦7−j. As usual H counts all Hamilton paths, F the reflected paths and K the signed reflected count with sign + for an increasing central arc. Hold fixed H,F,K, seam sum S and W. L and T are the signed contact-linear and unsigned seam/contact Walsh projections, respectively. In this table use their integer numerators l=(m)_2 L and t=2(m)_2 T; w=2(m)_2 W.

| codes | H,F,K,S,w fixed | (l,t) values | sorted outdegrees |
|---|---|---|---|
| 46, 251 | 337,25,−17,−2,0 | (−4,0),(−2,0) | 13334446; 22234555 |
| 724, 888 | 45,9,3,2,−12 | (−2,0),(−2,−4) | 03334447; 11234566 |
| 44, 650 | 357,25,−9,0,0 | (−4,−4),(−2,0) | 12334456; 22234555 |

Thus either projection can change alone while both actual reflected counts stay fixed. The examples are not relabelings: sorted scores differ. The Walsh readings are still for a specified labeled reflection, not unmarked class invariants.

Row masks in code order 46,251,724,888,44,650:
```
190 60 216 224 232 196 131 2
24 61 121 224 232 65 3 103
200 253 89 112 225 69 0 108
160 125 249 97 105 64 1 122
190 124 216 224 232 196 129 2
206 188 120 96 233 193 130 12
```
A mask bit is 1 for an outgoing arc. Alternatively generate by code: a bit 0 means + orientation; use first the m seam bits, then (a_ij,b_ij) for lexicographic i<j on the first shore. a_ij gives i→j; b_ij gives i→(7−j) and j→(7−i). The reflected first-shore arc reverses orientation. To reproduce enumeration, initialize D({i},i)=1; for each e outside X with v→e add D(X,v) to D(X∪{e},e). Read H as the sum on full X. For F,K enumerate each signed order of the first-shore representatives, check its consecutive arcs and the last representative's outgoing seam. Sum 1 and the terminal chosen side, respectively. For the registers use U_ij=a_ij+b_ij, l=−sum_(i<j)b_ij, t=−sum_j c_j sum_i U_ji, w=−sum_j sum_(i<k)U_ji U_jk. All 65,536 boards were enumerated; independently, for the six displayed boards the full Hamilton paths were generated directly and tested against reflection. For m=2,3 exhaustive search finds no sorted-score-distinct witness with the fixed tuple (not a claim ruling out equal-score nonisomorphic pairs).

## Joint limit pencil

Denote the limiting unsigned and signed second-order residuals by U and R, respectively. The unsigned disjoint-wedge calculation gives U=G+(Y²−1/2)/2, and the signed calculation gives R=X+YZ. Here X,G,Y are independent N(0,1/2), Z is independent N(0,1). Joint independence of G from the other first-order registers follows from the conditional seam argument: given contacts, the mT and S/sqrt(m) weights have vanishing maximum, variances tending to 1/2 and 1, and covariance tending to zero. This also gives independence from all contact limits, including X. The signed and unsigned residuals themselves are dependent: E[UR]=0, but E[UR²]=1/4.

Put Y=g_1/sqrt(2), Z=g_2, for standard independent normals. A single symmetric real two-dimensional pencil gives the non-Gaussian part:
```
M(s,t) = [[s/4, t/(2sqrt(2))], [t/(2sqrt(2)), 0]],
sU+tR = sG+tX + g^T M(s,t) g − tr M(s,t).
```
Thus the joint characteristic function is
`exp(−(s²+t²)/4−i s/4) (1−i s/2+t²/2)^(−1/2)`,
choosing the branch continuous from (0,0). This follows by the two-dimensional Gaussian quadratic integral and the independent Gaussian shifts. The coefficient matrices do not commute, preventing a common orthogonal diagonalization in these two physical Gaussian inputs, despite each one-dimensional projection admitting a spectral decomposition. This differs from the simultaneous integral Pascal congruence and concerns the limiting law only, not finite-spine moments or convergence of normalized higher moments.

## Transfer receipt

590 and 592 were metadata-only (3678f3181c14d624bc2dd3a809b9dc66147dee6a, 3ddd2652cbe8592c186fa4f56997f2d9bbadce6c). 591 is [S90dx's H-orthogonal zero-mode report](https://github.com/eliottcassidy2000/math/blob/504e6967c58b3a193a15f88493c0163fde558be8/agents/broadcast/MSG-296-from-opus-2026-03-16-opus-2026-03-16-s90dx-final-.md). The fixed-H pairs exhibit explicit missing coordinates; no general “forbidden H” explanation is needed. The [exact AP endpoint witness](https://github.com/eliottcassidy2000/math/blob/52e71f44e8ecbfab4474b7ad29d2ae40083b0910/04-computation/lean/TournamentH7/TournamentH7/LRCAPTight.lean) is a scope model: the named family is exact without deciding the unrestricted problem. The [noninteger-base Gamma survey](https://github.com/eliottcassidy2000/math/blob/667096e303b485bff4861a4d8849595133dbc354/05-knowledge/results/beyond_natural_base_s20bd.out) uses a continuous parameter to retain a whole curve; here the two-direction interpolation is derived by the Gaussian determinant instead of fitted. Atlas A01/A05: individually readable directional laws do not make a pair independent. Next index 593.

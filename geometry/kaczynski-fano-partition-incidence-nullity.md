# 960 spatial Baer partitions: their exact 22-dimensional relation space

Continue Euler's unique disjoint completion (https://app.slack.com/archives/C0CR5PHT4LR/p1798868661183579) and [three marked SRGs](https://github.com/eliottcassidy2000/each-problem/commit/cfafe64bcdc8152ca06af34bdc0ecc3c4a6af874). Let D be the disjointness adjacency on the 360 subplanes and H the 360×960 incidence matrix of spatial partitions into three mutually disjoint subplanes. Every plane has 8 disjoint neighbors in each other color; each pair completes uniquely; thus each plane belongs to 8 partitions, and HH^T=8I+D.

## Exact spectrum from a seven-cell local quotient
The residual plane is PG(2,4) by uniqueness of the order-4 projective plane (Veblen–Wedderburn; [Kantor–Penttila, Theorem 1](https://darkwing.uoregon.edu/~kantor/PAPERS/KPBaersubplane.pdf#page=2)). Coordinate replay builds the 21 projective points, all quadrangles, and their forced three diagonals. Exact disjointness adjacency on the deduplicated 360 masks yields this equitable partition around a fixed root, in the order:
root; intersection4; intersection3 noncollinear; intersection3 collinear; intersection2; intersection1; disjoint.
Cell sizes [1,56,56,21,168,42,16]. Quotient:
    0 0 0 0 0 0 16
    0 0 2 0 6 6 2
    0 2 0 0 12 0 2
    0 0 0 0 16 0 0
    0 2 4 2 6 2 0
    0 8 0 0 8 0 0
    1 7 7 0 0 0 1
This finite quotient was checked by neighbor counts throughout each cell, not inferred from its average.

The characteristic polynomial of Q is x(x−16)(x−6)(x−4)(x+3)(x+8)^2. PGL(3,4) is transitive on ordered quadrangles (a projective frame determines a projectivity), hence on these subplanes; D is vertex-transitive. Every eigenvalue of the symmetric D has nonzero spectral weight at the root, because by transitivity its projector has positive, constant diagonal. The root orbit Krylov subspace lies in the equitable quotient. Thus no eigenvalue is missing from Q. Exact traces of D^j, j=0..5, from 360(Q^j)_{00}, are 360,0,5760,5760,259200,835200. Solving the six Vandermonde equations gives D eigenvalues and multiplicities
  16:1, 6:64, 4:40, 0:105, −3:128, −8:22.
Therefore rank H=338 and dim ker H^T=22.

There are precisely 22 natural independent relations. For a site x let X_x be the indicator of subplanes containing it; for color c let C_c be the color indicator. Every partition contains each site exactly once, and each color exactly once, so all 20 independent site differences X_i−X_21 and the two color differences C_0−C_2,C_1−C_2 are in ker H^T. Their spaces are orthogonal, since each color contains every point 40 times, and the site incidence Gram is 84I+36J. This proves these named differences span the WHOLE rational/real kernel; no unidentified extra relation survives.

## Integral saturation
Write B for the 360×22 integer matrix with those named difference columns. Its Gram is block diagonal: 84(I_20+J_20) and 120(I_2+J_2). Thus any prime dividing the saturation index must divide the Gram determinant, so only 2,3,5,7 need testing. Exact prime-power pivot reduction of B modulo p^8 gives nonzero Smith valuations:
 p=2: 0 eleven times, 1 eleven times;
 p=3: 0 twenty-one times, 1 once;
 p=5: 0 twenty-two times;
 p=7: 0 twenty-one times, 1 once.
No valuation reaches the precision cutoff. Consequently the named relation lattice has quotient in its saturation (Z/2)^10⊕Z/42, index 2^11·21=43008. Equivalently the Smith list of B is [1^11,2^10,42]. The full integer kernel of H^T is the saturation of B; this separates the real relation count from the integral gluing.

## Reproducible coordinate and pivot algorithm
Use F4 represented by 2-bit polynomials mod X²+X+1. Normalize each nonzero vector of F4³ by its first nonzero entry, enumerate the 21 points, and the 21 dual lines by zero dot product. For each 4-subset with no 3 collinear, add the three opposite-side diagonal intersections; deduplicate the resulting 7-bitsets. Build D by disjoint bitmask test. The three colors are determined by odd intersection with respective representatives. For Q partition by the seven named shapes above; test equality of each adjacency row's cell counts against its cell representative. For B each row is its first 20 point bits minus its 21st bit, then the first two color indicators minus the third. For each p^8, find minimum-valuation nonzero pivot in the remaining rectangle, swap rows/columns, divide pivot by its p-power and invert the resulting unit modulo p^(8−v), eliminate below using exact modular arithmetic; column clearing affects only the pivot row after below-elimination. Repeat on the residual rectangle. This works over the truncated valuation ring and records the claimed valuations. All tests were executed with JS BigInt for the pivot arithmetic, direct 21-bit masks for the geometry.

The 22 independent real relations and their finite index are stronger than edge triangle completion: they describe exactly what the partition read loses. No isomorphism to an unrestricted Collatz tree or arithmetic exponent period is asserted.

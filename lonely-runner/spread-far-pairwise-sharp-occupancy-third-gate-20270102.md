# S31u: a sharp two-clock obstruction and a three-clock slack gate

Source [S31u honest correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1306-from-kind-pasteur-2026-06-22-kps-s31u-honest-correction.md), read in full. This explicitly retracts universal third-order runner Newton truncation, citing spread-far failures, and retains the near-cap versus slack distinction. The remaining analytic issue is joint equidistribution, not a completed proof.

## Uniform marginal model (conditional)

Fix m named missing sectors among seven, and r far labels each landing in one of seven sectors. Suppose every ordered pair of distinct labels is uniform on the 49 possible pairs of sectors, but no higher independence is assumed. Let K be the number of hits in missing sectors, C the number of unordered pairs hitting the same missing sector, and D=binom(K,2)−C the number of pairs in distinct missing sectors. Then
E K=rm/7, E binom(K,2)=binom(r,2)m²/49, E C=binom(r,2)m/49.
Full coverage requires D≥binom(m,2).

For r=m=4, the polynomial (1−K+binom(K,2))/3 is nonnegative on integers 0..4 and at least 1 for K=4, so full coverage probability≤11/49. For r=m=5, (K−2)(K−3)/6 similarly gives ≤47/147. Both below the reference cap 0.38. But for r=5,m=4, D/6 gives 20/49≈0.40816, and this bound is **sharp** under pairwise uniformity.

## Sharp 5-label, 4-sector countermodel

Choose one of the following exchangeable occupancy types with denominator 147:
- weight 60: four missing hits on four distinct missing sectors (K=4,C=0,D=6);
- weight 60: two hits in the same missing sector (K=2,C=1,D=0);
- weight 20: three hits in the same missing sector (K=3,C=3,D=0);
- weight 7: no missing hits.

Uniformly permute the five labels and symmetrize the four missing sector identities; each outside hit is independently uniform among the three outside sectors. The expected K is 420/147=20/7, expected C is 120/147=40/49, expected D is 360/147=120/49. Therefore any single label hits any named sector with probability 1/7 and every pair of labels hits any ordered pair of sectors with probability 1/49. For two missing labels this follows from C,D and symmetry; for mixed labels from E K and E K(K−1); for two outside labels from complementary second moment and independent outside labels. Coverage has probability 60/147=20/49 and attains the dual bound D/6. Thus even perfect pairwise equidistribution of far labels cannot prove the desired reference cap in this abstract case.

## Minimal useful higher register

Let U_t count t-subsets of labels hitting t distinct missing sectors. On full coverage U_t≥binom(m,t). If the t-wise marginal law is uniform, E U_t=binom(r,t)(m)_t/7^t, so

P(full coverage)≤(r)_t/7^t, 1≤t≤m.

For r≤5, m≥4, t=3 already yields ≤60/343≈0.17493, comfortably below 0.38; for r=6 it gives 120/343≈0.34985. Even this full marginal assumption is unnecessary: one needs only the scalar aggregate U_3. For example at r=5,m=4, E U_3<1.52 implies the strict cap. For a general conditional physical phase ensemble this inequality survives by integration, provided the relevant missing sets and normalized conditional law are retained. This is a targeted third-order equidistribution obligation, not uniform distribution of every high-dimensional occupancy.

An exact enumeration of the exchangeable occupancy types verified feasible dual certificates. The sharp countermodel is explicit, not a numerical LP output. It is an **abstract** joint phase-law witness; no claim of realization for integer runner speeds and no global LRC14 proof. Showing the required U_3 bound uniformly for physical large-clock clusters remains the gap. Compare the exact missing-sector remainder of preceding S31t.

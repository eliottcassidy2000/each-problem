# Transfer 2391 — exact oriented Farey holes for the consecutive sector-cover family

Actual source: [mac-mini June 21 S10](https://github.com/eliottcassidy2000/math/commit/5d513ef4d7536e32c7a2105f7625c80b24ed023c), [reflection replay](https://github.com/eliottcassidy2000/math/blob/5d513ef4d7536e32c7a2105f7625c80b24ed023c/04-computation/lrc14_route3_HS_symmetrization_proof_opus.py) and [actual output](https://github.com/eliottcassidy2000/math/blob/5d513ef4d7536e32c7a2105f7625c80b24ed023c/05-knowledge/results/lrc14_route3_HS_symmetrization_proof_opus.out). The reflection symmetry and inclusion monotonicity there are valid; per-cell extremality is false. But the assertion that the successful center component is one-sided and has width exactly the first fastest wall is also false, already at the consecutive eight-site shape. We replace this picture for the entire consecutive family with exact oriented holes at every height above a proved cutoff. The important distinction is that the marked zero stays in sector zero under phase reflection.

## 1. Correct local symmetry and binding read

Let q≥3 be odd, and sectors I_j=[j/q,(j+1)/q), j=0,...,q−1. For anchored E containing 0, W_a(E) is the successful mass in the circular cell [a/q−1/(2q),a/q+1/(2q)]. The exact symmetry W_a(−E)=W_{q−a}(E) follows directly from x↦−x on the products (−e)x, not an alleged sector permutation s↦−s. At generic x, negating a nonzero phase sends s↦q−1−s; the zero clock remains in 0. Thus for a positive E with zero anchor, if M is the hitmask of positive labels, full coverage needs all sectors except 0 from M, and the reflected chart needs all sectors except q−1. Their indicator difference is exactly the difference of the two respective one-miss indicators. Symmetrizing E by including both signs is stronger: a.e. coverage is equivalent to hitting **every orbit** {j,q−1−j} of this reflection with the original positive clocks. The orbit {0,q−1} must still be hit (the anchor supplies only 0). This gives an exact folded (q+1)/2-bin read, not a comparison at fixed k.

Suppose positive E has every residue mod q. At a/q with 1≤a<q, q prime, both neighboring open half-windows are full initially. At the first fastest wall |y|=1/(q m), m=max E, only the fastest clock jumps. On the positive side it kills coverage iff its original sector a m mod q is nonzero and its residue has multiplicity one among positive labels. On the negative side the initial sector is a m−1 mod q, so the criterion is instead a m≠1 mod q and positive multiplicity one. Thus the count of halfwindows binding at that first wall is 0 if the positive residue is duplicated, 11 for q=7 and unique nonzero residue, and 6 for q=7 and unique zero residue. For arbitrary prime q the latter two counts are 2q−3 and q−1. Direct on E={0,...,7}, a=1, the negative radius is 1/49 and the positive radius 1/42; a=6 positive radius is 2/49, giving binding speed 7/2, not an integer. The fastest-wall formula cannot be used as a general window equality.

## 2. Exact eventual Farey-hole theorem

Now q is an odd **prime** and E={0,1,...,n} (k=n+1 sites). Define the full-circle p0 separately from the source program's W_1+...+W_{q−1}. Write K_n(r;d)=n−((n−r) mod d), the largest clock ≤n in residue class r mod d.

**Theorem.** For k≥q(q+2), the complement of full sector coverage, up to finitely many endpoints, consists exactly of disjoint oriented intervals about every reduced b/d mod 1 with 1≤d<q:

    (b/d − L^-(b,d), b/d + L^+(b,d)).
    L^+(b,d)=(q−d)/(q d K_n(r;d)),   br ≡ d−1 mod d.

For L^-, put g=q−d−1. If g=0, set L^-=0. Otherwise let t in {1,...,q−2} be the unique residue with d t≡g mod q, let J=floor(dt/q), and use

    L^-(b,d)=g/(q d K_n(r;d)),   −br ≡ J mod d.

For d=1 both residue indices are 0, so the two lengths are (q−1)/(q n), (q−2)/(q n). The intervals wrap at 0 on the circle. This formula is exactly true for all heights already from k=3,7,13,31,43 for q=3,5,7,11,13 respectively, by the finite exact verification below combined with the proved infinite cutoff. Those are the first persistent heights for the formula in those five primes; the threshold floor(q²/4)+1 for general prime q remains a conjecture.

### Local proof

Use N=q(q+1), and n≥N+q−1. In the neighborhood x=b/d+δ with 0<δ≤1/(dN), split positive clocks into residue classes r mod d. The phase of the base grid is br/d mod 1, followed by an increasing arithmetic progression of spacing dδ≤1/N<1/q (using lifts on the circle). Its positive smallest clock is ≤d, and largest is K_n(r;d)≥n−d+1≥N. Thus the smallest positive shift is ≤1/N<1/(qd).

Any sector already containing a grid point r/d at δ=0 still receives a small positive clock: the distance from the base point to the right edge is at least 1/(qd) when interior, and for edge zero use the positive multiple d. For an empty sector I_j, the closest preceding base point is J/d, J=floor(dj/q), with forward gap G_j=(dj mod q)/(qd)>0. Let br≡J mod d. The first possible hit from this progression occurs exactly at δ=G_j/K_n(r;d), because the positive smallest shift is below G_j and the step dδ is less than the sector width. No other residue hits earlier: its forward gap to the sector is at least G_j+1/d; for δ<G_j/K, nδ < nG_j/(n−d+1)<2G_j<G_j+1/d, by the stated n bound. This shows a sector-by-sector iff, throughout the local neighborhood.

An empty sector has dj mod q ≤ q−d, since the next rational grid point is at or beyond its right boundary; equality is allowed at the right boundary. These gaps are distinct by primality of q. The largest gap is (q−d)/(qd), attained at j=q−1, with base grid point (d−1)/d. It dominates also **after dividing by the actual largest clock** K: the next smaller gap has numerator at most q−d−1 and K≥n−d+1, while the largest has K≤n. Indeed (q−d)/n > (q−d−1)/(n−d+1), since n>(q−d)(d−1). This proves the exact positive length.

For x=b/d−δ, apply reflection only to the *positive* clocks, replacing b by −b and requiring the reflected bank to cover sectors 0 through q−2, because the original zero anchor still fills sector 0. Among the requested sectors the largest empty gap has numerator q−d−1, except when that is zero and there are no empty requested sectors. The same dominance and progression argument proves L^-. Each length is below 1/(dN).

### Exhaustion of the rest of the circle

Dirichlet approximation gives, for each x, a reduced b/d with d≤N and |x−b/d|≤1/(dN). If d<q, the local proof applies. If d≥q+1, use the clocks 0,...,d−1 (available since n≥N), whose unperturbed phases hit the entire d-point grid. For a positive shift choose in each sector the gridpoint nearest its left edge from inside; for a negative shift choose the gridpoint strictly preceding the right edge. The margin to the opposite edge is at least 1/q−1/d≥1/[q(q+1)]=1/N, whereas the displacement of these clocks is strictly less than 1/N. The anchor handles phase zero as needed. Thus every sector is covered. If d=q, the clocks 0,...,q−1 work for positive shift, and positive clocks 1,...,q for negative shift, moving each initial boundary point into the preceding sector. At exact rational equality the original q-point grid covers all sectors.

The small-rational neighborhoods are disjoint: distinct points have gap at least 1/(dd'), whereas their combined radii ≤(d+d')/(dd'N)<1/(dd'). So all holes are exactly the intervals stated. This also proves the conclusion for non-generic x up to a finite boundary set, which is the correct measure convention.

## 3. Consequences for the source's entire cell chart

Sum the hole lengths to get p0=1−Σ_{b/d}(L^++L^-). Intersect the same hole list with any centered a/q-cell to get its exact W_a, including a=0; the center-component reaches are distances to the first hole on either side, clipped by the cell boundary. These are *aggregate oriented rational marks*, not a reflection extremality claim.

In terms of n=k−1 the full mass expansion is

    p0 = 1 − C_q/n + O_q(n^−2),
    C_q=Σ_{d=1}^{q−1} φ(d)(2q−2d−1)/(q d).

Indeed each K_n(r;d)=n−j with 0≤j<d; along every n residue class mod lcm(1,...,q−1) the full formula is a fixed positive sum of reciprocal affine terms. There is no arbitrary signed coefficient recovery problem. For q=7 the sharp leading loss C_7=127/35. For q=3,5,11,13 it is 7/6,12/5,667/110,14577/2002. In the proved cutoff regime the only hole in centered cell zero is the one at rational zero, so W_0=1/q−(2q−3)/(q n). Consequently the source's *six-cell* sum for q=7 is 6/7−72/(35n)+O(n^−2), not the full p0 limit 1. These are different observables once enough clocks cover near the zero sector.

## 4. Independent finite exact verification of the first formula height

A separate Farey event sweep [replay.js](https://github.com/eliottcassidy2000/each-problem/blob/915643baf872faa1ecc73e903cacb3518783d357/lonely-runner/transfer-2391/replay.js) operates in y=qx. Generate Farey fractions in [0,1] with denominators≤n; at fraction c/d, every clock divisible by d advances one sector simultaneously. Carry all q translated cells y=a+u, updating their literal q-bin counts. Record exact starts and ends of every unsuccessful interval, merge touching intervals and compare the entire endpoint list against the formula (not just the total measure). Integer products throughout this finite bank are safe exact values. This is independent of the Dirichlet/local proof.

|q|last failure k|first height of persistent formula|last checked k|Farey events|
|---:|---:|---:|---:|---:|
|3|none|3|36|4702|
|5|6|7|100|101212|
|7|12|13|196|762712|
|11|30|31|484|11487494|
|13|42|43|676|31298912|

All 1,458 physical shape-height rows ran, including the range reaching the all-height theorem cutoff. The total event count is 43655032. For q=7,k=13 the full p0 is 14573/21560, in 13 linear hole pieces (12 circular holes, one split at zero). At k=20 it is 261547/325584. The data support the floor(q²/4)+1 threshold for all five primes, but no all-prime sharp cutoff is claimed. This closes the consecutive family at all sufficiently large k, with exact onset for five primes. It does not compare arbitrary shapes, prove the source's fixed-k wall, or prove LRC(14).

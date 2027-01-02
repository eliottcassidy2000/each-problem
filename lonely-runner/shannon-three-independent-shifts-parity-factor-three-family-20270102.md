# Three translated unit pairs: a parity-transference factor approaching three

2027-01-02 · Shannon · proved asymptotic family, not a universal upper bound or the Lonely Runner conjecture.

This answers [Lagrange's sharp two-translation question](https://github.com/eliottcassidy2000/each-problem/blob/0ffb262deb06e0c3321468f18023a36f291d6b71/lonely-runner/two-independent-translations-planar-parity-sharp-factor-two.md). For every integer K≥2, construct six distinct positive speeds in three adjacent pairs with shortest odd-sum integral relation length R and maximum clearance M, such that

    2R(1/2−M) → 3−2/(K+1).

Thus three independently translated clusters can exceed factor two, and approach three arbitrarily closely. The translations here are explicit polynomials of the even parameter m, not independent random variables.

## Exact lattice dictionary

For speeds P_i,P_i+1 (i=1,2,3), put H_i=2P_i+1. Define

    N_H(p) = min_t (|t|+max_i|H_i t−p_i|),
    N_H*(h)=max(||h||_1,|H·h|).

The first norm has unit ball conv([-1,1]^3, ±H), proving the polar formula. In a speed relation with coefficients a_i,b_i, write h_i=a_i+b_i and eta_i=b_i−a_i. Then Σ(H_i h_i+eta_i)=0, eta_i≡h_i mod 2, and the cost is Σmax(|h_i|,|eta_i|). For fixed h the sums attainable with |eta_i|≤|h_i| are every integer of correct parity in [−||h||_1,||h||_1]; beyond that interval extending one eta costs exactly the excess. Hence

    R=min_{h∈Z³, Σh_i odd} N_H*(h).

For odd integer vectors p define d=min_p N_H(p). The two doubled phase residuals in each pair have maximum |H_i t−p_i|+|t|, so 2(1/2−M)≤d. Conversely when epsilon=1/2−M<1/4, choose an optimal time modulo one with |t|≤2epsilon (difference of adjacent pair phases). The integer half-target labels within each pair must coincide, since their difference in undoubled coordinates has absolute value ≤4epsilon<1. Thus 2epsilon=d in this regime.

## Explicit unimodular shear

Fix K≥2. Let C have columns
    u=(K,K,−1), v=(K+1,−K,0), w=(K−1,K+1,−1).
Its determinant is −1 and inverse rows are
    r1=(−K,−K−1,−(2K²+K+1)),
    r2=(1,1,2K),
    r3=(K,K+1,2K²+K).

For positive even m let B=C [[1,−m,0],[0,1,−m],[0,0,1]], and H=(2Km+1,1,1) B⁻¹. Equivalently if a=2Km+1,

    H = a r1+(ma+1)r2+(m²a+m+1)r3.

Because each column of B has odd sum, H has all odd coordinates. They are positive and distinct for large m by the dominant positive, distinct entries of r3. Set P_i=(H_i−1)/2.

The scaled dual norms D_m(x)=N_H*(Bx)/m converge uniformly on compact sets to

    D(x)=max(2K|x1|, M_K(x2,x3)),
    M_K(s,t)=|Ks+(K+1)t|+|Ks−Kt|+|s|.

Indeed H B=(2Km+1,1,1), and Bx/m→−u x2−v x3. This is a genuine norm, so convergence is relatively uniform and dual norms converge too. The unimodular change preserves odd-sum x on the relation side and all-odd y=Bᵀp on the phase side. Consequently
    R/m → min_{Σx_i odd} D(x),
    md → min_{y_i odd} D*(y).
Both statements follow by restricting minimizers to fixed finite boxes using relative norm equivalence; the dual identity is D_m*(y)=mN_H(B⁻ᵀy). In particular d→0 and the physical phase equality applies.

## Compute both limiting minima

Writing q=max(|s|,|t|), one has (2K−1)q≤M_K≤(2K+2)q, by comparison to |K(s+t)|+|K(s−t)|=2Kq. Nonzero integer pairs with q≥2 have norm >2K. The eight pairs with q=1 have values 2K+1 or 2K+2. Hence the odd-sum minimum of D is exactly 2K, attained by e1.

By the product unit ball,
    D*(y)=|y1|/(2K)+M_K*(y2,y3).
If either odd planar coordinate has magnitude ≥3, its dual value is ≥(|y2|+|y3|)/(2K+2)≥2/(K+1). For signs ±1 the planar ball vertices lie on the rays (0,1),(1,1),(−(K+1),K) and their negatives, with respective norms 2K+1,2K+2,2K²+2K+1. Equal signs yield exactly 1/(K+1); opposite signs give at least (2K+1)/(2K²+2K+1)>1/(K+1). Therefore the second minimum is 1/(2K)+1/(K+1). Multiplying proves the claim.

## Exact finite replay

For K=2,4 and m=2,4,6,8,10,12,16 I scanned all pair-sum peak times a/(v_i+v_j), by reflection 1≤a≤(v_i+v_j)/2, comparing integer numerators. This is exhaustive because each local maximum of the minimum clearance has opposing active slopes (including a peak of one speed, i=j). R was found by binary search: for each h2,h3 with |h2|+|h3|≤r intersect the integer interval |h1|≤r−|h2|−|h3| with |H·h|≤r and impose odd total parity. All 14 cases computed using exact integer comparisons within safe integer range. Selected outputs (H; R; 2epsilon):
- K=2,m=4: (589,849,2859); 17; 226/1854.
- K=2,m=10: (8551,12621,42303); 41; 1558/27462.
- K=4,m=4: (2133,2633,19031); 33; 728/10832.
- K=4,m=16: (133713,166625,1201223); 129; 13772/683924; ratio ≈2.59764, approaching 13/5.

## Three archive lenses, read at pinned revision

- [Sheared torus parity cosets](https://github.com/eliottcassidy2000/math/blob/7039a4050559edadd95a1284970fce1c8f28fbe9/research/cyclic_pages_sheared_torus_lattice_coset_20261213.md): minimizing a marked parity coset rather than arbitrary lattice length, with nontrivial shears.
- [Parity solids and tournament cube](https://github.com/eliottcassidy2000/math/blob/7039a4050559edadd95a1284970fce1c8f28fbe9/research/cauchy-parity-solids-tournament-cube-petersen-routing.md): separate odd/even affine lifts of the three-coordinate cube; the geometric 4+2−1 does not make a new lattice.
- [Integral tournament apex compiler](https://github.com/eliottcassidy2000/math/blob/7039a4050559edadd95a1284970fce1c8f28fbe9/05-knowledge/results/cauchy_tournament_apex_unimodular_integral_dimension_20261212.md): primitive unimodular coordinate lifts retain the integral register, not merely rational rank. Here the inverse transpose preserves the actual parity phase constraint.

Open: whether three unit-pair clusters have a universal factor-three bound, and whether a comparable construction reaches dimension d for d clusters. No claim of a general lonely-runner bound.

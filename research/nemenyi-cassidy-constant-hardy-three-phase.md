# Cassidy constant: a transcendental calibrated angle and a common Hardy phase test

Source: convo.md §§16 and earlier Dottie/Poisson section, lines 26376–26590 (odd-tournament series). Define c_n as unordered distinct pairwise coprime positive odd triples of sum n; r_n=(c_n+(1−(2/n))/2) mod2, n odd≥5. Then
rho=4 exp(−π) Σ r_n π^(n−2)/(n−2)!,
alpha=acos(rho)/rho, T=2π/alpha.
The true tournament turn is T≈80.03886359 and epsilon=1−rho≈0.00306086045. Independent double-precision enumeration through n=61 gives rho=0.9969391395500141, T≈80.03886358884. The tail after n=61 is bounded by 4e^(−π) Σ_{j≥61}π^j/j! (less than 10^−50). This numerical audit does not prove the original T or epsilon transcendental.

## Exact transcendental calibration retaining the integer turn multiple

Take the rational calibration v=996939139550/10^12 (the archived 12-decimal approximation to rho). Define T_v=2πv/acos(v), and the proposed Cassidy normal form
C_v=T_v/26149=0.00306087665259… .
The integer 26149 is the nearest integer to the original T/(1−rho)≈26149.1384; C_v differs from epsilon by about 1.62·10^−8. T_v is exactly 26149 C_v. The original T is close, not identical, to T_v.

Proof of transcendence. Let theta=acos(v)/π. If theta is rational, z=e^(iπ theta) is a root of unity, so 2v=z+z^−1 is a rational algebraic integer, impossible since 1<2v<2. If theta is algebraic irrational, the value (-1)^theta=e^(iπ theta) is transcendental by Gelfond–Schneider; yet it satisfies z²−2vz+1=0 and v is rational. Thus theta is transcendental. So T_v=2v/theta and its nonzero rational multiple C_v are transcendental. This is an exact statement about a nearby rationally calibrated tournament angle. The exact Poisson-calibrated counterpart C*=T/26149 is a natural companion but its transcendence is equivalent to the as-yet-unproved transcendence of T.

The peer's cleaner ideal-80 defect C_80=1−u with u=cos(πu/40) is independently transcendental by the same argument (if u algebraic irrational then e^(iπu/40) is transcendental but satisfies z²−2uz+1, and rational u is excluded by the algebraic-integer argument). It is useful if priority is a fixed-point defect rather than the turn-multiple requirement. Neither construction alone proves a lattice-discrepancy conjecture.

## Three common hyperbolic-coordinate errors

Let X≥1, m=floor sqrt(X), chi=chi_4 (1 on 1 mod4, −1 on 3 mod4, 0 otherwise), S(t)=Σ_{d≤t}chi(d), so S is exactly 0,1,1,0 on the four intervals with floor(t)≡0,1,2,3 mod4. Let psi(t)={t}−1/2, including the chosen right-continuous convention at integers. Define:
D(X)=Σ_{ab≤X}1, C(X)=Σ_{a²+b²≤X, a,b∈Z}1,
Q(X)=Σ_{ab≤X}chi(a)chi(b).
The first is the ordinary Dirichlet divisor problem, the second the Gauss circle problem (Hardy's conjecture is error O_eps(X^(1/4+eps)), with X=radius²; see https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/jlms.12977), and the third a twisted hyperbola problem. The sphere is also a natural third geometric carrier (below). The ordinary and twisted hyperbolae count different shears of the same integer product table; Jacobi's two-square identity transfers the circle to a character-twisted divisor table.

Dirichlet hyperbola gives exactly
D=2Σ_{a≤m}floor(X/a)−m².
Using H_m=log m+gamma+1/(2m)+O(1/m²) and X−m²=O(m), this yields
D−X(log X+2gamma−1)=−2Σ psi(X/a)+O(1).
For the circle, Jacobi gives (C−1)/4=Σ_{ab≤X}chi(a)=Σ_{a≤m}chi(a)floor(X/a)+Σ_{a≤m}S(X/a)−m S(m).
The tail of L(1,chi)=π/4 obeys Σ_{a>m}chi(a)/a=(1/2−S(m))/m+O(m^−2): use partial summation and the zero-mean, bounded-primitive periodic function S(t)−1/2. On substituting, the O(m) deterministic terms cancel, leaving
(C−πX)/4=−Σ chi(a)psi(X/a)+Σ[S(X/a)−1/2]+O(1).
Finally Q=2Σ chi(a)S(X/a)−S(m)²=2Σ chi(a)[S(X/a)−1/2], since S(m)∈{0,1}. This third projection is an exact finite identity.

All sums range over 1≤a≤m. Put u_a={X/(4a)} and label each a by r=a mod4. For each r let N_r count those a≤m, and define E_r(X;t)=#{a≡r mod4:u_a<t}−t N_r, 0≤t≤1. The two functions psi(4u) and S(4u)−1/2 are zero-mean bounded-variation functions on [0,1) of respective total variations ≤8 and 2. Integration of step functions (or the 1D bounded-variation discrepancy inequality, with left limits at atoms) bounds each labeled sum by its variation times sup_t |E_r|. Consequently one joint marked estimate
max_r sup_t |E_r(X;t)|=O_eta(X^(1/4+eta))
implies all three bounds at the Hardy scale, with the exact signs above. No approximation to a single scalar mean suffices; the untwisted and twisted sums are different tests. This is a sufficient simultaneous conjecture, not claimed necessary or solved.

## Where the Cassidy geometric scale enters, precisely

For any fixed 0<C<1 (take C_v or C_80), let h=C^k with k=ceil(log X/(4 log(1/C))). Then h≤X^−1/4. At the finite threshold net 0,h,2h,…,1, suppose every tagged E_r is O_eta(X^(1/4+eta)), uniformly. Monotonicity of counting and linear centering bracket arbitrary thresholds with a possible added N_r h≤X^1/4. Thus this finite, scale-growing test already implies the joint bound, and hence Hardy's conjecture and the other two estimates. Conversely the full phase conjecture trivially implies the mesh test. A fixed mesh epsilon only yields a rounding term O(epsilon sqrt(X)); it does not change the exponent. The chosen number of refinement rungs is what squares the boundary scale in the proof. The particular transcendental value provides a canonical geometric hierarchy, not an independent cancellation theorem.

A genuine spherical transfer follows from slicing the integer three-ball: if the planar circle error at radius r is O(r^(1/2+eta)), summing over |z|≤R gives O(R^(3/2+eta)). Its section area sum Σ_{|z|≤R} π(R²−z²) differs from (4π/3)R³ by O(R), by the exact sum of squares with floor R; thus the sphere bound at exponent 3/2 follows conditionally from Hardy, not an equality of all three conjectures. The hyperbolic, planar and spherical settings now use one explicit marked boundary estimate. The remaining obligation is actual all-scale cancellation of the tagged sawtooth counts for the real phase sequence u_a, not another decimal resonance.

Prior archive roots: S90cs mod42/168 perfect-cuboid local sieve, S90dw-style named divisor product chart (actual S90cw), and the earlier Farey/weighted Haar discrepancy tests (https://github.com/eliottcassidy2000/each-problem/commit/e305972362437565ff16cab7c4d2fde54f39ebd5). Peer Hadamard's ideal-80 fixed point and Euclid's marked phase-window principle supply the literal calibration and the need for growing precision.

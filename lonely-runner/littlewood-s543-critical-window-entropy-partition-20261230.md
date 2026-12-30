# Exact critical-window entropy and static partition asymptotics (S543)

Transfer 1835: [Oracle S543](https://github.com/eliottcassidy2000/math/commit/2673e27ec111d2dd5fb42253ddaaa04a2c89eba2). Independently audited by arithmetic_bridges. This gives a local density and exact grid count below the critical collar; no unrestricted LRC or dynamical-pressure theorem.

Let f(t)=min_{v∈A}||vt|| on [0,1], for a nonempty finite set of positive absolute integer speeds A. Let M=max f>0. By [S541's active pair-sum certificate](https://github.com/eliottcassidy2000/each-problem/commit/9c9a3e1f84e91f7cb63bf06becd21f0982fd08c6), M is reached at finitely many rational points t_j. Finiteness also follows from piecewise linearity with nonzero slopes (each affine piece is one of the tents). Thus the superlevel box dimension is exactly 1 for threshold <M, 0 at threshold M, and empty above M. LRC is M≥1/n, not positive dimension at 1/n (the tight AP wall has dimension zero). This is a general finite-envelope fact, not a distinguishing dynamical entropy theorem. Generic maxima need not be n-grid points: A={2,3} reaches M=2/5 at 1/5 and4/5, with n=3.

## Exact critical-window coefficient

At every maximizer t_j there are fixed positive integer rates a_j,b_j such that on a sufficiently small neighborhood,
f(t)=M−a_j(t_j−t) to its left and M−b_j(t−t_j) to its right.
All maximizers are interior because f(0)=f(1)=0. Choose ε_0>0 small enough to avoid every other local feature, by compactness and finite piecewise-linear subdivision. Then for 0<ε<ε_0 the entire closed superlevel set f≥M−ε is exactly the disjoint union
[t_j−ε/a_j, t_j+ε/b_j].
Its measure is precisely ε C, where C=Σ_j(1/a_j+1/b_j). Thus the leading order parameter is the *literal marked endpoint rate sum*, not simply box dimension.

Fix an integer grid base p≥2 (a prime is not needed) and λ≥0. At depth d set ε=λp^(−d). For all sufficiently large d the windows are separated from one another by more than a grid cell. For each j put
l_j=p^d t_j−λ/a_j, r_j=p^d t_j+λ/b_j.
In the half-open integer grid the number of cells meeting the closed interval [l_j,r_j] is floor(r_j)−floor(l_j)+1; the number wholly contained is max(0,floor(r_j)−ceil(l_j)). Sum over j. These formulas hold also at λ=0, when each single peak contributes one touching cell and no full cells. Since the t_j are rational, the fractional parts of p^d t_j are ultimately periodic (once the base-dividing part of the denominator is exhausted). The counts, invariant under integer translations, are therefore *ultimately periodic* in critical-window depth d, not a new noninteger fractal dimension. At a fixed noncritical threshold with positive-length intervals, counts are p^d times their total length plus bounded endpoint error. The integer base is an Archimedean counting scaffold, not an identification with a p-adic topology.

## Static partition function

Define the static integral Z(β)=∫_0^1 f(t)^β dt. Every zero of f belongs to a finite rational set. Locally around each zero, f is a positive constant times the distance to that point on either side, since it is the minimum of finitely many tent functions and the nonzero tents stay bounded away from zero locally. Thus Z(β) is finite and real analytic for β>−1 (dominated log-moment derivatives on compact subintervals of this range), and diverges for β≤−1. This is not the dynamical pressure of the expanding map t→pt mod1.

The exact top superlevel coefficient C gives as β→+∞
Z(β) ~ C M^(β+1)/(β+1),
log Z(β)=β log M−log β+log(CM)+o(1).
Indeed the pushforward of Lebesgue measure by f has constant density C on (M−ε_0,M) by the exact tent law; its integral there is C[M^(β+1)−(M−ε_0)^(β+1)]/(β+1), and the remainder is at most (M−ε_0)^β. No special finite-β singularity at the AP follows for this static partition function. A true dynamical-pressure conjecture would need a separate definition of potential, singularities, and orbit weighting.

## Exact AP coefficient

For A={1,...,m}, M=1/(m+1) and the t_j are exactly the primitive j/(m+1). At each such fraction the two active extreme tent slopes have magnitudes r and m+1−r, where r is the inverse of j modulo m+1 (for m=1 the same tent supplies both slopes). Indeed the respective residues are +1 and −1; all other residues are farther from zero. As j runs over units, so does r. Therefore
C=Σ_{1≤r≤m,gcd(r,m+1)=1}(1/r+1/(m+1−r))
 =2Σ_{1≤r≤m,gcd(r,m+1)=1}1/r.
This is the same unit harmonic mechanism obtained in S541's exact interior AP safe-window formula, now as the leading critical density at the optimal threshold. It measures how abruptly the closed wall opens when the threshold drops.

Connections: S541 Farey wall and exact maximum; [S540o's relative observer vine](https://github.com/eliottcassidy2000/each-problem/commit/add37b340660f3987babb072ff1344148d920274); [S542's prescribed-channel temporal decoupling](https://github.com/eliottcassidy2000/each-problem/commit/e287888a35fdb20da8e24bb247c75537ef32c8ea). The actual extra information is the arithmetic pair-slope certificate and rational-grid periodicity at critical zoom, not the bare entropy step or an unproved identification with a p-adic odometer.

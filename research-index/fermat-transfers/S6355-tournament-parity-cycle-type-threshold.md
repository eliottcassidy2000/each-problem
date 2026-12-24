# S6355 — Dominant symmetry types give a sharp first-moment parity-exchange law

Source: [archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_parity_cycle_type_threshold_20261129). Exact result in stated carrier.

Let even n, L=2^{v2(n)}, m=n/L odd, and J count ordinary parity-exchanging relabelings of a uniformly random labeled switching class. Use the source's fixed-signature formula with all cycles t_i L, t_i odd, ∑t_i=m, c parts. Then, uniformly in L along even n→∞,
E[J] = (1+o(1)) · n!/(L^m m!) · 2^{M−D},
M=n(n−2)/(2L), D=binom(n−1,2).
Thus the maximum type consisting of m cycles of length L dominates the full expected witness count, not merely its largest fixed subspace.

Proof. Relative to the all-L type put k=m−c. The exponent O_max−O of lost pair orbits is
L[Σ_i binom(t_i,2)+Σ_{i<j}(t_i t_j−gcd(t_i,t_j))].
Since gcd(t_i,t_j)≤min(t_i,t_j)≤(t_i+t_j)/2, each cross term is at least [(t_i−1)t_j+(t_j−1)t_i]/2. Adding internal terms gives loss ≥Lm k/2=nk/2. The exponent O−c therefore loses at least (n/2−1)k. For the partition weights, z_max/z_λ≤L^k m!/m_1!≤L^k m^{2k}, since each nonunit part t≥3 satisfies t≤2(t−1). The number of types with given k is at most 2^{2k}: their nonunit parts sum ≤2k, and the count of all ordered compositions of sizes through 2k is below this bound up to a factor two (using 2^{2k+1} also suffices). Summing over k≥1 the relative contributions are bounded by a geometric series with ratio O(Lm² 2^{−n/2+1}) tending to zero, uniformly L≤n,m≤n. When m=1 only the maximizing type is possible and the formula is exact. This gives an improved explicit upper bound on the probability of any ordinary exchange by E[J]. It does not establish probability asymptotics: a class may have multiple negative symmetries, and their overlap needs separate control.

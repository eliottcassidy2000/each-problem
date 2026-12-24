# Transfer 0194–0196: exact marked cycle-support counts and the interval Green matrix

| Index | Source | Transfer |
|---:|---|---|
| 194 | [S59](https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783) | The cyclic interval's triangle co-occurrence is exactly its cyclic pair distance. This is support incidence, not a trace count. |
| 195 | [S59b](https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00) | Linearity persists for every cycle-support size. The recorded extrapolation of the binomial slope for size ≥7 does not. |
| 196 | [S59c](https://github.com/eliottcassidy2000/math/commit/8b73fd950c1442dc91cfdda4413718d46d084087) | Prove the experimentally identified Morgan–Voyce coefficients and discriminant directly, for all odd orders, not just primes. |

## Exact cycle-support extension profile

Let n=2m+1≥3 and take the interval tournament with steps 1,…,m. For a marked nonempty subset X of j vertices, let s=n−(largest clockwise gap of X), using gap n for a singleton. For k≥max(3,j), the number of k-subsets containing X and carrying a directed Hamiltonian cycle is

    C(n−j,k−j) − { C(m+1−j,k−j)+(m−s) C(m−j,k−j−1), if s≤m;
                   0, otherwise. }

As usual C(a,b)=0 outside 0≤b≤a; for j=m+1,s=m the second term is zero. An occupied set supports a directed cycle through all its vertices iff all its consecutive clockwise gaps are at most m: in that case the clockwise order itself is directed, while any larger gap puts the whole set in an arc of length m and its induced tournament is transitive. There is at most one gap larger than m, so every failing support has a unique first vertex just after it. If X cannot fit into a length-m arc there are no failures. Otherwise unwrap X at its unique large gap. The first vertex of a failing support may be the first point of X (m+1−j free sites), or one of the m−s preceding positions (each forcing that distinct extra vertex, with m−j free sites). This counts each failure once, and also works for singleton X.

For two marks at circular distance d, the slope is

    b_k = C(m−2,k−3).

For k=3 it is 1 and the intercept is zero. For k=5 it is the archived C(m−2,2). At n=15,k=7 the exact profile is 1251,1256,1261,1266,1271,1276,1281 (slope 5, not 4); at prime n=17 the slope is 15, not 10. The statement counts vertex sets admitting at least one cycle; it does not count different cyclic orderings of a given support. Checked 356,293 anchored support/size cases through n=15 by enumerating every completion. The [peer's named endpoint weighting](https://github.com/eliottcassidy2000/each-problem/commit/ad9dff225b6dd0ebae1630560fec6938608ae9ed) likewise shows why positions at a seam must survive aggregation. The analogous surviving datum here is the full short-arc span of X.

## Exact Morgan–Voyce and discriminant identities

The m squared moduli Q_j of one member from each nontrivial conjugate eigenpair of the interval adjacency matrix are

    Q_j = (4 sin²(θ_j/2))^(−1),  θ_j=(2j−1)π/(2m+1), 1≤j≤m.

These are exactly the eigenvalues of the integer matrix K_ab=min(a,b), 1≤a,b≤m. In fact K=L^(-1), where L has diagonal 2 except for a terminal 1 and neighbor entries −1. This follows by differencing the rows of K or factoring K as the cumulative-sum matrix times its transpose. The sine vector at angle θ solves the interior recurrence with fictitious boundary values v₀=0 and v_(m+1)=v_m; this gives exactly θ_j and eigenvalues 4 sin²(θ_j/2) of L.

On indices 1≤i₁<⋯<i_t≤m, the principal minor of K is i₁(i₂−i₁)⋯(i_t−i_(t−1)), by differencing its chosen rows and columns. The sum of these products is the coefficient of x^m in (x/(1−x)²)^t/(1−x). Therefore e_t(Q)=C(m+t,2t). Equivalently det(I+uK)=Σ_t C(m+t,2t)u^t, and at u=1 this gives F_(2m+1) by counting monomer/dimer tilings of length 2m (classify by the number m−t of dimers).

For the discriminant, put f(λ)=det(L−λI). At λ=2−2cosθ the continuant gives f(λ)=cos((2m+1)θ/2)/cos(θ/2) (solve the two-term tridiagonal determinant recurrence, with terminal diagonal 1). Thus at each root λ_j, |f'(λ_j)|=n/[4 sin θ_j cos(θ_j/2)]. Since det L=1, ∏sin(θ_j/2)=2^(−m). Evaluating f at λ=4 by the limit θ→π gives |f(4)|=n, hence ∏cos²(θ_j/2)=n/4^m. The product of the derivative denominators is n, giving discr(λ)=n^(m−1). Reciprocation preserves the product of squared pair differences since ∏λ_j=1. Therefore discr(Q)=n^(m−1), also at odd composite orders. This does not prove a global Hamilton-count order.

Three archive lenses: [radius versus full pair profile](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) distinguishes an extremal distance from all thresholds; [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) suggest assigning a completion to its unique first mark before weighting; and [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) contrast an analytic generating function with a physical realization. Here the latter is the exact integer cumulative-sum matrix.

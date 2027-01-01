# Exact Mayer-radius gaps from the tournament's strong components

Source [kind-pasteur June 15 S7, OPEN-Q-100/THM-517](https://github.com/eliottcassidy2000/math/commit/fe2d5a1e10e1477c42a925c27dc4434698038f2b) asks whether the radius of the Taylor series for log I(Ω,z) is strictly below 1/2 whenever the odd-cycle overlap graph Ω has an edge. The answer is no, and there is a stronger exact gap separating the first interacting cases.

Let R(T) be that radius; write P_G(z)=I(G,z) for a finite simple graph's independence polynomial. The radius is the modulus of its closest zero (∞ for the constant polynomial); a polynomial's logarithm is analytic near zero and has a singularity at each zero.

## Induced-graph negative-root monotonicity

Let r(G) be the first positive zero of P_G(−t), ∞ if empty. For an arbitrary nonempty graph it exists and is nonincreasing under adding vertices; for a connected G it is strictly smaller than r(H) for every proper induced subgraph H.

Proof by induction. If G is disconnected, the polynomial is a product over connected components, so its first root is their minimum. For connected G of size≥2, fix any vertex v. Each component C of G−v has a neighbor of v. Thus G−N[v] restricts to a proper induced subgraph of each C. By the strict induction hypothesis its componentwise root is larger than r(C), hence P_(G−N[v])(−r(G−v))>0. The deletion recurrence
  P_G(−t)=P_(G−v)(−t)−t P_(G−N[v])(−t)
is negative at t=r(G−v)>0 while it is one at zero. Thus 0<r(G)<r(G−v). The singleton base is 1, and successive deletion proves the asserted monotonicity, strict for a connected larger graph. In particular, an induced K_s implies R(G)≤r(G)≤1/s, with strict inequality when that clique is proper in a connected component. We do not need the stronger theorem about the minimal-modulus zero being negative real.

## A K4 overlap clique is forced by every strong tournament of order at least five

Use the [strong growth construction](https://github.com/eliottcassidy2000/each-problem/commit/762be32396e024cc77f9bca55eb586ab746984be): start from a cyclic triangle and enlarge the strong bank by one mixed vertex, or by a pair u,v with v→u and u dominating the old bank which dominates v. Each such pair creates one triangle u→s→v→u for every old vertex s.

On first reaching order≥5, the bank is either order 5 or order 6. In order 5, there are at least three cyclic triangles by the earlier triangle-growth bound, and a Hamilton cycle by the elementary strong-tournament Hamilton theorem (Camion). All four named odd cycles intersect pairwise because their supports have size at least three on five sites. In order 6 attained by a pair addition to a strong four-bank, the four triangles through u,v intersect pairwise. Thus an induced K4 is present in Ω in either case, and persists when the bank is enlarged. The Ω of a strong tournament is connected by the triangle-hypergraph argument of the same kernel theorem. If its order≥6, the K4 is proper: either it grew from order 5 and added at least one triangle, or the initial order-6 bank has the two old triangles as well as the four new ones. Hence its radius is strictly below 1/4.

## Complete first radius regimes

- Transitive T: Ω empty, P=1 and R=∞.
- Only singleton and triangle SCCs, with at least one triangle: P=(1+z)^r and R=1.
- Only singleton, triangle, and strong-four SCCs, with at least one strong-four: P=(1+z)^r(1+2z)^q and R=1/2 exactly. This disproves the proposed strict <1/2 for all interacting tournaments.
- Any SCC of order≥5: R≤1/4, and if one of order≥6 occurs then R<1/4. On order 5 every odd-cycle pair intersects, so P=1+mz with m≥4. Equality R=1/4 in this regime holds exactly when every SCC of order≥5 has order 5 and exactly four odd cycles (H=9 there).

The sharp upper-bound example at the last equality is the five-vertex transitive board with its extreme arc reversed: it is strong, has H=1+2³=9, and its odd cycles cannot be disjoint on five sites, so P=1+4z. The SCC product lets all these examples grow by arbitrary spectator padding.

Thus the radius has entire gaps (1/2,1) and (1/4,1/2). The interaction kernel is directly visible in this analytic observer, although the series at z=2 remains outside its radius whenever there is any cycle at all. This is a statement about the analytic independence-polynomial logarithm, not unrestricted Hamilton-value realizability.

# Klein S57: exact danger-circle Euler characteristic and its first jump

Transfer 353, named index 2635. Source [Klein S57](https://github.com/eliottcassidy2000/math/commit/0e412886fd046f0cc1462d1bbc504a1cca2ed297). The Schläfli classification (five spherical regular tilings, three Euclidean regular tilings) is classical. This note computes the actual one-dimensional runner danger geometry and gives a first-merger theorem; no asserted equality of its nerve with a modular curve or hexagonal plane covering.

## 1. Circle topology with the right marked arcs

For a finite nonempty set S of distinct positive integer speeds, on the circle R/Z define U(T) = union_{v∈S}{t: ||v t||≤T}, 0≤T<1/2. Write χ(T) for the Euler characteristic of this finite union of closed arcs (points at T=0). Then if U(T) is proper, χ(T) equals its component count, also the number of complementary open safe intervals. If it is the whole circle χ(T)=0. It contains 0, so it is never empty. Consequently

    χ(T)=0 iff M(S)≤T.

This is an exact topological formulation of the *strict* witness (M>T), not a proof that M≥1/n. For a weak witness at threshold use the limit from below or retain equality points themselves.

Cut at the fixed covered point 0 and split all wraparound arcs. The resulting union V(T) of closed intervals in [0,1] contains both endpoints: gluing them reduces Euler characteristic by one, so χ(T)=#components(V(T))−1. Since all intervals and their nonempty intersections are convex, the nerve of these *individual* split intervals has this interval-union characteristic. Equivalently sort all endpoints and merge intervals whose endpoints overlap or touch. The naive nerve with one vertex per speed can fail: S={1,2}, 0<T<1/3, has an intersecting pair of speed sets, giving the one-edge abstract nerve χ=1, although the physical danger union has two components and χ=2. The speed sets and their intersections need not be connected.

Antipodal folding t↦−t gives quotient Q(T)⊂[0,1/2]. A cell decomposition invariant under reflection has one fixed 0-cell for each covered fixed point and free pairs of other cells. Thus

    χ(T)=2χ(Q(T))−1−1[there is an even speed].

The second indicator is exact for T<1/2. In particular an all-odd family has odd χ, so it always has a strict witness for T<1/2 (indeed t=1/2). If an even speed exists, χ is even. This is the continuous counterpart of the earlier finite antipodal parity, and retains the actual quotient boundary. No relation between this Euler characteristic and genus of X_0(2p) is proved; for example the circle characteristic is a variable step function of T rather than a fixed genus.

## 2. Exact first topological transition

Assume |S|≥2. Define

    C(S)=Σ_{d≥1: ∃v∈S, d|v} φ(d),
    τ(S)=min_{u<v in S} gcd(u,v)/(u+v),
    J(S)=2 Σ_{u<v: gcd(u,v)/(u+v)=τ(S)} gcd(u,v).

Then χ(T)=C(S) for 0≤T<τ(S), and

    χ(τ(S))=C(S)−J(S).

Moreover τ is the first threshold at which two distinct zero centers merge, and J counts the exact number of distinct angular contact points at that first transition.

Proof. The zero centers of speed v are k/v with 0≤k<v. Reduced denominators divide some speed, giving C, with φ(1)=1. Each center has radius T/v, and if it has several owners retain only the smallest speed (widest arc). Two different centers from speeds u,v have least positive possible circular separation gcd(u,v)/(uv), attained because the differences k/u−l/v modulo 1 range exactly over multiples of gcd(u,v)/(uv). The first permitted contact is at T=distance/(1/u+1/v)=gcd(u,v)/(u+v). Same-speed distinct centers first contact at 1/2, strictly later than τ≤1/3 for two distinct speeds. Below τ all distinct center arcs are disjoint; coincident centers never cause a new component.

For any minimizing pair u,v, there are exactly gcd(u,v) solutions in k∈Z/u,l∈Z/v to each of the two directed minimum separations, by the homomorphism fiber count. All such directed contacts are genuine widest-owner contacts: if one center had a smaller owner w, its radius would be larger, creating an earlier contact between these two distinct centers, contradicting minimality. Thus no contact is duplicated by a different speed pair. Each new contact joins precisely two arcs; three arcs cannot touch there without two of their positive-length interiors overlapping already. If lcm(u,v)=2 the two directed separations are the same antipodal center pair, but the contacts occur at two distinct points on opposite sides of the circle, and both are counted. In all cases adding each contact reduces Euler characteristic by one, by the intersection-point inclusion-exclusion formula. This remains valid if the first set of merges already closes a circle (χ=0 rather than 1).

Example S={1,2,3}: C=4, τ=1/5 from speeds 2,3, J=2. At T just below 1/5 there are four safe gaps, at the contact threshold two. For S={1,2}, C=2, τ=1/3, J=2 and all coverage appears at the first jump. For S={2,4} (nonprimitive), C=4, τ=1/3, J=4; every contact is a lift of one of those two. The mechanism is a genuine rational-center geometry, not Schläfli curvature of a two-dimensional regular map.

## 3. Exact replay and proof boundary

Independent integer sweep for every subset S of {1,...,12} with at least two elements: 4,083 sets, 8,784 first contact incidences, no discrepancies. For each S compare component count at τ/2 to C and at τ to C−J. Independently verify the reflection-parity formula modulo two at T=j/20, j=1..9, 36,747 checks. To replay with rational T=a/b, scale the circle to Q=b·lcm(S); each interval center is kQ/v, radius aQ/(bv), both integers; clip at 0,Q and add wrap fragments. Sort endpoints, merge touching intervals, subtract one from the resulting component count. No floating point needed.

Three fresh source lenses: [S57 Schläfli classification](https://github.com/eliottcassidy2000/math/commit/0e412886fd046f0cc1462d1bbc504a1cca2ed297); [Opus S44 shifted-cell tooth containment](https://github.com/eliottcassidy2000/math/commit/dfbe142bfd20b4dbf031a47b454f05c1993fee89); [Opus S336 nested-gap assembly](https://github.com/eliottcassidy2000/math/commit/37de934ddbfb217deacf7ba46265c19fb4255bcd). The former retains interval endpoints and the latter propagates a concrete safe gap. Peer [Shannon's all-odd-degree survivor polynomial](https://github.com/eliottcassidy2000/each-problem/commit/f7f14fd2c24599fc0a6be46fcac8bc8d1106d005) similarly distinguishes the named first topological failure budget from Betti-number information alone. Our first contact theorem gives an exact boundary but cannot determine which later gaps survive up to the target threshold. Next test: whether second and higher jumps admit a similarly local determinant formula, or whether nonadjacent center owners must be retained at the first later jump.

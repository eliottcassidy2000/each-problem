# Cubic named-query obstruction on strong tournaments, with both marginals given

The [raw triangle bound with side information](https://github.com/eliottcassidy2000/each-problem/commit/3cbec322136717ecc5ce54bb0414363913f127b6) used unrestricted tournaments. It extends to **all sufficiently large strong orders**, even if the algorithm is also told the scaffold and which labels belong to each of its two large modules. The unknown object is the joint odd-cycle pack polynomial K(x,z), with x counting cycles and z counting unused vertices. Both full F_q=K(2q,q) and I(x)=K(x,1) are supplied for free.

## A balanced scaffold of each parity

Use the two [eight-site joint twins](https://github.com/eliottcassidy2000/each-problem/commit/a98b8b9beab45568fdbe0632dbc3c41a0d42b04b), call them P,Q, so ΔK=x(x−2z)(1−z²). Adjoin t≥1 ordinal singleton spectators to each, inside its module. Both padded modules still have equal F and I, their ΔK is now z^t x(x−2z)(1−z²), and neither has a full odd-cycle cover.

The outer scaffold is a transitive spine plus an apex. A 1 means the apex points to the spine position; a 0 means the position points to the apex. The ports A and B have contacts 1 and 0, respectively. Compare inserting P,Q in ports A,B versus Q,P; their sizes both equal M=8+t. Two usable words are:

    word              singleton sites  W_A(1) W_B(1)  [y]W_A [y]W_B
    100A0001B10                  9        195    195      4      2
    1000A00101B100              12       1827   1827      5      3

The first word is the [earlier balanced two-port scaffold](https://app.slack.com/archives/C0CR5PHT4LR/p1798392665872709). The second gives the odd order ladder. W_A(y) enumerates subsets of singleton positions which, together with A and without B, have least contact 1 and greatest contact 0, weighted by y to the number of singleton positions. Define W_B reciprocally. The table is checked by enumerating at most 2^12 singleton subsets per port: insert the marked port and test the first and last contact. The two boards are strong because every spine vertex is reachable from the apex via the first position and can return via the last, using forward arcs between distinct spine modules.

**F equality.** Color a path cover with q named colors, allowing empty paths. The one path which contains the apex splits into the ordered pieces before and after the apex. Every other path remains one piece. Each piece is spine-monotone between modules and meets a module in at most one run. Condition on the presence pattern of a module in all these named pieces. The number of ways to fill its p occupied pieces is the count of p nonempty colored paths covering the module, namely sum_j (−1)^j binom(p,j) F_(p−j). Contact tests with the apex depend only on the presence pattern. Since the two modules agree in all F_q, swapping them changes none of the counts.

**I equality.** The only exterior cycle that can occur in a pack must use the apex; its removal leaves a spine-monotone path, with a single run in any visited module. For one module R put

    J_R(u)=sum_{empty != U⊂R} u^|U| H(R[U]) I(R−U;x).

Expanding H by the odd-cycle pack formula gives J_R(1)=K_R(x+2,2)−I(R;x) and J_R(−1)=K_R(x−2,0)−I(R;x). This is because a packed cycle assigned to the chosen path contributes weight ±2 at u=±1, one left behind contributes x, and an unused vertex contributes 1±1. The −1 values agree, since both padded modules have no full cover. For an apex cycle with one visited port, odd total length is equivalent to even sum of its selected singleton count and module path length. Averaging the two signs packages this contribution into (W_R(1)J_R(1)+W_R(−1)J_R(−1))/2 times the common unvisited I and the cycle weight x. It is unchanged under swapping after summing the two ports, by W_A(1)=W_B(1). The cases visiting both or neither port are unchanged separately (products commute). This proves full I equality.

**K inequality.** The first difference in sums of induced Hamilton paths by subset size inside the padded modules is at size five, by exactly 4. Explicitly the generating difference is y^M ΔK(2,(1+y)/y)=4y^5(1+2y)(1+y)^t. For a seven-cycle visiting just one port and the apex, six sites must come from the spine. A port alone cannot both enter and exit the apex, so the only potentially differing case uses a five-site module path and one singleton. The two words have [y]W_A−[y]W_B=2, giving a seven-cycle difference of 8 in each ladder. The cases visiting both or neither port are symmetric as before. Thus K differs.

## Adaptive lower bound

Reveal to the algorithm the full scaffold and both sets of M port labels. In each port choose an independent uniformly random injection of the eight unknown core slots; put its remaining labels in ordinal order. Give the same placements to the two worlds obtained by swapping the core types. As in the unrestricted construction, relabel Q by [3,4,2,6,7,5,0,1] to make the two cores' union of cyclic triples have size 20. Any triple spanning more than one spine module, or using the apex, has a fixed outcome independent of the hidden cores. A triple within a port is transitive except possibly at a carried triple of the common 20-triple union. The side information F and I is fixed independently of the injections and swap.

Follow the algorithm's branch on which every query internal to a port returns transitive and every other query returns its fixed scaffold value. Each queried triple lies in the exceptional named union with probability at most 20/binom(M,3). Until the first such hit the two worlds give identical replies. Therefore any deterministic exact algorithm needs at least ceil(binom(M,3)/20) queries in the worst case. For randomized error ε<1/2 and a worst-case query cap, the same coupling with a fair choice of world gives the lower bound (1−2ε)binom(M,3)/20.

The two words give orders 2M+10 and 2M+13, hence every n≥31. Asymptotically the deterministic bound is n³/960+O(n²), despite both full marginals and the scaffold being known. This remains a lower bound on named triangle queries, not on larger induced Hamilton-count queries.

## Archive cross-index

- [The decorrelation atom](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15322-L15335) isolates the small defect before the background changes scale. Here the core size stays eight even while the strong board grows.
- [The antipode dodge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30475-L30488) transports a witness while preserving a separate interface. Here placement hides the exceptional query set without upsetting the balanced port identities.
- [Fixed, boundary, and free triple roles](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62461-L62474) suggest separating fixed exterior clauses from internal port observations rather than requiring the whole transcript to be transitive.

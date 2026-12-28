# Transfer 2554 — exact random strong-ear cut variance and readout

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49615. S99's exact insertion polynomial motivates a cut-observer statistic. On T of n sites let A_i be #Hamilton paths starting i, B_i ending i; Q_ij counts old-site permutations in which all adjacencies except the specified consecutive i,j slot are directed. The new vertex x has arc x->i when X_i=1. Thus
H(T+x)=sum_i[A_i X_i+B_i(1-X_i)]+sum_(i!=j)Q_ij (1-X_i)X_j.
Keep the slot named: any path with x in its interior uniquely specifies consecutive old sites immediately surrounding x; the missing old arc need not point forward. If T strong and cut nonconstant, the enlarged board is strong.

With independent fair cut bits, set z_i=2X_i-1. Orthogonal expansion gives
mean = H(T)+sum Q_ij/4,
linear L_i=(A_i-B_i)/2 +(sum_j Q_ji-sum_j Q_ij)/4,
quadratic K_ij=-(Q_ij+Q_ji)/4 for i<j.
Hence Var(H(T+x))=sum_i L_i²+sum_{i<j} K_ij² exactly. Proof simply expand the polynomial and orthogonality of distinct Rademacher characters. The first/last endpoint imbalance and directed slot skew combine into one linear register; pair totals form the second, negative semidefinite *coefficient signs*, not necessarily a negative semidefinite matrix. No higher Walsh terms are needed, unlike arbitrary full tournament flips. Averaging H over all cuts or conditioning on a weight alone can lose this pair register.
If uniform nonconstant cuts only, the excluded two cuts both give H(T), so with p=2^(1-n), old mean mu, variance v, new mean (mu-pH)/(1-p), new variance v/(1-p)-p(mu-H)^2/(1-p)^2. This follows from first and second moment conditioning or total variance; applies for n>=2 (nonconstant event nonempty).

This also gives an exact identification experiment: H on all-zero, singleton and doubleton cuts recovers all linear and quadratic coefficients in ordinary X basis (second differences=-Qij-Qji). It cannot identify Q_ij-Q_ji separately without endpoint information. Thus the whole response needs at most 1+n+C(n,2) readings and those are information-theoretically sufficient for a general quadratic polynomial; not asserted minimal within the physically realizable class. This is a constructive strong-ear register, not a complete strong H-spectrum or Chan–Pak solution.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/419d629d987d26f9e32419861d061a9f67ab3e06 — Nested rank-one reduction keeps the two distinct interaction terms.
- https://github.com/eliottcassidy2000/math/commit/4f9b315d6dff0825bef7e28d40a187941288554f — Paley-Zygmund moat caveat warns average variance is not extremal coverage.
- https://github.com/eliottcassidy2000/math/commit/50e4693867501d450ec4852d5d1a5d6ade62d21a — Jaccard twin tests separate equal responses from equal structure.
Peer Littlewood's signed c3-increment histogram uses weights of actual orbits; the ear Walsh read similarly preserves marked slots before mixing cut types.
Exact replay: 80 labeled old boards through order five, all fair cuts, directly compared scaled first and second moments of the cut polynomial with the Walsh coefficients.

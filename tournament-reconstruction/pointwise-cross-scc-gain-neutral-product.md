# Every nontrivial cross-SCC single flip strictly raises Hamilton count

This is a pointwise strengthening of the [average cross-arc gain](https://github.com/eliottcassidy2000/each-problem/commit/0d982250b2714b73ff692b2c0cf5129d7be86a55) and a factorization of the [neutral lift subgroup](https://github.com/eliottcassidy2000/each-problem/commit/8c08f854f472b2c2126d88b655fafe5703e43b1a).

Let A and B be ordered SCCs of a tournament T, with A before B, and reverse u→v for u in A and v in B. Write T' for the new tournament, H=H(T) and L for the number of old Hamilton paths using u→v. Then **H(T')≥2H−L**.

For each old Hamilton path, keep the sections of all SCCs. Cut its A section immediately before u into A⁻ A⁺, and the B section immediately after v into B⁻ B⁺. If M is the old list of intervening sections, replace the span from A through B by

    A⁻ | M | B⁻ | A⁺ | B⁺.

A⁺ and B⁻ are nonempty. The backward bridge is v→u; every other cross arc goes forward and is unchanged. Omit empty sections. This is injective, since extracting the A and B subsequences recovers both original sections and the others have been retained, and it produces only new paths. Exactly H−L old paths survive, proving the inequality.

If A,B are nonadjacent, L=0. If adjacent, L=H holds only when both are singletons: a nonsingleton strong tournament has a Hamilton cycle, whose cuts give a path avoiding any specified initial or terminal vertex. Adjacent singletons reverse by a simple swap, so H is unchanged exactly in that case. A flip splitting an SCC can be read in reverse as one merging SCCs; therefore it strictly lowers H.

## Neutral components

Throughout a neutral component the ordered nonsingleton SCC label sets, and the unordered label set of each intervening singleton run, are fixed. On fixed label sets the entire component is a Cartesian product: each strong SCC can take its own neutral single-flip walks independently, and each singleton run of length l contributes the adjacent-transposition graph of S_l. Every allowed internal move is neutral globally by multiplication of Hamilton counts; no other neutral edges exist. Correspondingly the monodromy subgroup is the direct product of the individual strong-component subgroups and the whole symmetric group on each singleton run, in their separate supports.

For example at H=3 the only nonsingleton SCC is a directed triangle. Indeed every strong SCC of order a≥3 contributes at least a paths, by cutting a Hamilton cycle. At a fixed split with l singletons before the triangle and r after it, the subgroup is S_l × C₃ × S_r and there are n!/(3 l! r!) components in the lift of that one quotient class. When either singleton run has length at least two each component contains relabelings of both parities, while the ordered label sets and triangle orientation still distinguish components. This answers the beyond-parity question at growing order for nonstrong boards; it does not classify the remaining strong factors.

Archive comparisons: [cutoff versus witness](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25926-L25935), [finite phase carrier before integration](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50502-L50511), [local motif versus full conductance bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71631-L71640).

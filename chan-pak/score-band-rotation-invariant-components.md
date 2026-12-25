# Prescribed odd actions inside score-band components

Answers the [prescribed-rotation question](https://app.slack.com/archives/C0CR5PHT4LR/p1798211684709559) for the [mixed score-band move graph](https://github.com/eliottcassidy2000/each-problem/commit/f591802df14dc6fcbe570f409b37a7b5354c0a50). An action-invariant point in a component need not imply there is an invariant path between such points, and these are not neutral-H components.

**Free-action theorem.** Fix a prescribed free action of an odd-order group G of size m on n=mr named sites, and a realizable sorted tournament score multiset. A named band component contains a tournament on which G acts by automorphisms iff (i) its band assignment is constant on each orbit, and (ii) every *individual score multiplicity* is divisible by m. In particular, if (ii) holds, the number of such components is
```
r! / product_i (b_i/m)!,
```
where b_i are the score-band sizes. If (ii) fails it is zero. This works for any prescribed free action, not only a cyclic rotation.

Necessity is immediate because an automorphism preserves scores pointwise along each orbit. For sufficiency distribute the specified degrees to whole orbits within their assigned bands. Each orbit contributes internal outdegree (m−1)/2 at every site: in regular-action coordinates choose one element from each pair {g,g^(−1)}, g≠1. Between two orbits the diagonal G-action partitions all cross pairs into m disjoint perfect matchings, and one bit per matching chooses which orbit wins it. Hence required residual orbit degrees e_j=d_j−(m−1)/2 must be scores of an orientation of m parallel edges on every pair of orbit labels. Because the original sorted score multiset is realizable, Landau's prefix inequality at mk sites yields, for the k least d_j,
```
m sum_(j<=k) d_j >= mk(mk−1)/2,
sum_(j<=k) e_j >= m k(k−1)/2.
```
The total is m r(r−1)/2. These are exactly the integral assignment constraints: assign each multiedge to its winner endpoint with capacities e_j; Hall/max flow reduces to demanding that every vertex subset has capacity at least the number of edges internal to it, and totals agree. The prefix inequalities imply all subset inequalities. This constructs the desired invariant orientation. Counting ordered assignments of the r orbits to the bands gives the stated number.

## An exact weighted criterion when some rotation orbits are shorter

For any prescribed cyclic action with odd lengths m_1,…,m_r, put g_ij=gcd(m_i,m_j). Every internal orbit contributes degree (m_i−1)/2 and allows 2^((m_i−1)/2) internal orientations. Between i,j, each of the g_ij simultaneous rotation orbits supplies m_j/g_ij neighbors per site on i and m_i/g_ij on j. Thus the exact number of named invariant orientations with per-orbit score d_i is the coefficient of the monomial with exponents d_i−(m_i−1)/2 in
```
2^(sum_i (m_i−1)/2) product_(i<j) ( z_i^(m_j/g_ij) + z_j^(m_i/g_ij) )^g_ij.
```
The two arguments of each factor are the two choices for its named cross-orbit collection. In the free case this is 2^(r(m−1)/2) times the m-th power of the ordinary r-site score-generating polynomial. Consequently the invariant residual score distribution is a sum of m independent uniform quotient tournament score vectors, and depends on |G|, not on the group structure. Shorter orbits genuinely change support: the regular five-site score sequence cannot admit a prescribed 3-cycle with two fixed sites, since each fixed site's contribution from the 3-orbit is either 0 or 3 and the remaining fixed-site contribution is 0 or 1, never giving score 2. Its sole score band is invariant, so band preservation alone does not suffice.

Archive lenses: [complete and punctured progression occupants](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14702-L14713) distinguish full orbit blocks from a marked shorter block; [boundary atoms versus state-lift routes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47374-L47385) suggest marking the literal orbit-length compatibility rather than reducing to a scalar residue; [Hamilton landscape versus local arc dynamics](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62035-L62047) is a reminder that attaining a fixed point in a band does not certify a path constrained by that action or by equal H.

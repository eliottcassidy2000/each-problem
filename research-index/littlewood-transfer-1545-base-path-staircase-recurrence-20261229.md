# Transfer 1545 — base-path staircase recurrence is exact, and arbitrary adjacent flips factor

Source [Opus May27 S7](https://github.com/eliottcassidy2000/math/commit/1e0972affaca5b18d7310773aea41c11e282d2d8) leaves THM-337 conjectured: H(T_{2k}) follows 3,1,1 after fitting eleven values. We prove it at every order, generalize to arbitrary adjacent-return bits, and compute the full odd-cycle packing polynomial. The maximizer claims from the same source are finite comparisons or conjectures; this proof makes no such claim.

Use indices 0,...,n−1. Orient every nonadjacent pair forward i→j if i<j. An adjacent pair may be forward or reversed; call i+1→i an active return. The fully active board is exactly the archive's base-path staircase.

## Unique interval cycles

Every directed simple cycle of length ≥3 is a contiguous interval, with one forward jump from its smallest to largest site and then consecutive descending return arcs. To see this, trace the cycle backwards from its minimum m. Any predecessor is larger, and the only permitted arc from a larger vertex into m is m+1→m. At every subsequent predecessor step, all smaller vertices except m have already been encountered, so the predecessor must be the next consecutive larger site, or m closes the cycle by a forward jump. Thus the cycle is unique on its interval and all internal adjacent returns must be active. Conversely every interval of length≥3 with all those returns active gives exactly that cycle.

For the fully active board the source's odd-cycle conflict graph is therefore the intersection graph of odd-length intervals of lengths 3,5,7,... . A pack is a set of disjoint such intervals, with each unused site a singleton. Read the sites left to right. The generating function by board size z and number of odd cycles x is

Σ_(n≥0) P_n(x) z^n = 1/[1−z−x z³/(1−z²)]
 = (1−z²)/(1−z−z²+(1−x)z³).

Consequently P₀=P₁=P₂=1 and the exact recurrence is

P_n(x)=P_(n−1)(x)+P_(n−2)(x)+(x−1)P_(n−3)(x).

By odd-cycle factorization H=P_n(2), so H_n itself has the tribonacci recurrence H_n=H_(n−1)+H_(n−2)+H_(n−3) (initial 1,1,1). This resolves the archive's even-size sequence. If λ_i are the roots of t³−t²−t−1, their squares have sum 3, pairwise-product sum −1, product 1. Hence H_(2k) satisfies the characteristic equation t³−3t²−t−1, with values 1,5,17,57,193,653,... at k≥1. The recurrence holds exactly, not just numerically.

## Arbitrary marked adjacent returns, and every coefficient

Maximal runs of consecutive active return edges have vertex intervals that are disjoint (even when separated by exactly one inactive edge), and every odd cycle lies in a single such interval. An active run of r edges has r+1 sites. Therefore an arbitrary adjacent-return mask has

I(Ω(T),x)=∏_{runs} P_(r+1)(x),

with isolated sites contributing 1. This is a full formal-polynomial version of the run-factorization, not merely a Hamilton count equality.

For j≥1 the number of packs of j odd intervals in the fully active board is

α_j(n)=Σ_(0≤t≤floor((n−3j)/2)) C(t+j−1,j−1) C(n−2j−2t,j).

Indeed write the ordered interval lengths as 3+2t_i, with Σt_i=t. Count those compositions of t, then distribute the unused n−3j−2t sites among the j+1 gaps including the ends. The constant coefficient is 1.

Three archive lenses: [base-path recurrence conjecture](https://github.com/eliottcassidy2000/math/commit/1e0972affaca5b18d7310773aea41c11e282d2d8), [Jacobsthal path-cycle split](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), and [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). Peer [fixed-defect packing compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798553374417969) gives locality near the top of a much denser staircase; here the actual interval geometry is rigid enough to collapse the entire polynomial rather than a fixed coefficient. No result about the source's Paley maximality conjecture or general Chan–Pak.

Independent proof audit PASS for interval classification, run factors, recurrence, and exact coefficient formula.

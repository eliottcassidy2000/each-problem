# S565 transfer: no pair walk needed, and involution fixed-point phase transition

Actual source [S565 commit and mechanical monodromy engine](https://github.com/eliottcassidy2000/math/commit/a383a0de313df74cdb9d5bc044357efc34444e73). It distinguishes ordinary and anti-fixed colour choices. Here is a direct cycle-length formula, plus sharp conditional fixed-point modes showing why the tournament pair gauge does not extend unchanged to digraphs.

Let C be the number of colours on an unordered vertex pair equipped with an orientation chart; endpoint swap acts by an involution with F fixed colours. Thus C,F=(2,0),(3,1),(4,2) for tournaments, oriented graphs, and digraphs, respectively. For an anti-automorphism the global converse involution is the same colour involution as endpoint swap.

## Closed cycle-type exponents
For permutation cycles of lengths a_i, between different cycles i,j there are gcd(a_i,a_j) pair orbits of length lcm(a_i,a_j), with no endpoint swap on return. Within a cycle a, each unoriented cyclic-distance class d<a/2 is one orbit of length a, again with no endpoint swap; if a is even, distance a/2 is one orbit of length a/2, which swaps endpoints on return.
Let P=sum_i floor(a_i/2)+sum_(i<j) gcd(a_i,a_j) be the total orbit number. The ordinary fixed count is C^(P-E)F^E with E the number of even cycles. The anti-fixed count is C^(P-H)F^H, where
    H = sum_(i: a_i odd) (a_i-1)/2
        + #{i: 4 divides a_i}
        + sum_(i<j: both a_i,a_j odd) gcd(a_i,a_j).
Indeed among the ordinary within-cycle orbits the anti action adds a swap if the orbit length is odd, while the antipodal orbit of an even cycle has net swap iff a_i/2 is even. This gives the full source engine by evaluation of the abstract partition, no orbit-walk permutation storage necessary. At F=0 it recovers all-odd types for ordinary tournaments and the 2 mod4 cycles plus at most one fixed point for anti tournaments.

The same formula is multivariate: if colour weights are invariant under the involution, replace C by the inventory C(z^L) and F by the fixed-colour inventory F(z^L) in each length-L orbit factor; the result records literal edge totals. Independent loop colours contribute one factor per vertex cycle: in the ordinary case the full loop inventory, in the anti case the fixed loop inventory for odd cycle length and full inventory for even length (argument z^L). More generally commuting global and endpoint colour involutions use their product on each orbit, so the orbit's return monodromy is still determined by the two parity bits.

## Exact involution-sector phase diagram
In the anti-Burnside sum restrict to involutions, with t fixed vertices and m=(n-t)/2 transpositions. For tournaments F=0 forces t<=1. For oriented graphs and digraphs the type's exact contribution is
    W_n(t)=C^((n^2-t^2)/4) F^(t(t-1)/2)/(2^m m! t!),
because between fixed vertices only fixed colours are allowed, while every other orbit uses all C. For eligible t in {n mod2, n mod2+2,...,n},
    W_n(t+2)/W_n(t) = (F/C)(F^2/C)^t * (n-t)/((t+1)(t+2)).
For both non-tournament families this ratio is strictly decreasing with t, so the exact mode is the least eligible t where the ratio is <=1 (with both adjacent modes included if equality holds).

* Oriented graphs (C,F)=(3,1): the ratio is (n-t)/(3^(t+1)(t+1)(t+2)). The mode equals log_3(n)-2 log_3(log_3 n)+O(1). This follows directly from the crossing equation and t=Theta(log n). The width is uniformly tight: successive ratios fall by at least a factor 3, giving geometric-in-square tails about the mode.
* Digraphs (C,F)=(4,2): the ratio is (n-t)/(2(t+1)(t+2)). The mode is the least eligible t at least (-7+sqrt(8n+17))/4, bounded below by the least eligible value; for n large this is sqrt(n/2)+O(1). In this critical case the quadratic colour penalties cancel exactly, leaving a vertex-fixed-point factorial competition.

The ratio identifies distinct scaling regimes of the *involution sector*, not of all anti permutations or all individual self-converse graphs. In the group-coset interpretation, a uniformly chosen unlabelled self-converse graph with uniformly chosen anti-automorphism has a cycle type distribution proportional to the anti-Burnside contributions (each graph contributes n! labeled graph/anti-map pairs). Conditioning its anti map to be involutive therefore gives exactly these W distributions. The total mass of the sector would need a separate estimate.

Example: direct evaluation at n=1000 gives modes t=4 for oriented and t=22 for digraph; verify by the neighbouring ratios. This is a phase transition between logarithmic and square-root fixed-vertex scales, rather than the tournament's one-fixed-point bound.

Three archive lenses: [degree/complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4), [marked boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). The [S561 tournament pair gauge](https://github.com/eliottcassidy2000/each-problem/commit/971d8b149c91fe97cef00043280dfc6ccf698a50) relies on F=0 and odd automorphism groups; this is precisely the structural boundary where that gauge stops applying.

Independent replay of all 507 cycle types at orders 1 through 14 confirms P, E and H against literal unordered-pair orbit walks (return length and endpoint swap checked separately).

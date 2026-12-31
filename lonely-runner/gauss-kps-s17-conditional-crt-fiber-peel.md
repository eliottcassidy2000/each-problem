# KPS S17 transfer: conditional CRT fiber peeling and the exact gcd tariff

Source: [KPS S17](https://github.com/eliottcassidy2000/math/commit/6d0e075136cb5079c6ef95850b57f1e515561ea0), especially the actual cluster-gcd ladder draft. Retain the source's citation-dependent existence of a safe time for a smaller core; the following improvement is purely conditional on such a time and independent of the runner-count theorem.

## Exact discrete ladder

For a fixed core T with d=gcd(T)>0, suppose t0 is already safe at target 0<h<1/2. At every t_j=t0+j/d, j modulo d, the core remains safe. For each spectator w_i, let g_i=gcd(d,w_i), q_i=d/g_i. Its phase on the grid has order q_i. A strict open bad arc of length 2h meets a uniform q_i-point circle in at most ceil(2h q_i) points: unwrap starting at the arc's left endpoint and note that k points imply k-1 spacings of 1/q_i strictly less than 2h. Therefore the exact upper count is g_i ceil(2h q_i). It is attainable for suitable phase translation.

If every lift is blocked, necessarily
1 <= sum_i ceil(2h q_i)/q_i.
In particular for c spectators and h=2/25, c<=6,
(25-4c)d < 25 sum_i g_i <= 25 sum_i |w_i|.
This halves the old factor 50 (the old proof lost one extra endpoint when cutting the circular interval) and uses actual gcds rather than spectator magnitudes. The inequality is strict because ceil x < x+1 for all x. The stated source's floating seven-cluster with S={1,2,3,4,5} now requires d<75 rather than d<=150.

## Conditional block peeling

Let R be any remaining bank of spectator orders q_i dividing d. For any nonempty block B subset R, define
L=lcm(q_i : i in R minus B) (empty lcm=1), e_i=q_i/gcd(q_i,L), i in B.
If sum_{i in B} ceil(2h e_i)/e_i < 1, then every lift satisfying R minus B can be changed to one satisfying all R, without changing ANY phase of R minus B or the core.

Proof: fix the lift j0 of a satisfying point and restrict to j=j0+Lk modulo d. Every outside phase stays fixed; each inside phase is a uniform e_i-point circle, repeated exactly (d/L)/e_i times. The exact discrete count above bounds its bad fraction by ceil(2h e_i)/e_i. The strict sum inequality leaves a good k. This gives a deterministic recursive compiler: repeatedly delete any block satisfying the inequality, and lift in reverse order from the empty bank. It never assumes independent spectators.

In particular for h<=1/4, a singleton w_i is always peelable if q_i does not divide lcm of the other remaining orders. Indeed e_i>=2 and ceil(2h e_i)<=ceil(e_i/2)<e_i. Failure of this single-order compiler on a nonempty reduced bank therefore requires every prime power occurring at the largest exponent to occur in at least two orders. More generally failure of a block-peel certificate leaves a residual where EVERY nonempty block fails its own conditional tariff. This obstruction is necessary for an actual no-safe-lift bank, not sufficient.

## Prime-power chain, unbounded spectator count

If d=p^a and the spectator orders are distinct powers p^{b_i}>1, the largest order always peels. Induction clears every spectator, with no bound on their number. More generally descending through layers of equal order p^b, with multiplicity s and next retained exponent b'<b (or zero when none remain), the entire top layer peels whenever
s ceil(2h p^{b-b'}) < p^{b-b'}.
This is independent of how the unit multipliers of the speeds are chosen.

Example d=256, spectator orders 2,4,8,16,32,64,128,256, target 2/25. The ordinary global union bound is already >1, but every singleton descending layer peels (every conditional order is 2). Given any core-safe phase, one free binary choice at each reconstruction stage makes each new spectator safe. For any number of distinct prime-power orders the same argument applies; the six-spectator barrier was a scalar union-bound limit, not a structural limit.

For comparison, on general composite d a set of distinct orders need not peel: e.g. orders 6,10,15 each divide the lcm of the others. This is a meaningful joint obstruction, analogous to a triangle cycle in the incidence hypergraph; this example does not claim those orders actually block.

Exact arithmetic sanity check: for d=2..40, each pair of nontrivial divisors q,L with q/gcd(q,L)>1, t0=t/25, t=0..24, and every residue class j0 mod L, tested the explicit single-spectator w=d/q at target 2/25. All 34,125 cases admitted a safe lift congruent to j0 mod L; proof above covers arbitrary phases and units.

## Connections and limits

- [Shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): every repaired block leaves the actual outside phase unchanged.
- [Adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51): the private valuation depth b-b' is the live resource, not the total conductor.
- [First return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): a residual must survive every local peel, not merely possess high total bad mass.

The peer [five-tick menu result](https://github.com/eliottcassidy2000/each-problem/commit/3401b178249d1cc071695c51beb80656892fe237) minimizes a common witness bank; here the object is instead the conditional extension of a named phase after a subset is fixed. No universal LRC or general tight-locus rigidity is proved.

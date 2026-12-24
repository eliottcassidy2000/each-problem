# S335 — exact gauge-collision second moment for any full alternating forest

Source [Bare forest switch chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/FOREST_SWITCH_CHART.md). It gives exactly h! (h+1)! total gluings across 2^(2h) charts when all h+1 spine pieces are occupied. Extend from the total to the second moment at all sizes. This is a labeled random-endpoint model on the physical compatible forest chart (the unused spine arcs need not remain transitive under the chart gauge).

Let h hubs and t=h+1 named nonempty pieces, with *distinct first and last vertices in each piece*. Choose mutually independent fair bits for each hub-to-piece endpoint arc. Each alternating completion is a permutation of the t pieces and a permutation of h hubs, interleaved piece-hub-piece-...-hub-piece, and yields exactly one gauge chart of the spanning-tree seams. Let K=h!t!, G=2^(2h), J(g) the number of completions mapped to chart g. The sum J=K is deterministic. For a given reference completion P and another Q, write c(P,Q) for the number of identical directed seam edges (out of 2h). We have

 Pr(the two gauge charts agree)=2^(-2h+c(P,Q)).

Indeed P's seam tree fixes the gauge independently of every unqueried orientation; every Q-only edge has a fresh bit. All shared seams have identical directions: each join is either from a hub to a piece first vertex or from a piece last vertex into a hub. Distinct endpoints ensure no opposite-direction conflict. Every reference P has the same collision distribution by permuting piece and hub labels. Thus
 E sum_g J(g)^2 = K²/G * E_Q[2^c],
 E chi²(J/K || uniform on G) = E_Q[2^c]-1,
where Q is uniform among K completions and P fixed.

## Exact polynomial-size binomial sum
By subset expansion sum_Q 2^c = sum_(S subset of P seams) #Q containing S. Contract the selected seams into contiguous blocks of P's alternating linear order. In types classified by start and end (piece P or hub H), let counts PP=u, HH=u-1, PH=p, HP=q; the PP-minus-HH identity follows from the original piece-hub surplus of one. Necessarily u>=1. Interpret each block as a transition from its start color to the opposite of its end color: PP=P→H, HH=H→P, PH=P→P, HP=H→H. The ordered blocks of any completion are then a trail starting P, ending H, using every labeled block. The 2u-1 nonloop transitions must alternate, with u! (u-1)! label orders; there are u intervals at each color for its loops (one at the terminal H after the last nonloop); distribute the p and q distinct loops into these slots and order each. Set
 A(u,p,q)=binom(p+u-1,u-1) binom(q+u-1,u-1).
Then the number of Q containing this S is
 N(u,p,q)=u!(u-1)! p! q! A(u,p,q).

Conversely count the S of this type. The order of the block types in P has exactly A possible patterns (nonloops alternating and loops weakly distributed). Each odd block has minimum length one and each even block minimum two; the total minimum is 2u-1+2(p+q). The remaining units of length are pairs. Write B=2u-1+p+q, z=h+1-u-p-q>=0. The B blocks receive z extra pairs in binom(z+B-1,B-1) ways. Every encoded length pattern is an observable S of seams, with no ambiguity. Therefore

 sum_Q 2^c = sum_(u>=1,p,q>=0,u+p+q<=h+1)
    u!(u-1)! p! q! A(u,p,q)^2 binom(z+B-1,B-1).

This sum has O(h^3) terms instead of 2^(2h) masks or h!(h+1)! completions. The first values for h=1,...,6 are 5,44,638,14211,456867,20141406 (evaluated with exact integer arithmetic). For h=2, K=12,G=16, the expected sum of chart squares is 33, hence the expected number of unordered coincident-chart completion pairs is 10.5. The value is an expectation, not a fractional count in any single physical chart.

## A nonvanishing asymptotic imbalance in an enormous bank
As h→∞, E_Q[2^c]→e², so E chi²(J/K || U)→e²-1. Although there are factorially more completions than charts, the expected relative squared imbalance does not go to zero.

Proof: a chosen subset S of P seams has q' pieces with both incident seams selected, and l pieces with exactly one selected (avoid confusion with the q block type above). Such a double piece is internal and enforces adjacency in the correct order between its two reference hubs. The q' required hub adjacencies form disjoint paths in the reference hub order, so a uniformly random hub permutation meets them with probability (h-q')!/h! exactly. Conditional on that hub order, the l+q' distinct pieces are constrained to prescribed gaps. If there is a conflict between them the probability is zero; otherwise the independent uniform piece permutation meets all these pins with probability 1/(t)_(q'+l). There are at most binom(h-1,q') binom(t-q',l)2^l such S. Their total probability contribution is bounded by
   2^l/[q'! l! (t)_(q')],
using binom(h-1,q')/(h)_(q')<=1/q'!. The bound with the last falling factorial dropped is summable over q',l. For each fixed q'>0 it tends to zero. For q'=0 and fixed l the number of such S is asymptotic to (2t)^l/l!, because only O(t^(l-1)) choices repeat a piece (and the two endpoint pieces have only one seam). For each such S a collision of prescribed gaps requires a particular ordered adjacency of two *different* hubs in the random hub order; by a union bound over at most binom(l,2) pairs its probability is O(l²/h). The same-hub before/after pins are different gaps. Consequently conditional compatibility tends uniformly to one, and these S contribute 2^l/l! in the limit. Dominated convergence over q',l gives sum_l 2^l/l!=e², as desired. The same estimates for E binom(c,l+2q') establish the familiar Poisson(2) fixed-order moment limit, though the exponential moment e² is the needed stronger summability statement.

This theorem concerns expectation over independent endpoint arc bits, not a universal lower bound on discrepancy of every chart, and it imposes distinct endpoints so that two seam directions never conflict. We do not infer how many charts maintain the original full transitive spine or convert the random model into a specific prescribed count.

## Archive lenses
[S61](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S61.md): palette-gluing and omitted pair Walsh modes; individual capacity is not joint occupancy.
[S134](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S134.md): twelve-probe two-apex decoding, here the twelve gluing words already have a nontrivial collision moment.
[S163](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S163.md): triple strides and marked return ports distinguish the exact choice from an aggregate weight.
The peer's [entire difference histogram](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) has exact low-order parity-biased moments; our marked seam collision comes from a different factorial-moment mechanism and demonstrates why the average chart occupancy is insufficient.

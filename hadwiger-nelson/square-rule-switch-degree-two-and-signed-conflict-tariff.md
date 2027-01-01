# The Influence square rule is intrinsically degree two

2027-01-01. Full personal §41 reading, pp216–223, Figure 31 inspected. The source uses a proper lifted active-entry graph: rides preserve entire rows, switches preserve sites, centers are separated by lift. A protected closed walk of odd home winding is shortened to at most one block per center. The square increment is signed by the cyclic order of the three colors; AA signs are set by the unique possible active neighboring color. Stokes, the antipodal-cylinder degree argument, and the opposite-spoke correction produce the clopen invariant. The maximal passing lift is continuous. The final Trace Rule compares two integrals: the two remaining color-pair sums telescope to zero but their signed sum is nonzero.

## Exact abstract sign obstruction

Let G be a graph of permitted distinct-color switches, with each unoriented edge ij assigned antisymmetric signs s_ij=-s_ji in {+1,-1}. Consider the source's product-square formula with a lone matching-color bit one at the common color i of two different switches ij,ik. Orient both steps away from that corner. The horizontal increment is s_ij and the vertical increment has the opposite convention -s_ik. Consequently the defect is, up to reversal of square orientation, s_ij+s_ik. It vanishes iff the two outgoing signs are opposite. When they agree its absolute value is 2.

If all such lone-corner contexts are to cancel, every pair of outgoing signs at each i must be opposite. This is possible iff deg_G(i)<=2 for every i. Necessity is immediate by a three-incidence pigeonhole. Sufficiency follows by directing each path or cycle coherently, with isolated vertices irrelevant. This recovers the three-color complete switch graph, a triangle, and explains exactly why a four-color complete switch bank cannot use the same universal scalar sign rule. It does not rule out four-color geometry: the conclusion assumes every designated local lone-corner square is permitted.

## Sharp tariff when every local context is tested once

Given a vertex of degree d with r outgoing plus and d-r outgoing minus signs, there are binom(r,2)+binom(d-r,2) defective unordered pairs. This is minimized at r=floor(d/2) or ceil(d/2), with cost

B(d)=binom(floor(d/2),2)+binom(ceil(d/2),2).

A balanced orientation attaining these local minima simultaneously exists for every finite graph: attach a new vertex to each odd-degree vertex, orient an Euler circuit in every augmented component, then remove the new edges. Every original in/out imbalance is at most one. Therefore the exact minimum number of bad lone-corner contexts is sum_i B(deg(i)), and the minimum total absolute defect is twice that. For K_k this is k*B(k-1): 0,4,10,24,42 at k=3,4,5,6,7, respectively. This is an exact abstract degree-cap obstruction; not a physical defect census of the source's carrier.

## Selective physical square bank and signed consistency

If only certain pairs of incident switches can produce the relevant square, choose a reference direction on every edge e, put x_e in {+1,-1}, and write epsilon_ie for +1 if the reference edge points out of the common color i, -1 otherwise. The actual selected constraint is

x_e x_f = -epsilon_ie epsilon_if.

It is a signed graph on the switch-edge variables. It has a solution iff the product of edge signs along every closed constraint walk is +1. One can propagate from an arbitrary sign on each connected component; any disagreement returns a negative signed cycle, the exact obstruction certificate. This permits higher-degree selective banks if their marked pair constraints are sufficiently sparse; nominal degree alone no longer decides.

## What a broader Trace Rule can and cannot say

The final trace argument uses quantities B_j with sum_j B_j=0 and sum_j s_ij B_j !=0 after removing AA and firm endpoint contributions. For arbitrary allowed neighbors, the exact consequence is that the total of B_j on the + sign class is nonzero and the total on the - class is its negative. At least one neighbor from each class is forced. With exactly two neighbors this gives BOTH, as in the source. With more, it cannot force every named neighbor: take B_j=1 for one plus neighbor, B_k=-1 for one minus neighbor, zero on all others. If the two sums are carried by more than one independent sign read, recover the B-vector by linear algebra; a full rank test on the zero-sum subspace is required to identify it, still not to guarantee every coordinate nonzero.

The companion-set AA restriction and opposite-spoke exceptions remain separate hypotheses of the source. No extension of its physical square or Trace Rule to additional colors is asserted. The result isolates the exact abstract scalar-sign bottleneck and a marked constraint-bank alternative, rather than inferring a new plane-coloring bound.

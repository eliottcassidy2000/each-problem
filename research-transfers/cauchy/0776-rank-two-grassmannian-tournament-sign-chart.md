# Transfer 776 — Which actual tournament signs come from rank-two Grassmannian charts?

Source opus:2026-03-16:S90br: https://github.com/eliottcassidy2000/math/commit/83059af07a85c68df8e53623a20a662485ecd695. The archive juxtaposes ordered Plücker signs, the positive Grassmannian, and Hamilton parity. We make the rank-two part exact. A general tournament sign pattern is not automatically a Grassmannian point; Rédei applies to every tournament and therefore does not impose the needed realizability constraint. No physical scattering-amplitude assertion is made.

## Theorem
For a tournament T on n labeled vertices, the following are equivalent:
1. There are noncollinear-on-pairs real vectors v_i in R² with i→j iff det(v_i,v_j)>0.
2. T can be transformed into a transitive tournament by switching (reverse every edge across a vertex cut).
3. For any chosen vertex r, uniquely switch the incident pattern so that r is a source; the remaining tournament is transitive.
4. No induced four-card is a directed triangle together with a source or sink.

Consequently exactly (n-1)! 2^(n-1) of the 2^binom(n,2) labeled tournaments are realizable as strict rank-two Plücker signs. The first obstruction is order four (48 of 64 realizable); at five and six the counts are 384 and 3840. The fraction tends to zero rapidly; thus an unrestricted tournament cannot be passed into the rank-two positive chart without checking the physical signs.

Proof: for (1) choose a linear functional nonzero on all vectors. Flip signs of those with negative value so that all vectors lie in the same open half-plane. Their distinct angular order makes every determinant positive in that order, giving (2). Conversely for a transitive order use vectors (1,t_i) with strictly increasing t_i and implement the prescribed cut switch by multiplying vectors by -1. This realizes (1).

If transitive order was chosen, normalize any root r to a source by switching all preceding vertices; the result is the cyclically rotated total order starting at r (with later vertices followed by preceding ones). Moreover switching is a group action and the root normalization is unique modulo switching all vertices, so this proves (3) for every switching-transitive T. The converse is immediate.

In a root-source chart, failure of transitivity is exactly a directed triangle among the other vertices, i.e. a source plus triangle four-card. The family consisting of source or sink plus directed triangle is closed under switching one vertex: switching the source gives a sink; switching one triangle vertex gives a sink at another vertex with the remaining triangle directed (converse handles the sink case). Since switches generate the action, these forbidden four-cards remain forbidden under every cut switch. Therefore (3) and (4) are equivalent. For counting, each root-source transitive chart has (n-1)! orders, and each chart has 2^(n-1) distinct inverse switches, distinguishable by their root arcs. This counts without overlap.

## Named observer and correction
For a fixed root r, the exact number of triangle defects after source normalization is the number of forbidden four-cards containing r. To see this, any such card remains forbidden after switching and in a normalized chart r is necessarily its source; conversely every cyclic triple in the chart gives that card. If root arcs cannot be changed, the minimum number of arc repairs to reach a rank-two chart equals the minimum feedback-arc deletion count (equivalently minimum disagreements from a total order) of that normalized chart. Indeed every admissible repair leaves the normalization switch fixed and must make the other arcs transitive, and every such repair gives a realization. This is a precise marked version of the rank restriction.

Neither H(T) nor score multiset together determine realizability. At order five, encode arcs (i,j), i<j, in lexicographic order, bit 1 meaning i→j. Masks 8 and 10 both have H=9 and sorted scores (1,1,2,3,3). Mask 8 is rank-two realizable, mask 10 is not. Order four has no such mixed (H,score) bucket; five is first. This gives a literal distinction between the Grassmannian sign register and the usual Hamilton volume read.

Replay: all 33,867 labeled tournaments of orders 1..6 (sum of 2^binom(n,2)) tested by root-source switching and the forbidden-four-card condition; exact counts [[1,1],[2,2],[3,8],[4,48],[5,384],[6,3840]]. Independent endpoint-subset dynamic programming for H verifies mixed-score/H pairs [{"n":4,"mixed":null},{"n":5,"mixed":{"m":10,"good":false,"prev":{"m":8,"good":true},"key":"9;1,1,2,3,3"}},{"n":6,"mixed":{"m":83,"good":false,"prev":{"m":16,"good":true},"key":"17;1,1,2,3,4,4"}}]. The equivalence and family count hold at all orders by the proof.

Three archive lenses: [Farey products versus forbidden minors](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48144-L48150) distinguishes counts from sign-minors; [rigid stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) suggests the total-order positive chart; [tournament/even graph switching](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) keeps the actual cut. Peer [six-deck/fifth-order collision](https://github.com/eliottcassidy2000/each-problem/commit/1aee4cbe142d43d0aa1d9bc8cad75a648f873281) supplies a different example of a scalar read failing to recover a physical combinatorial structure.

This proves the exact rank-two sign realizability frontier, not a characterization for higher Grassmannian rank, an amplituhedron computation, or Chan–Pak.

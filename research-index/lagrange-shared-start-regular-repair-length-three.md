# A shared start forces a length-three regular repair

For a regular odd tournament T, protect any arc set H and complement every other arc. At vertex v the new outdegree error is b(v)=out_H(v)−in_H(v). Direct each available repair arc in its current direction and give it capacity one and cost one. Repair is exactly integral min-cost flow with divergence b. Feasibility is automatic because reversing all free arcs restores T. But shared starts cannot in general be handled by direct and two-edge repairs alone, even with just three protected arcs of length one.

## A sharp 11-vertex example

Let the vertices be s, a cyclic triple U={u1,u2,u3}, a pair W={w1,w2}, a cyclic triple L={l1,l2,l3}, and a pair M={m1,m2}. Orient w1→w2 and m1→m2. Across the blocks use:
```
U,W→s→L,M
W→U,  U→L,  L→W,  L→M,  M→U
M→W except w2→m1.
```
All scores are five: the U and L scores follow from their cycles; w1,w2 win against U and s, with one extra win each; each M wins against U and two of the remaining sites. Protect only s→l1,s→l2,s→l3. In the complemented chart the source error is +3 at s and the sinks −1 at each l_i. The free outgoing neighbors of s are U∪W, and only W can reach L in one more edge. Two unit-capacity arcs s→W cannot route three units in two hops, and there are no direct free source-to-sink arcs. Any integral repair must therefore use at least seven flips. The following edge-disjoint repair paths attain seven:
```
s→w1→l1,  s→w2→l2,  s→u1→w1→l3.
```
Thus a length-three path is necessary and sufficient. This is the smallest three-protected-arc shared-start example. At orders below seven there cannot be three protected out-arcs. For order seven or nine, write the two shores of s in the original regular tournament as A=N^−(s), B=N^+(s), each size m=3 or 4. For a subset of the three sinks of size r=1 or 2, its union of original outneighbors in A has size at least r: every b∈B beats at least one in A; if two sinks beat only the same single vertex of A then both must beat all m−1 other members of B, impossible. A Hall failure at r=3 would mean three sinks collectively beat at most two of A. At m=3 a remaining A site would beat all of B and s, impossible. At m=4 at least two A sites would beat the three sinks and s, forcing both to lose their mutual edge. Thus Hall always supplies the two-hop repairs below order eleven. By converse the same counterexample and minimum apply to a shared sink.

This answers the shared-port question after [the disjoint-path matching tariff](https://github.com/eliottcassidy2000/each-problem/commit/075148bf6cc1f2d942669707e8a974f88e38e9b5). It does not give a universal maximum path length for arbitrary protected digraphs.
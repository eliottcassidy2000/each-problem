# When two book-repair states admit one common cyclic cover

This combines the [single-state neighborhood criterion](https://github.com/eliottcassidy2000/math/commit/203a1cc9178a4da4abeb99c56daf49c4e01620cd) with the [before/after marked repair question](doily-three-deletion-cyclic-repair.md). It is a marked structural result, not a solution of Erdős #600.

Let several simple graphs G_i share a labeled vertex set. Use their union G as the carrier, and mark exactly the triples that are triangles in at least one G_i. At v make the **marked link** L_v on N_G(v), joining x to y only when vxy is a marked triple. A graph cover of G simultaneously preserves every triangle page in each G_i and makes all those pages cyclic in one orientation if and only if every L_v is bipartite. When possible a cover of degree at most two suffices. The cover is applied to every state by keeping the lifts of that state's edges; arcs common to several states have a single orientation. It is not required to preserve triangles of the union that never occur in any state.

## Proof

Necessity: fix a lift of v. Its neighbor over x is unique for each x in N_G(v). For each marked triangle, page preservation closes the triangle at this lift, so the two incident arcs point oppositely relative to v. Thus the inward/outward split colors L_v.

Sufficiency: pick a bipartition bit c_v(x) for each marked link. Give the edge vx voltage 1 XOR c_v(x) XOR c_x(v). On a marked triangle the three constants and the three opposite-color local pairs cancel, so its voltage sum is zero. It therefore lifts to two triangles. Direct the edge outward from lift (v,z) precisely when z XOR c_v(x)=0; the voltage makes the rule at the other end opposite. The two legs at every lifted marked vertex point oppositely, hence both lifted triangles are cyclic. In each state, a triangle upstairs projects to three distinct vertices of that state downstairs, so no new pages arise. All base pages lift, giving exact book preservation within each state. If one common orientation is impossible, any degree-two cover constructed this way must be connected when G is connected: a disconnected double cover of a connected graph has a component isomorphic to G.

## A six-vertex obstruction to gluing individually feasible states

Use the same five spokes from v to a pentagon labeled 0,1,2,3,4. Write e_j for the pentagon edge from j to j+1 modulo five, without orientation. Keep rim edges {e_0,e_2,e_4} in state A and {e_1,e_3,e_4} in state B. Each rim is a union of paths and covers all five vertices. Thus every edge in either state has a page, the cap is two, and each state separately has a cyclic orientation: direct the spokes according to a bipartition of its rim and force the rim arcs. But the union of marked pages gives L_v equal to the entire pentagon. No shared page-preserving cover of any degree works. The obstruction is at a shared port, rather than in either state separately.

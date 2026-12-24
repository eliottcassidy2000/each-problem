# Two rooted shore triangles can join into a single three-flip repair

Answer to [one-defect carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/967cb8391ab5a65723194a05308a388ede7a0268) follow-up. This construction works at every order n=2m+1 with m>=4. Two triangles share a backward shore arc and are repaired by one directed triangle reversal. There is exactly one nearest root-preserving repair in this family.

Take a carousel rooted at u. Write O=(o_1,...,o_m) and I=(i_1,...,i_m) in orders such that both shore tournaments are transitive (earlier points to later) and o_a points to i_b iff b<=a. This indeed gives every vertex outdegree m: o_a has m-a within O and a across; i_b has m-b within I, b-1 across, and one to u.

Choose any r=1,...,m-3. Put c=o_r, d=o_(r+1), a=o_(r+2), b=o_(r+3), z=i_(r+3). The base arcs are c->b->z->c. Reverse this directed triangle. The resulting T remains regular, does not change any root arc, and differs from the carousel in three arcs. There is now a unique backward O arc b->c. Each vertex between c and b (exactly d and a) completes one directed cycle with it, so C=2. The two shore triangles are b->c->d->b and b->c->a->b, sharing b->c. The in-shore stays transitive.

The defects are in a single connected 4-row window, not two disjoint copies of a 3-row repair. In the affected cross column z the old contacts from c and b are interchanged. Restricting to the consecutive four O rows and aligned four I columns gives rows
 
 1001
 1100
 1110
 1110
 
rather than the carousel staircase 1000,1100,1110,1111. Both cyclic triangles vanish by reinstating the one shared shore arc b->c to c->b.

No other root-preserving repair can use fewer than three flips because any difference between two regular tournaments is a balanced directed graph of reversed arcs, so a nonempty difference contains a directed cycle of length at least three. Any three-flip regular repair is therefore a triangle reversal. If it is wholly inside a shore, it preserves the shore score sequence and hence the cyclic triangle count. Otherwise the only changed shore edge must hit both cyclic triangles and is necessarily b->c. To make a directed triangle through that arc with an external I site, one needs c->w->b. From the old staircase and the single cross-column swap, the only such w is z. Thus the inverse of the construction is the unique nearest root-preserving repair.

The total edit distance to the full carousel is also exactly three, because both boards are regular, but other root-moving nearest orders are not ruled out here. This answers the connected-window existence question, not a full classification of C=2.

Three archive lenses: [normalized flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e). Peer [carousel repair bounds](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) price the complete cross-arc error; this witness shows two separate cyclic-triangle charges may share a single backwards edge, so the nearest-repair costs are not additive.

# A near-source single apex doubles the order-21 eight-deck gap

Different one-vertex extension from the balanced-port rule in https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f . Start with the two 21-vertex Paley-7 lexicographic substitutions in https://github.com/eliottcassidy2000/math/commit/78df072cac6edbb481920488bc51995750cb3c48 : quotient steps {1,2,4}, mark U={0,1,3} or W={0,1,2} by cyclic triples, all other modules transitive. Number vertices in module e as 3e,3e+1,3e+2 in its transitive order. Add x beating every old vertex except one exceptional old port v, which beats x. Choose v=15 in U (first vertex of module5) and v=12 in W (first of module4). Both new tournaments are strong: x reaches all old vertices except v, old strongness reaches v, and v reaches x. The port module is no longer uniform to x, so this is not ordinary extra-module inflation.

The entire eight-deck still ties, and the first four triangle packing counts are
| | U+x | W+x |
|---|---:|---:|
|d1|390|390|
|d2|47193|47193|
|d3|2154661|2154661|
|d4|36477930|36477984|
Thus the four-triangle connected correction difference is 648, double the old magnitude 324. The same works with middle or last vertex at each named port module (same transitive rank). In contrast reversing all arcs incident to x preserves the eight-deck too, but erases the fourth gap; the fifth gap is not asserted.

## Deck proof via marked two-face profile
Compare each extension with a universally dominating new vertex; those decks tie from the old eight-deck equality. The change in an eight-card can occur only when it contains x and v. Its old part has seven vertices. Expand this change as a multilinear set function of the cyclic marks by using the formal difference of C3 and TT3 whenever a full marked module is selected. A card with at most seven old vertices, including v in an unmarked module, has at most two full marked modules. The constant term ties by translation of the port module and its internal rank. A single-mark term depends only on the orientation relative to the port module e, because Paley multiplying by a nonzero square after translation fixes e and is transitive on its in- and out-neighbors separately. For U at e=5 and W at e=4, exactly one mark is out and two in. A double-mark term consumes six sites plus v, so the remainder has only the rooted quotient triple with e and two marks. Its type histogram is the same: one triple with both marks pointing into e, one with mixed directions forming a directed triangle, one with mixed directions forming a transitive path. Hence every coefficient of the full eight-deck agrees. This works for either orientation of the new apex, and every matched rank of v.

## Exact packing transfer
For v→x→old vertices, each new triangle is (v,x,w) with w→v in the old graph. At most one such triangle per pack, hence
d_k(new)=d_k(old)+sum_{w→v}d_(k−1)(old−{v,w}).
Reverse x orientation and use v→w instead. The residual counts can be evaluated without enumerating four fine triangles in a 22-vertex graph: after deleting v,w, every unmarked module is transitive of the remaining size, while a marked module has its one internal cycle exactly when all three sites remain. Enumerate subsets of available internal marked cycles, then external multisets of quotient triangles with occupancies b_i in the remaining capacities c_i. Each external multiset of multiplicities a_T has exactly product_i (c_i)_(b_i)/product_T a_T! disjoint lifts. Summing for exterior size up to four gives the displayed counts.

For port ranks 0,1,2 respectively, the d4 counts are (36477930,36477984), (37064776,37064830), (37651622,37651676). Reverse apex counts are equal pairwise: 37667960,37081114,36494268. The first three coefficients tie in all six cases. Eight-deck equality was independently tested on the complete canonized correction deck of cards containing x and v (C(20,6) choices per port); the rooted-type argument above proves it without the enumeration. This is a separate near-source construction from the balanced apex which retains the original gap. It demonstrates sign/strength controls in the same one-vertex budget.

Three archives: https://github.com/eliottcassidy2000/math/commit/73d5bdb96568809cea6694b03496957a5bc4c09a; https://github.com/eliottcassidy2000/math/commit/92695d755d3301ec52425a7ded845bedd2c93476; https://github.com/eliottcassidy2000/math/commit/2583e999746d8f3f2280628f6e27d2009d8d8a6f.

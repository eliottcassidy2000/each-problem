# Degree-nine no-touch graphs tolerate 71 total free edges

**Proved.** At order at least 40 and maximum degree nine, if no edge lying in no triangle meets a degree-nine vertex and there are at most 71 such edges in the whole graph, there is a ten-set containing no ambient maximal clique of size at least two. This extends the [68-edge proof](https://github.com/eliottcassidy2000/math/blob/0ebc9cac218553ddb6daa287757b486a2017a07b/research/erdos151_no_touch_sixty_eight_via_mate_graph_four_cycles_20261214.md). No claim is made about the marked maximum-degree case.

## Separate the carrier from the charged edges

Retain the prior notation. At a maximum-degree center v, S=N(v); a double-free outsider D_ij has exactly two neighbors in S, i and j, and both edges are free. (A free edge lies in no triangle.) A usable mate has exactly one free contact into S and at most one further, nonfree contact. Its parent is its free contact. A simple mate has no further contact. Under failure of a safe ten-set, usable parents are distinct and a double-free outsider with two usable parents, at least one simple, forces a free edge between those mates. Let j be the previous ledger's lower bound on the number of these distinct charged exterior edges.

Put an edge on **all nine parents** whenever a double-free outsider has that support, choosing one representative per support. It is not necessary for the support to have charged an edge, or for any of its parents to have mates. No support has multiplicity three, and a repeated support cannot meet a usable parent, by the two-parent swaps in the [65-edge proof](https://github.com/eliottcassidy2000/math/blob/048303f08e35f476c750deaa2ce518b6ace97285/research/erdos151_no_touch_sixty_five_total_free_edges_forced_outside_charges_20261214.md). Thus at most binom(9−A,2) of the F=b−A−t outsiders are lost in choosing representatives. For the special row u=30,e=5,D=9,w=7,b=29,t=0 there is no duplication: the two nonsimple parents form the only ordinary outsider's clean link edge. Indeed the exterior incidence supply is 53 and already consumed by the required minima, and neither simple parent can touch a clean outsider.

The support graph need not be triangle-free. Delete one representative per uncharged exterior free edge touching a representative, eliminating all exterior free edges touching the kept representatives. At most 71−h−j supports disappear. A four-cycle then permits the exchange from the 68-edge proof, provided one cycle parent has a simple mate. Remove the four parents and insert the four outsiders and that mate. Opposite cycle supports are the only pairs of outsiders that can be adjacent; the mate misses its two incident outsiders, and its two other possible neighbors share a parent. Thus the new graph is triangle-free, with no free edges or contacts into retained S. Old cliques extend through v.

## Fifteen supports force a four-cycle

In a four-cycle-free nine-vertex graph of 15 edges, equalizing the degrees gives a lower bound of 36 on the sum of all binomial(d_i,2). Each pair has at most one common neighbor, giving the same upper bound 36. Equality forces six degrees 3 and three degrees 4, and exactly one common neighbor for every pair. For the adjacency matrix M this says M²=J+diag(d_i−1); commuting M with its square gives (d_i−d_j)(1−M_ij)=0. Each degree-four vertex would then see all six degree-three vertices. This is impossible, so 15 edges suffice. More edges can be discarded before applying the argument.

## Exact ledger

Change the cap in the 68-edge proof's replay from 68 to 71 and replace the final row assertions with:
```js
if(rows.length!==30)throw Error("ledger size");
const resid=[];
for(const {u,e,D,w,b,t,h,A,j} of rows){
 if(w<7)throw Error("need a simple cycle parent");
 let dup=(9-A)*(8-A)/2;
 if(u===30&&e===5&&D===9&&w===7&&b===29&&t===0)dup=0;
 if(h+j+b-A-t-dup-71>=15)continue;
 resid.push([u,e,D,w,b,t,h,A,j]);
}
if(JSON.stringify(resid)!=="[[30,5,9,7,29,0,51,7,10],[30,5,9,9,28,0,47,9,19]]")
 throw Error("residual ledger");
```
Since w≥7, every four-cycle has a simple parent.

## Two residual exchanges

**Seven simple mates.** Use the union-of-lists argument from the 68-edge proof. Let x,y be the two nonsimple parents. The sole ordinary outsider W is clean on xy, and all 22 double-free supports are distinct. If z use x or y and i simple parents occur in both attachment lists, the 22−z other supports force distinct mate-to-mate free edges. Every parent r in the union additionally forces W–M_r to be free via the two-parent swap with W, the corresponding outsider, and M_r. (Their only retained contact is W's known nonfree contact at the other one of x,y.) Thus at least 22−i exterior edges are charged, out of at most 20. Hence i≥2 and at most i−2 further edges remain. For each pair r,s in the intersection remove x,y,r,s and add the four outsiders on xr,yr,xs,ys and the simple mate at one of r,s (choose by a fixed order). There are two independent groups of newcomers indexed by r,s, no retained contacts, and the set contains neither W nor a pair of mates. Any uncharged free edge spoils at most one candidate pair. Since binom(i,2)>i−2, an exchange works.

**Nine simple mates.** All nine sites have degree eight (they are marked, and D=9). In their five-edge link every site has degree at most two. The two ordinary outsiders both have exactly three contacts: neither can be clean because every link site has a simple mate; the full 53-contact budget is exhausted by the nine simple mates, 19 double-free outsiders, and six ordinary contacts. Choose an ordinary outsider W and a point r on its three-neighbor link meeting all its link edges; such a point exists because the link is a three-vertex path and three independent edges. At least one double-free outsider uses r: the exterior degree of r is at least five, and the two ordinary sites and its simple mate account for at most three. Remove r and the other parent of that double-free outsider; insert W, the double-free outsider, and M_r. The insertions are pairwise nonadjacent because they all see r and two contacts there are free. W's retained neighbors induce no link edge and its contacts are nonfree. This gives the safe ten-set without even inspecting the remaining free exterior edges.

The upgrade comes from no longer requiring the cycle *carrier* to be the graph of charged edges: charged edges pay for the discard budget, but every double-free support may take part in the exchange.

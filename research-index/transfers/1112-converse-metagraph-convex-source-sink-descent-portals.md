# The legitimate n-to-n−2 descent: convex padding and exact metric portals

Transfer 1112 / 5413, chronological index 848/raw 849, Kind-Pasteur March 22 S20cc [source](https://github.com/eliottcassidy2000/math/commit/5a198167823769c873d27c3e2614a80a13e42f43). The archive's K3 coincidence at order four does not establish a Cayley–Dickson descent (an undirected K3 is not itself an oriented tournament until one chooses an orientation). There is, however, a canonical all-order descent on a precise geodesically convex subgraph, and an exact projection formula even for a tournament outside that subgraph.

Let G_n denote the simple single-arc flip graph of tournament classes, and K_n=G_n/converse the simple folded graph. A graph distance in G_n equals the minimum physical Hamming distance over relabelings. Indeed any sequence of arcs in the quotient lifts from a chosen labeled starting board to a sequence of physical flips (relabelling the witness edge at each step), giving the lower bound; a shortest cube path between optimally matched representatives projects to a walk of that length with any loops removed, giving the upper bound. In K_n also minimize over reversing every arc of the target. This is the signed action of the same extended group as [transfer 1111](https://github.com/eliottcassidy2000/each-problem/commit/eb444605b8f911878f723c1462329df990902d91).

## 1. Convex source-sink embedding at all orders
For a tournament R on n−2 sites, define P(R)=s -> R -> t (one global source and global sink, with s->t). Its source and sink are unique, and deleting them recovers R, so this gives an injective map on classes. Also P(R)^op is isomorphic to P(R^op), and therefore the map descends injectively on converse classes.

**Theorem.** P is an isometric induced embedding G_(n−2)->G_n, and K_(n−2)->K_n. The image is geodesically convex: EVERY shortest path between its vertices remains in the image. Moreover every optimal physical matching of two padded representatives aligns the designated global sources and sinks.

Proof of strict alignment. Suppose T and U are two labeled representatives of padded classes, and their unique sources are at a and b, a!=b. Swap the labels a,b in U. For each other site k let u=[a->k in U], t=[b->k in T]. Before the swap the mismatch total on the two arcs incident to k is (1-u)+(1-t), because the two respective sources beat k. After the swap, it is |u-t|, never larger. On the arc a,b the old mismatch is one and the new mismatch is zero. Thus a mismatch of sources can never occur in a minimizing relabeling. By the converse argument, align the sinks strictly similarly; this does not disturb the matched source because it is distinct from the sinks. After both align, only the inner arcs can mismatch. This proves distance equality. The same proof applies separately to the target and its converse, after relabeling its new source and sink. Thus folded distances are equal as well.

A shortest quotient path lifts to a cube path of the same length; the endpoints of this lift must already achieve the minimum Hamming distance, otherwise the path was longer than the graph distance. By strict alignment the boundary coordinates agree. A shortest Hamming path changes exactly the mismatched coordinates once each, so cannot ever change a source/sink arc. Every projected intermediate tournament is therefore padded. This proves convexity, including the folded case where the chosen endpoint representative may be its converse.

Iterating P gives an actual n,n−2,n−4 filtration of convex subgraphs, not a quotient equality and not a claim about Cayley–Dickson algebras as algebraic objects. On this filtration H is unchanged (the two extreme vertices are forced), Aut unchanged (fixed extrema), and converse type unchanged (reversal exchanges the two extrema). The blue/black color defined by equal/different converse status is retained literally. Moreover the induced graph map retains the number of flips into any other embedded class: boundary changes preserving the padded status cannot reach a different embedded class along a geodesic, by the strict alignment argument. To show the physical mark count more directly, any single boundary flip that leaves a padded tournament must either swap two consecutive singleton extrema (twin, same class) or destroy a required global extremum; in particular it cannot create a distinct padded neighbor with a different interior. The full metagraph is vastly larger: the Burnside counts grow as 2^M/n!, and the additional converse quotient only divides by at most two. Thus complement merge alone does not lower n.

## 2. Exact metric distance to the convex tower and portal formula
For arbitrary X on n sites, choose two distinct named sites u,v to force into the global source/sink roles. The boundary cost is
```
c_X(u,v) = indeg_X(u)+outdeg_X(v)-1[v->u]
         = n-1-d(u)+d(v)-1[v->u]
```
where d is outdegree. The last subtraction avoids counting a backward u,v arc twice. With d denoting ordinary graph metric on the smaller core,
```
d_G(X,P(R)) = min_{u!=v} [c_X(u,v)+d_G(X-{u,v},R)].
```
For folded graph distance the exact same formula holds with d_K on the core. Indeed any physical comparison chooses the preimages u,v of the target's unique source and sink. Their incident mismatches cost exactly c; the remaining matching is an independent minimization within the core. The reverse target is itself padded with exchanged outer vertices, so the folded formula follows. This also constructs a shortest path through an explicit portal P(X-{u,v}) attaining the minimum for the designated target: correct boundary arcs first, then use the core geodesic. No claim is made that every geodesic first enters at that portal.

**Distance to the entire image** is therefore especially simple. Let d_max,d_min be maximum/minimum outdegree and R=d_max-d_min. Define eta=1 if some minimum-score vertex beats some maximum-score vertex, else 0 (distinct vertices; in the regular case any arc permits eta=1). Then
```
d(X,P(all cores)) = n-1-R-eta.
```
To prove it, pairs maximizing the score gap cost n-1-R-eta; all pairs with a strictly smaller gap cost at least n-1-(R-1)-1=n-1-R. Therefore a maximizing-score/minimizing-score pair suffices to attain the smallest boundary cost. All nearest core classes are exactly the deletion cards of every pair attaining that minimum; when eta=0, pairs with score-gap R−1 can tie, so the actual named pair ledger still matters. The two distance formulas also hold for n=3 and the singleton core; n=2 can be handled directly with the empty core.

Sharp farthest distance:
- odd n>=3: n−2, attained precisely by regular tournaments. Average score is the integer (n−1)/2, so a nonregular board has range>=2, hence distance<=n−3; regular gives eta=1.
- even n>=4: n−3. Range is at least1. If range=1, half the vertices have each score. Not all high vertices can beat all low ones (then each high vertex already has n/2 wins and would have no wins within its high-score set of size n/2>=2), so eta=1. Thus range-one boards attain n−3; such boards exist by deleting a vertex of a regular tournament of order n+1. Range>=2 gives <=n−3. Equality also occurs at range2 with eta=0, and nowhere else.
These are exact metric radius bounds from the balanced-score register.

## 3. The padded convex image is NOT gated at any order n>=5
"Convex" does not imply there is a single preferred nearest portal. On five sites, using lexicographic pairs i<j with bit1 meaning i->j, mask4 has named outdegrees (1,1,2,2,4), nearest distance1. Its two minimizing pairs (source,sink)=(4,0),(4,1) give core masks0 and2 on three sites, the transitive and cyclic classes. They are distinct even after folding, so there are two nearest portals. In any gated subgraph there must be a unique nearest vertex (the gate), hence this example rules out gating. For every larger order, prepend ordered global sources to the same board. It still has no sink, and correcting one arc to turn either of the marked low-score sites into a global sink remains sufficient. Both resulting cores contain the original differing 3-site core with common ordinal singleton padding, preserving their distinctness under ordinary isomorphism and converse (the H values are 1 and3). The new board lies outside the image and still has two nearest vertices at distance1. Thus no global nearest-point map with the gate property can implement the archive's proposed universal descent.

### Exact replay through n=7
Enumerate classes and quotient edges using all relabelings. Compute all distances from padded targets by BFS in both ordinary and converse-folded graphs. For each board enumerate every ordered candidate pair u,v and its canonical deletion core; compare the portal formula with all target distances. For folded distances use minimum over a core target and its converse. Check every vertex lying on a shortest path between any two padded targets. The finite results:
| n | classes | folded classes | portal equalities checked | ordinary convex geodesic triple hits | folded convex triple hits |
|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 2 | 4 | 1 | 1 |
| 4 | 4 | 3 | 7 | 1 | 1 |
| 5 | 12 | 10 | 44 | 6 | 6 |
| 6 | 56 | 34 | 326 | 32 | 15 |
| 7 | 456 | 272 | 8192 | 488 | 308 |
No mismatch in 8573 portal checks or 859 geodesic hits. At n=7 some boards have up to seven nearest deletion-core classes (in both versions), despite the exact scalar distance formula. The census is a check, not the proof of the infinite theorem.

Three archive lenses:
- [March S171 recursive metagraph source/sink fibers](https://github.com/eliottcassidy2000/math/commit/7a03dac6e09519198d0790aad322ece2d67cbc71) suggests preserving literal boundary arcs.
- [Cone metagraph geodesics with protected arcs](https://github.com/eliottcassidy2000/math/commit/bb8a740ac1c54645568785001462a0ff24a4a9b0) treats a different constrained orientation reconfiguration; our strict swap proof removes a relabeling ambiguity in the unconstrained tournament cube instead of paying detour costs.
- [Native metagraph geodesic arc lifts](https://github.com/eliottcassidy2000/math/commit/201444bf5e25d4204160b3e6295020d8d1d11fb3) motivates distinguishing quotient paths from actual flips.
Supporting searches across each-problem, abstract-structures, numerology, translations for source/sink geodesic padding, metric retraction and Hamming tournament padding returned no indexed hits. The [cross-component gradient theorem](https://github.com/eliottcassidy2000/each-problem/commit/315238f716722107849c3d6c91f4545b8f1dc7ba) identifies uphill flips leaving this type of boundary; the present result is metric convexity, not a proof of universal gradient-source uniqueness. No Cayley–Dickson algebra isomorphism or unrestricted Collatz claim follows.

# Prime tournaments can need an unbounded individualization seed

This answers the all-order question left by the [order-eight equitable refinement census](https://github.com/eliottcassidy2000/each-problem/commit/0075e0c3a1d87ae4e5fae2a9184029560bdbb929). For every k>=2 there is a strong **prime** tournament on 6k+1 vertices needing exactly k individualized vertices to make stable outgoing-neighbor color refinement discrete. Consequently prime tournaments have no uniform constant seed bound. This concerns the minimum individualized seed, not a lower bound for arbitrary canonical-label algorithms.

## The six-vertex switches with a shared anchor

Use two directed triangles A_i={a_(i,0),a_(i,1),a_(i,2)}, B_i similarly, for i=1,...,k, and one anchor p. Orient both cyclic triangles by x→x+1 modulo 3. Within the A family all arcs point to increasing i; likewise for B. All A vertices point to all B vertices except the matching reverse arcs b_(i,x)→a_(i,x). Finally p→A and B→p. The tournament is strong: p reaches every A vertex directly and every B vertex through some A vertex; each B vertex reaches p directly and each A vertex reaches p through a B vertex.

## No nontrivial modules

If a module M misses p, it cannot contain both A and B vertices, because p sees these in opposite directions. Two A vertices are distinguished by the B vertex matched to one of them (whether the two A vertices share a triangle or not). Similarly two B vertices are distinguished by the A vertex matched to one of them. Therefore such an M is a singleton.

If M contains p and a vertex of A_i, then every vertex of B_j for j≠i must lie in M, since it beats p and loses to the chosen A vertex. For each such j this forces all A_j: any missing A_j vertex loses to p but beats two vertices of B_j. With some j≠i now present on A's side, the argument forces B_i and then A_i as well. If M contains p and a B_i vertex, it first forces all A_j for j≠i, then the same proof applies. Thus a module containing p and any other vertex is the whole tournament. The independent motion supports A_i∪B_i are not modules: p alone separates their two sides.

## Exact seed cost

Rotating the two triangles of any one block i simultaneously by x→x+1 is an automorphism fixing every vertex outside the block, including p. If less than k vertices are individualized, at least one such automorphism fixes every individualized vertex. Equivariant color refinement cannot split that moved orbit. In fact these local motions give an automorphism base lower bound independent of the refinement rule.

Conversely, individualize a_(i,0) for each i. Outdegrees are
```
deg(A_i)=3(k−i)+3k,  deg(B_i)=3(k−i)+3,  deg(p)=3k.
```
Thus all named triangle blocks separate by score except A_k, B_1 and p, which tie at 3k. The uniquely scored B_k is already a color class or a union of classes. Outgoing counts into B_k are 2,3,0 respectively for those three tied groups, so refine once more to separate them. Within A_i the two as-yet-unmarked vertices have opposite orientations to their individualized marker, and so separate. Within B_i the three vertices now have distinct named A_i footprints: each beats exactly its matching A_i vertex. This makes the coloring discrete with k seeds.

Literal checks: exhaustive module tests found none at orders 13 and 19. At orders 13,19,25 every size-(k−1) seed (13,171,2300 possibilities) failed; the stated size-k seed was discrete in each instance. The lower bound uses exact local automorphisms rather than a finite census.

### Archive lenses
- [Schur peeling and the named maximum](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18800-L18811): isolate a marked point before accounting for the residual. Here one marked A vertex breaks the cycle, then the matching transfers that information.
- [Even-fold parity split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34440-L34452): preserving a side flag can keep the two sheets distinguishable, as anchor p does without killing their shared rotation.
- [Odd-cycle independence chain constraint](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60940-L60947): a scalar coincidence can fail unless it lifts to a real incidence. The one tied score cell here is separated by an actual count into B_k rather than a guessed perturbation.

# Transfer 427 — deletion/matching dichotomy closes at all orders

Source [Opus S42](https://github.com/eliottcassidy2000/math/commit/bf3f4dfc645d0aa54962cfed21b3d39f43ac08e9) asks to prove that any cycle-rich tournament on n≥9 either has three vertex-disjoint directed triangles or a vertex whose deletion leaves every remaining vertex cyclic. The archived 153,444-board sample had no counterexample. There is a stronger exact structural theorem.

Let T be cycle-rich, and let C_1,...,C_s be its ordered SCCs, each of order ≥3. If any C_i has order≥4, it has a strong induced card of order |C_i|−1 by vertex pancyclicity (elementary proof in [Transfer 425](https://github.com/eliottcassidy2000/each-problem/commit/cf2ec115ebe5d6e00fbf2d857a5c727866e56aaf)). Deleting its omitted vertex leaves that component strong, of size at least 3; all other SCCs untouched. In fact at least two such deletions per component: after finding one omitted vertex v, use a cycle of length |C_i|−1 through v to omit a different vertex. Conversely if every SCC has size 3, deleting any vertex leaves its fellow two sites noncyclic, since no cycle can cross original SCCs. Therefore

*no good deletion iff the tournament is an ordinal join exclusively of directed triangles.*

Hence n≥9 with no good deletion has n/3 disjoint directed triangles, stronger than the required three. No extra score restrictions, matching-case analysis or asymptotic induction is needed. This closes the archived dichotomy. The global H=21 exclusion already follows separately from transfer 424.

## Exact deletion budget
At every good single deletion each currently surviving SCC must retain at least a directed triangle in some residual SCC, and previously distinct SCCs cannot merge. No original SCC can disappear, since a final three-site component cannot lose a site while remaining cycle-rich. Thus every terminal deletion run (ending when no good deletion is possible) has 3t remaining sites for some t≥s. Its disjoint residual triangles are a packing in the original board, so t≤M, the original maximum triangle matching size. Its number of deletions lies between n−3M and n−3s. The maximum n−3s is attained: repeatedly choose a deletion preserving strongness inside one component until it becomes a triangle, and then continue with the next component. This is an exact constructive budget; we do not claim every intermediate terminal length is attained.

## Matching≤2 Hamilton fence
If M≤2 then s≤2. Using Busch's exact strong minima p(3q)=3·5^(q−1), p(3q+1)=5^q, p(3q+2)=9·5^(q−1), the minimum over at most two strong components (ignoring the further matching restriction inside them) is:
- n=3q: 9·5^(q−2)
- n=3q+1: 3·5^(q−1)
- n=3q+2: 5^q
for n≥9. To see this, compare the residue pairs (0,0),(1,2) which tie for n≡0; (0,1) beats (2,2) for n≡1; (1,1) beats (0,2) for n≡2. Each comparison follows immediately by multiplying the piecewise p values; a single component is strictly costlier. At n=9 the lower bound 45 is attained by the join of minimum strong four- and five-site components, whose triangle matching number is exactly two. This proves the archived n=9 matching minimum without enumeration. At general n the additional restriction M≤2 can raise the true minimum; no universal attainment claim.

Lenses: [finite tuned-cancellation locus](https://github.com/eliottcassidy2000/math/commit/5fe1ef856fbe9d248ff72db65d340a00d465ec6a), [measure-valued Claim A deletion](https://github.com/eliottcassidy2000/math/commit/d0c6d1d1a698f5397ce68d2b3af82b6c796ac2dd), [oriented-graph applications](https://github.com/eliottcassidy2000/math/commit/672825df951bcf87834ec4f152eb3be28047b19b). Peer [Hadamard's first obstruction orders](https://github.com/eliottcassidy2000/each-problem/commit/07d02e1c16adf5676b1bd24a0c4368f9a11131a1) similarly separates site budgets from conflict graph structure. Unlike a matching count, the SCC deletion witness gives a sequence preserving the named cycle-rich property.

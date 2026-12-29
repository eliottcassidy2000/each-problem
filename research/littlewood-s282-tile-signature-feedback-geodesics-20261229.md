# S282: exact tile alphabet separation and feedback-arc geodesics

Source [S282 wiggly alphabet overlay](https://github.com/eliottcassidy2000/math/commit/ce4bc445bf091913eb9c1f73918a34b34365313e). A chart word fixes the Hamilton spine 0→…→n−1, with independent bits for each nonconsecutive pair (i,j), i<j. Write b=binom(n−1,2), and use the lex free-pair bit order with all-forward mask zero. An edge signature is the set of letters (free tiles) which actually realize that class edge somewhere in the chart. Distinct class edges only, except if stated otherwise.

## Complete tile-support classification

For the unmerged tournament-class graph, the support sets of different tiles are distinct. For the converse-merged graph, two tiles have precisely the same edge-support set **if and only if** they are related by staircase reflection (i,j)↦(n−1−j,n−1−i). There are exactly b unmerged neighbors of the transitive class in this chart, and (b+floor((n−1)/2))/2 converse-merged neighbors.

Proof. In the all-forward board reversing one nonconsecutive e=(i,j) produces exactly one nontrivial strongly connected component, the interval [i,j], which contains the directed spine cycle closed by the reversed chord. All vertices outside remain ordered singleton components. The ordered component word of the tournament remembers i leading and n−1−j trailing singleton components, thus uniquely identifies the tile. Taking converse exchanges these counts; the reversed-spine reflection gives exactly the isomorphic converse target. The all-forward board is the sole transitive chart word, so the arc from its class to this one-flip target is in the support of exactly the tile and (if merging converses) its reflection. Conversely the reflection transports every tile transition to its converse pair, preserving merged classes, so all reflected tile supports coincide. Reflection fixes floor((n−1)/2) free pairs (those satisfying i+j=n−1), and the orbit formula follows. This proves the entire equivalence relation of support sets, not just a near-transitive empirical pattern.

## Exact feedback-arc geodesic theorem

Let f(T) be the minimum number of backward arcs over all vertex orders, equivalently feedback arc number. Let m_opt(T) be the number of distinct fixed-spine chart words for class T of Hamming weight exactly f(T). Then:

1. Class graph distance from the transitive class to T is exactly f(T), in the full physical arc-flip graph **and** in the existential fixed-spine class graph. This also holds after converse merge.
2. Every optimal ordering is a directed Hamilton path: any inverted adjacent pair in the order can be swapped, reducing its backward-arc count by one and changing no other inversion. Thus m_opt(T) is the number of optimal Hamilton orders divided by |Aut T|. The automorphism action on full orderings is free.
3. Every ascending physical class edge U→T with f(U)=k−1,f(T)=k can be lifted while retaining *any* optimal named order of U. Indeed flipping one arc changes the number of backward arcs in that order by exactly ±1; a decrease would contradict f(T)=k, so it increases to k. The order remains optimal, and the arc must be nonconsecutive, since the resulting order is Hamilton. In particular each fully specified physical arc choice on an ascending quotient route can be followed in a single chart. The unmarked class route alone need not specify a unique tile.
4. The number of physically marked length-k ascending paths from the transitive labeled chart word to the specified unoriented class T (here ordinary isomorphism, not merged with converse) is exactly k! m_opt(T). Every minimum-weight endpoint has k! monotone cube paths. Every intermediate word on such a path realizes its class's minimum distance, because lowering the intermediate feedback number would, by the flip-Lipschitz inequality, lower the endpoint minimum. Conversely every length-k ascending path must reach a minimum-weight word. This yields the exact recurrence
`k m_opt(T)=Σ_{U:f(U)=k−1} m_opt(U) L(U,T)`
where L(U,T) counts physical unordered-arc choices from a labeled representative U to class T (independent of representative). Start m_opt(transitive)=1. After converse merging take the sum of ordinary optimal chart fibers and count physical outgoing arcs to the merged class.

For item 1, every single physical reversal changes f by at most one (compare the same order before and after). Consequently every quotient path from the transitive gives a lower bound f(T) on its length. Reverse precisely the backward arcs of a minimum ordering to reach the transitive, proving equality; that order is Hamilton, so all flipped arcs are free chart tiles, and monotone lifting holds as above. Converse preserves f. This gives a distinct geometric height from H(T), even though both use Hamilton paths.

## Strict Hamilton decrease along a shortest route

The tempting implication “moving away from transitive along a shortest path increases the Hamilton path count” is false first at n=6 among the enumerated orders. At n=6 the chart word 40→41 reverses 02, and moves f=2→3 while H=37→31. At n=7, 148→149 reverses 02, moves f=3→4 while H=103→73. Exact ascending-edge census for n=3,4,5,6,7 respectively: total marked ascending edges 1,3,27,280,5456; strict decreases 0,0,0,9,321; ties 0,0,2,8,136. These count directed ascending *physical choices from minimum chart words*, not unweighted class edges.

The n6 decrease extends to every n≥6 by ordered transitive padding. More strongly, append k disjoint cyclic triple blocks by ordered join: the FAS increase remains one and the Hamilton difference becomes −6·3^k. Feedback number is additive under ordered joins since restriction to each block costs at least its own minimum and concatenating minimizing orders has no cross inversions. A directed Hamilton path must traverse blocks in order, never returning to a previous block, so H multiplies. Thus shortest-flip geodesics can make arbitrarily large negative changes in H, while the geometric distance itself still increases by exactly one. No Chan–Pak gap claim follows.

## Finite signature and geodesic replay

Canonicalize each chart word by enumerating its Hamilton orders and choosing the least resulting mask, as in S281. For each ordered chart flip between distinct ordinary classes, OR its tile bit into the signature of the unordered ordinary or converse-merged class pair. Record tuple (#edges,#distinct signatures,#all-b signature edges,#singleton-signature edges):
- n4 ordinary (5,5,0,3); merged (3,3,1,1).
- n5 ordinary (30,15,6,7); merged (21,10,6,3).
- n6 ordinary (290,52,104,17); merged (143,23,68,4).
- n7 ordinary (4086,140,2514,45); merged (2123,53,1460,13).
The archive's n5 and n6 merged edge/signature counts are confirmed exactly, but the all-tile support classification above now follows from the transitive star for every order.

Compute f(C) as the minimum Hamming weight of its chart masks; count every mask at that weight. For n=4,5,6,7, ordinary class level sizes by f:
(1,3), (1,6,4,1), (1,10,22,19,4), (1,15,66,141,155,67,9,2).
Corresponding totals of optimal words:
(1,3), (1,6,9,1), (1,10,36,46,15), (1,15,93,290,471,352,106,15).
All 3+27+280+5456 immediate downward flips from these optimal masks decrease f by one; these are exact complete chart checks in those orders.

Three archive lenses: [reflective alphabet group](https://github.com/eliottcassidy2000/proven-conjectures/commit/8809d08dab6824d5ed055fe9e738bd5f93a3452b), [persistent cube memory vs NFA](https://github.com/eliottcassidy2000/proven-conjectures/commit/14511cc5c4230b0a44ad4c4c1eb018f6a715f43c), and [chart entropy fibers](https://github.com/eliottcassidy2000/proven-conjectures/commit/c83ea3908b4ca11dc4f0feda09aff362fce57f57). The geometric height remembers optimal rather than all Hamilton orders, and the new recurrence uses physical multiplicities rather than simple-graph neighbor counts.

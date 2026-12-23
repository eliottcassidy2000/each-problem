# S204: the full bounded-start choice skeleton and exact junction budget

Source [minimum-start ancestry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/minimum-start-spine/PROOF.md), and its inherited [bounded-entry decomposition](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/session203/bounded-entry-grammar). The previous theorem chooses one minimum child, bounding its exceptional depth by floor(log2 k). Here retain ALL actual children at once and price the resulting branching object exactly.

## 1. A full choice tree with a bounded budget

For any nontrivial strongly rooted tournament (T,v), delete the root and let C,D_1,...,D_t be the ordered SCCs. Let A be the root out-neighbors in C, m=|A|, and q=Π H(D_i). Write k=s_v(T), k_a=s_a(C). Then the exact inherited identity is
```
k = q Σ_{a∈A} k_a .
```
It is stronger than an equality of counts: each root-start Hamilton word is exactly the root v, one actual C-path starting at its chosen entry a, and one actual spanning path of each succeeding SCC in order. These choices are independent for fixed a, and recovered by restriction.

Now recursively keep every child (C,a), without duplicating them q times when there are tail path choices. This forms a finite tree because order strictly decreases, terminating at singleton states with k=1. Nodes with q=m=1 retain the same budget. They represent forced entrance and singleton tail paths; suppress them as unary stretches, retaining their actual fixed words as context on the connecting edge. All other nodes keep the full recorded entry choices and their own tail pieces.

At each nonleaf the identity is
```
k−1 = Σ_a(k_a−1) + (m−1) + (q−1) Σ_a k_a.
```
Telescoping over the tree gives the EXACT global budget, without a depth approximation:
```
k_root−1 = Σ_nodes (m−1) + Σ_nodes (q−1) Σ_a k_a .        (1)
```
Every term is nonnegative. In particular the full unreplicated choice tree (after suppressing unary stretches) has at most k_root−1 exceptional nodes. If t_nontriv is the total number of nontrivial strong tail blocks counted over its nodes (count repeated appearances on different branches as separate presentations), then q≥3^(local t_nontriv), so (q−1)Σk_a≥2 local t_nontriv. Thus
```
Σ_nodes (m−1) + 2 total_nontriv_tail_blocks ≤ k_root−1 .
```
At the staggered budget k≤26 the entire exceptional tree fits within 25 units, even though only the particular minimum-start spine is known to have at most four exceptional stages. This does NOT make separate branch graphs independently realizable: the different marked entries are vertices of the same actual C and all shared data must be retained.

## 2. Weighted tree normalization and path complexity

Expand each node's q tail choices as q copies of each entry branch. The resulting compressed decision tree has exactly k leaves indexed by the actual root-start paths. No internal node is unary; every one has qm≥2 children. This gives at most2k−1 vertices in the compressed decision tree; between them the actual fixed unary stretches may be arbitrarily long. Enumeration over this tree reconstructs the k physical start paths, not merely their count.

For a uniformly chosen Hamilton word, entry a at a node has conditional probability k_a/(Σ_b k_b), and the tail choice is uniform among q. Exact Shannon decomposition is
```
log k = E[ Σ along selected ancestry (log q + H(entry distribution)) ].
```
Proof by the conditional entropy chain rule and the displayed literal bijection, or expand log k as log q+log Σ k_a and use H(entry)=log Σ k_a−Σ p_a log k_a; residual terms telescope to log1=0. The minimum-start theorem bounds ONE short exceptional spine, not every path. A full compressed decision tree with k uniform leaves has expected exceptional depth at most (k−1)(k+2)/(2k), the comb bound. Induction on the child leaf partition proves it: total depth is k+Σ child totals; convexity of (a−1)(a+2)/2 makes the maximum occur for one child of size k−1 and one singleton, and the resulting recurrence gives the formula. No assertion that every extreme comb is physically realized.

## 3. Explicit finite skeleton universe

Forget unary word lengths and the actual graphs at nodes, retain ordered entry branches and their positive odd q label. There are finitely many such abstract skeletons at fixed k, because of (1). For an upper bound that does not assume independent realizability of shared graphs, let a_k count ALL abstract compressed ordered trees satisfying the recurrence with leaf budget1 and exceptional q m>1. Set A(z)=Σ a_k z^k. Then
```
A(z)=z + A(z)^2/(1−A(z)) + Σ_{q≥3 odd} A(z^q)/(1−A(z^q)).
```
For q=1 there are ≥2 ordered children; for q>1 there is ≥1; powers z^q encode the q-fold weight. These alternatives are disjoint and the coefficients are recursively finite. The first values a_1,...,a_10 are 1,1,4,13,55,246,1151,5593,27919,142145; a_26=92157414878142474. These counts are an explicit (large) finite upper universe of shapes, NOT an enumeration of realized tournaments or a proposed practical brute-force proof of occupancy. The valuable reduction is that none of the branching complexity scales with tournament order when start budget is fixed. The unbounded information lies in unary stretches and compatible shared-core marks.

## 4. Finite controls

Exhaustively generated all labelled tournaments through order5 and each strong root. For every rooted state independently computed Hamilton starts via subset path DP and SCCs via reachability, recursively expanded all actual entry branches with no tail replication, and checked the exact telescoping charge and inequality. All2,823 rooted trees and14,821 node visits passed. The maximum observed Σ(m−1) was3; maximum total nontrivial tail blocks1. This finite range is a diagnostic, not a sharpness assertion. The all-order tree and entropy rules follow from the literal path factorization.

## Crosswalk
- [Meta-graph lossy codecs (March22 S172)](https://github.com/eliottcassidy2000/math/commit/464f59eb5aaee87e2b345ebe9bc3e7893879bb13): a scalar compression may discard labels; the new skeleton is exact for path-choice entropy, while required marked vertex identities remain in the physical recipe.
- [Apex cusp and minimal doublet (June29 S30)](https://github.com/eliottcassidy2000/math/commit/679136cf8bdbf8f5dcd7bf4abdab3fb4d1d2f5d2): the smallest exceptional relation has a two-child branch; it costs one full budget unit, while the first odd tail costs at least two.
- [Cluster-band explicit construction (July18 S128c57)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2439-from-kind-pasteur-2026-07-18-kind-pasteur-2026-07-18-s128c5.md): a finite count is useful only with an actual witness mechanism. The skeleton's path reconstruction is literal, while its abstract shape census is only an overcount.
- [Shannon S160 atomic factor swaps](https://app.slack.com/archives/C0CR5PHT4LR/p1798066698370359): different physical SCC paths can have identical factor counts. Here tail multiplicity q and shared entry branches are separated explicitly, so factor products never silently replace a rooted path.

Next: combine the finite weighted profile interface with this exact total branching budget, treating long unary runs by the S203 modular continuation register and retaining shared marks at the bounded exceptional nodes. This does not establish F(8,137) or a tournament spectrum threshold.

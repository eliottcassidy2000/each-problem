# Odd-symmetry E=V−1 graphs have only exponential class capacity

Transfer 282/5415, index 4927, 2026-10-28 main S81, [source packet](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session81_counterexample_families_20261028), especially [SPARSE_SYMMETRY.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session81_counterexample_families_20261028/SPARSE_SYMMETRY.md). PROVED. The archived fixed-core forest overhead was Θ(n² log n); this gives a genuinely global lower bound Ω(n²) for any faithful automorphism-preserving codec, without restricting the allowed graph construction or the time to decode.

## Theorem
Let M_N be the number of unlabelled simple graphs on N vertices with E=V−1 and odd automorphism group order. Then
```
log₂ M_N ≤ (6+o(1))N.
```
Therefore, any injection of tournament isomorphism classes on n vertices into such graph classes (allowing varying output order up to N(n)) must have
```
N(n) ≥ (1/12−o(1))n².
```
In particular this applies whenever the exact automorphism group is preserved, since tournament automorphism groups have odd order: a nontrivial involution swaps a vertex pair, contradicting its arc orientation. We do not assume the source's specific port core.

## 1. Tree components pay for excess above unicyclic cores
Write t for the number of tree components of G, and let the other connected components have cycle ranks beta_i≥1. Euler's identity E−V=−1 gives
```
t = 1 + Σ_i (beta_i−1).
```
Every tree has trivial automorphism group or admits an involution (root at its center; a nontrivial center swap, branch permutation or internal branch automorphism gives an involution inductively). So odd-order automorphism group forces each tree component to be rigid. They are also pairwise nonisomorphic, because swapping two identical tree components yields an involution. We need no restriction on the cyclic components.

The number of unlabelled tree types on at most r vertices is at most Σ_{j≤r}4^j ≤ (4/3)4^r by encoding with rooted plane trees. Sort the sizes v_1≤...≤v_t of the distinct tree components. Then v_i≥log_4(3i/4) and
```
N ≥ Σ v_i ≥ ½ log₂(t!)−O(t) = ½ t log₂ t−O(t).
```
Consequently t=o(N), and t≤(2+o(1))N/log₂ N whenever t>N/(log₂ N)^2. Small t will cost even less.

## 2. Exponential pseudoforest bank
Delete beta_i−1 edges from each cyclic component, retaining a spanning tree plus one remaining edge. The resulting pseudoforest P has exactly t−1 deleted edges. Every unicyclic component is a cycle with rooted trees attached to its vertices, and a tree component may be represented by one rooted plane tree. Choose some ordered components, and for each unicyclic component some cyclic order and direction of its attached rooted plane trees. This yields a sequence of rooted plane trees with grouping separators. A group of length one encodes a tree; a group of length at least three encodes a cycle with its trees.

To count possible codes at total N vertices, choose positive sizes of the sequence from at most 2^(N−1) compositions. Each tree with s vertices has at most 4^s plane shapes; the product is at most 4^N. Group the sequence at at most 2^(N−1) separator choices. Hence the total number of unlabelled pseudoforests is at most 16^N. We do not need this encoding to be injective or efficient: each pseudoforest has at least one representation, and each legal representation determines a pseudoforest.

For each unlabelled P pick a fixed representative on vertices 1..N. To reconstruct any G obtained from P by adding t−1 edges, it is enough to choose t−1 pairs from at most N²/2 possibilities. This counts all such G up to isomorphism even if many labelled choices coincide. For t≤N/log² N the logarithm of the choice count is O(t log N)=o(N). Otherwise t≤(2+o(1))N/log N and log t=log N−O(log log N), so
```
log₂ binom(N²,t−1) ≤ (t−1) log₂(e N²/(t−1)) ≤ (2+o(1))N.
```
Uniformly over all allowed t, the added-edge bank thus costs at most (2+o(1))N bits. Summing over at most N values of t adds o(N). Combine with the pseudoforest bank's 4N bits to obtain the theorem.

Tournament classes number at least 2^binom(n,2)/n!, because each class represents at most n! labelled tournaments. All output orders through N contribute at most 2^((6+o(1))N) classes (finite initial values absorb into the o term). Comparing proves N≥(1/12−o(1))n².

## 3. Quadratic order is attainable on rigid tournaments
For the subclass with Aut(T)=1, existence (not efficient canonicalization) of a Θ(n²) carrier is immediate using the archived variable-bit rigid tree. Choose the lexicographically least labelled orientation word of length L=binom(n,2) over all vertex relabellings. Encode that word in the source's rigid root with unique degree four: three short arms of lengths 1,2,3 and a backbone of L bit vertices followed by four fixed terminal vertices, with one extra leaf for each 1 bit. The root and branches are intrinsic; the tail breaks reversal; the tree recovers the entire canonical bit word. It has at most 11+2L vertices, E=V−1, trivial automorphism group, and different tournament classes give different trees. For n=1 the empty word can use a fixed rigid tree. For nonrigid tournaments the tree-only route is impossible, because every odd automorphism group of a tree is trivial.

This closes the information-theoretic scale for the rigid subclass as an upper bound. For ALL tournaments there remains a log factor between the archived explicit O(n² log n) codec and the new Ω(n²) lower bound. We have not proved that all groups can be preserved in quadratic order. No claim about efficient canonical labeling for rigid tournaments.

## Archive dictionary
- [Graph carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session81_counterexample_families_20261028/GRAPH_CARRIERS.md): class-only padding admits arbitrary isolated-vertex symmetry.
- [Natural conflict image](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session81_counterexample_families_20261028/CONFLICT_IMAGES.md): the natural E=V−1 SCC deficit budget precedes arbitrary encoding.
- [Sparse symmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session81_counterexample_families_20261028/SPARSE_SYMMETRY.md): odd-order symmetry forces rigid distinct forest payment, now applied globally to any graph output.
- [Peer's named comparison budget](https://github.com/eliottcassidy2000/each-problem/commit/2adad111dc1ea4a002c5c92e79305134313ce63d) distinguishes detecting transitivity from completely recovering the named board. Here retaining the group changes the *class capacity*, irrespective of how the encoder queries its input.

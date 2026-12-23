# Tree tournament degree-weight rearrangement (archive rotation 1)

**Status:** PROVED for every finite rooted tree and every parent-before-child linear extension. The Collatz example is FINITE-EXACT inside the certified inverse basin. No proof of Collatz or Chan–Pak follows.

## Source and target

Pinned session [klein-2026-11-16-hex](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_tree_tournament_sink_hex_20261116), especially [COLLATZ_TOURNAMENT.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_tree_tournament_sink_hex_20261116/COLLATZ_TOURNAMENT.md), THM-5257 (check ID against slug). Read also SINK_DIGITS, HEX_PLATONIC, PORT_MOVES and PREREGISTERED: the fresh-sink triple is finite-negative outside H=5; history-blind two-letter appends fail at orders 3–6; no arithmetic descent follows from the tree embedding.

The recorded tree tournament directs ancestor to descendant and reverses the build order across incomparable nodes. Its triangle count was described as measuring BFS/DFS interleaving. We replace the informal “BFS as far from DFS as possible” with an exact linear-extension optimizer.

## Exact result

Let s(v) be inclusive subtree size, d(v) depth, and i(v) be zero-based position. Set w(v)=s(v)-d(v). The outdegree is i(v)+w(v)-1: every earlier incomparable vertex and every descendant loses to v (all ancestors are earlier). Therefore
```
c3(T)=binom(n,3)-sum_v binom(i(v)+w(v)-1,2).
```
The transitive triples are counted uniquely by their source. Expanding the square gives c3 = C(P) - sum_v i(v) w(v), where C(P) depends only on the rooted tree, not the extension. Equivalently an adjacent incomparable swap u,v -> v,u changes c3 by w(v)-w(u). Thus the global maximum c3 is attained precisely by ordering vertices in nonincreasing w, any order on equal weights. Such an order is a linear extension since w strictly decreases along every parent-child edge. Rearrangement inequality proves optimality and equality. The minimum c3=0 holds exactly on depth-first orders by THM-5257. A shortest-path sorting sequence realizes monotone improvement through adjacent incomparable swaps.

Moreover, within any fixed tree the gap from the maximum is exactly the sum (w(v)-w(u)) over pairs u earlier than v with w(v)>w(u): bubble sorting charges each inverted pair once. This is an integer weighted inversion receipt, not just a statistic correlated with branching. It does not certify arithmetic descent; constructing the rooted tree itself requires knowing the finite reachability.

## Certified 20-node example

The pinned even-first list in the source receipt is
```
1 2 4 8 16 32 5 10 64 20 128 3 21 6 40 42 256 80 84 512
```
An optimal c3 order (same vertex set) is
```
1 2 4 8 16 32 5 64 10 20 128 21 3 40 42 256 6 80 84 512
```
Independent direct triangle enumeration gives 119 and 124. The archive table lists 121 at 20; its displayed order and the degree identity give 119. This is a small scoped discrepancy in the c3 table, not a retraction of the source's theorem or path counts. Exact subset path DP gives H=87,545,175 for the source order (matches receipt), and H=116,115,371 for the max-c3 order. This is not a proof that maximizing c3 also maximizes H.

## Transfer and obstruction

- [Anonymous score seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/anonymous-score-seam-and-equality-contraction-budget.md): the named score register yields a literal linear optimization here, not unrestricted tournament reconstruction.
- [Berggren tetrahedron/pentagonal Rule90 gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/berggren-tetrahedron-and-pentagonal-rule90-gluing.md): parent-plus-children structure is retained, but the branch weights depend on the depth and full subtree, not just degree.
- [Branch-conditioned order translation](https://github.com/eliottcassidy2000/translations/blob/main/collatz/width84-branch-conditional-mixed-price-orders.md): a named common inventory with different orderings is an exact comparison model.
- [124 independent echo](https://github.com/eliottcassidy2000/numerology/blob/main/124/armstrong-quartic-tournament-midpoint.md): 124 is also an eight-vertex fair-arc mean; here 124 counts directed triangles, not paths. Shared number is not a transfer.

Next falsifiable test: compare H over c3-maximal versus all linear extensions on small branching trees; if the H-optimal order can differ, retain the minimal counterexample. Global Collatz remains open.

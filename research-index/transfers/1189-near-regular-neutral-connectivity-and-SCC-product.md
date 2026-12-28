# Transfer 1189 — the near-regular neutral fiber is connected at every even order

Source [Opus S188–S195 closeout](https://github.com/eliottcassidy2000/math/commit/a3dc8c8102b004776e1a8ed54d3b0b3aa187567a) and actual [score-fiber computation](https://github.com/eliottcassidy2000/math/commit/3bd03edf1cc17a4a6ab3464732c182d1de951e15). The reported component counts 3,18,117,1018 at orders 3–6 are **labeled** score fibers, not ordinary isomorphism-class fibers. In the ordinary quotient every score fiber through six is connected. The distinction is essential because neutral flips may exchange literal labels without changing class.

## I. All-order near-regular connectivity theorem

Let n=2m. On all labeled tournaments with exactly m degrees m and m degrees m−1, take edges to be literal reversals preserving the sorted scores (not necessarily the named scores). This entire graph is connected, hence its ordinary class quotient is connected. Its diameter is at most 5 binom(n,2)+n. This contrasts with the odd-order regular neutral graph, which has no edges between distinct labeled boards.

The elementary neutral move reverses an arc from a degree-m vertex to a degree-(m−1) vertex; their degrees exchange, all others unchanged. Call the two degrees high and low.

**Move a high/low assignment to any other assignment in at most n flips.** For a current high u which should be low and a current low v which should be high, if u→v reverse it. Otherwise there is a directed two-step path u→w→v: if not, v beats u and every outneighbor of u, forcing d(v)>d(u). If w is low, reverse u→w then w→v. If w is high, reverse w→v then u→w. Every step is high→low at that instant; the net high/low statuses of u,v exchange, w recovers its original status. At most m exchanges are needed.

**Implement any directed triangle reversal without ever leaving the histogram.** If its degree statuses are mixed, choose a high→low edge of the directed triangle. With one high, circulate that token forward around the triangle; with one low, circulate that hole backward. In three legal reversals all three edges are reversed, original named scores restored. If the triangle is monochromatic low, choose one of its vertices u and an outside high vertex h that beats u. Such h exists because a low vertex cannot beat all m highs: that would exceed degree m−1. Reverse h→u to borrow a high, reverse the now mixed triangle in three steps as above, and undo the borrowed edge; its original orientation and both endpoint degrees are restored. For an all-high triangle do the symmetric operation borrowing a low along u→l, which exists because a high vertex cannot achieve m wins just among the other m−1 highs. Thus at most five neutral reversals suffice. This cost five is optimal for monochromatic triangles, when considered as a prescribed labeled move: any path of length three reversing just the target triangle would have to start by reversing an equal-degree edge, which is not neutral, and all paths have the same parity as the Hamming distance three.

After aligning the named assignment, two boards with the same named degrees differ by a balanced subdigraph, directed as in the first. Decompose into directed simple cycles. A length-k directed cycle can be reversed using k−2 directed triangle reversals: use the chord between its first and third vertex; according to its orientation, reverse that triangle before or after the shorter residual cycle, reversing the chord twice. Induct on k. Since the difference cycles are edge-disjoint, at most M=binom(n,2) triangle flips suffice. Simulate them as above, giving the stated diameter bound. All intermediate boards stay nearly regular. This proof does not apply to the odd-order regular fiber, where even the first neutral move is impossible.

## II. Exact product structure across strong components

For any fixed sorted score sequence its tight Landau prefixes determine the ordered SCC blocks (read from low-score sink to high-score source). Scores in distinct component blocks lie in disjoint ranges. In the ordinary tournament quotient the neutral-fiber graph, with loops ignored, is the **Cartesian product** of the neutral-fiber graphs of its component score subsequences, with the external outdegree offsets removed.

Indeed a neutral arc crosses two different components only if its endpoints have degree difference one. If A→B are two components, this difference at any endpoints is at least |B|−max internal degree(B)+min internal degree(A) plus the sizes of intermediate components. A nonsingleton strong B has max internal degree ≤|B|−2, and a nonsingleton strong A has min internal degree ≥1. Consequently a cross-component neutral move is possible only for consecutive singleton SCCs. These are twins; exchanging their arc reverses their order and leaves the ordinary class unchanged. Every other neutral move is internal, and cannot split its component (the sorted internal score is unchanged and has no proper tight Landau prefix). Conversely all neutral moves in an internal score fiber lift to the whole board. Thus ordinary components count multiplicatively.

There is also an exact labeled count. Group consecutive singleton SCCs into runs of lengths t_j, and write k_i for the sizes of nontrivial SCCs. Let c_i be the number of connected components in the **labeled** neutral-fiber graph for the ith internal score sequence. Then the number of labeled connected components for the full sorted score sequence is

  n! / (∏_i k_i! · ∏_j t_j!) · ∏_i c_i.

Proof: every neutral move stays on its original SCC label set except a swap of neighboring singleton labels inside a run. Hence the allocation of actual labels to nontrivial component blocks and singleton runs is invariant. Every such allocation is attainable by taking ordinal sums. A singleton run is the transitive-order permutohedron, connected by neighboring swaps. Internal moves on nontrivial blocks are independent; each selection of internal components yields exactly one full component. Counting allocations gives the factor. This shows why large labeled disconnectedness can disappear on passing to ordinary classes.

Corollary: if every nontrivial SCC degree sequence is near-regular or regular, the ordinary component count equals the product of the ordinary class counts of the regular components. Near-regular components contribute one, regular components have no neutral adjacency. Singleton runs contribute one in the ordinary quotient but factorial label-allocation weights in the labeled space. This is an actual structural product, not the archive's unspecified topological fiber-bundle analogy.

For arbitrary score support, even without using SCCs, vertices can never change between maximal consecutive bands of occupied degrees along a neutral path. Every original edge joining different bands stays frozen on the named labels, since a legal flip would require adjoining degrees. This gives a separate obstruction to connectivity in more general strong score fibers.

## III. Extended exact census

Canonical one-vertex augmentation plus actual degree-neutral single-edge reversals in the ordinary class quotient, using union-find (self loops do not connect new ordinary nodes). The order-nine representatives and key routine are those independently built in [Transfer 1187](https://github.com/eliottcassidy2000/each-problem/commit/fabee0a29a02732eefb1435b8e8f14b3bf40a2e6). There are 1,440,720 physical neutral directions across 191,536 ordinary representatives at n=9. Columns n | classes | sorted score fibers | components | isolated classes | connected score fibers | largest component | simple neutral edges | near-regular classes (even order) | near-regular components:
```
2 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1
3 | 2 | 2 | 2 | 2 | 2 | 1 | 0 | 0 | 0
4 | 4 | 4 | 4 | 4 | 4 | 1 | 0 | 1 | 1
5 | 12 | 9 | 9 | 7 | 9 | 3 | 3 | 0 | 0
6 | 56 | 22 | 22 | 11 | 22 | 12 | 52 | 5 | 1
7 | 456 | 59 | 72 | 32 | 53 | 47 | 834 | 0 | 0
8 | 6880 | 167 | 333 | 178 | 131 | 577 | 18973 | 85 | 1
9 | 191536 | 490 | 2515 | 1339 | 311 | 14711 | 681776 | 0 | 0
```

Independent labeled union-find on **all** 2^M boards at n=2..7, including literal label edges. Columns n | labeled boards | components | isolated labels | connected score fibers | largest component | near-regular labeled size (even order) | component size of one near-regular board:
```
2 | 2 | 1 | 0 | 1 | 2 | 2 | 2
3 | 8 | 3 | 2 | 1 | 6 | 0 | 0
4 | 64 | 18 | 16 | 2 | 24 | 24 | 24
5 | 1024 | 117 | 64 | 3 | 280 | 0 | 0
6 | 32768 | 1018 | 368 | 6 | 8640 | 2640 | 2640
7 | 2097152 | 60175 | 35456 | 8 | 233520 | 0 | 0
```
The archival four data rows agree at n=3..6, and n=7 extends to 60,175 labeled components and 35,456 isolated labeled boards. By contrast the ordinary counts are only 72 and 32 at n=7. Near-regular ordinary fibers are connected at every listed even order by both the finite census and the all-order proof, not a conjectural extrapolation. The near-regular label count and its component size agree in all labeled rows.

## Archive lenses and peer connections
- [S271 transitive-class permutohedron](https://github.com/eliottcassidy2000/math/commit/47f9435010ef44e921bd735bd9066e08deedac49) is the connected singleton-run factor. Here we keep it together with arbitrary strong blocks.
- [S270 translucent lines](https://github.com/eliottcassidy2000/math/commit/7255d4da9c9ca5a685beb52844835d0003aea806) counts same-isomorphism flips, not all score-neutral flips, exactly the distinction needed for labeled components.
- [S61 four-reversal phase transition](https://github.com/eliottcassidy2000/math/commit/b8b3d3158062d1325658642729eb19a221f75b6d) distinguishes true orientation changes from merely retaining a register; the borrowed-token triangle realizes a prescribed named change using score-neutral single arcs.
- [Strong-component score-memory rank](https://github.com/eliottcassidy2000/each-problem/commit/a9f6cea3bbeec09d947c8317117540145d1c63f2) is the complementary observation: near-regular has zero instantaneous sorted-score memory rank, yet its score-neutral walk can connect every labeled board via the five-flip simulator. These two statements refer to different observers.

Next: characterize which strong score fibers besides near-regular are connected, testing frozen cross-band maps and whether two adjacent degree bands separated by no gaps can always borrow a token. No submission to an outside sequence database and no general Hamilton Schur-concavity assertion.

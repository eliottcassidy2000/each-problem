# Cross-SCC reversal: full Hamilton-count injection and exact loss

Let T be a tournament with ordered SCCs C_1 -> ... -> C_r. Reverse a -> b with a in A=C_i and b in B=C_j, i<j, obtaining T'. Write H=H(T) and let L count old Hamilton paths using a -> b. Then

**H(T') >= 2H-L.**

If j>i+1, L=0, so in fact H(T')>=2H+1 by the oddness of tournament Hamilton-path counts. If j=i+1, L/H=(E_A(a)/H(A))(R_B(b)/H(B)), where E counts paths ending at a and R counts starting at b. Equality H(T')=H(T) holds exactly when A,B are adjacent singleton SCCs.

Proof: every old directed Hamilton path uniquely concatenates the Hamilton paths in the original SCCs in their order. Split its A path immediately before a, into P_A,Q_A (Q_A starts at a), and split its B path immediately after b, into P_B,Q_B (P_B ends at b). Keep all earlier/later components fixed; replace the intervening word by

P_A, C_(i+1), ..., C_(j-1), P_B, Q_A, Q_B,

where the middle components use their original ordered paths and empty P_A/Q_B are omitted. All transitions follow original arcs except the new b->a, which joins P_B to Q_A. The order inside each original SCC is recoverable by taking its subsequence in the new path. Thus this is an injection of ALL H old paths into new paths using b->a, disjoint from the H-L surviving old paths. This proves the inequality, even for nonadjacent SCCs. A skipped component prevents any path from using the old flipped arc, so L=0. For adjacent components a path uses the old arc iff its component endpoint choices are exactly a,b, giving the formula.

A nontrivial strong tournament has a Hamilton path starting at every vertex and also one ending there: a longest path starting at v can be extended by an outside vertex unless every outside vertex beats every path vertex (insert at the first reverse transition, or append); the latter violates strength. Reverse all arcs for the ending statement. Hence if either adjacent SCC is nontrivial, there exists an old path not using a->b, so L<H. Adjacent singleton swaps preserve the component factors exactly. Oddness in the skipped case uses classical Redei, independently of the injection.

This gives an independent proof of the neutral-merger exclusion, with a quantitative refinement of the two-cover argument. In particular a minimal missing face in a constant-H cubical level is supported in ONE nontrivial original SCC: every individually neutral flip either stays inside an original SCC or swaps adjacent singletons. For a marked matching of such flips, the products over original SCC blocks persist at every corner even if an internal block breaks into smaller components; singleton exchanges have factor one. If the missing face touched two blocks, each proper subface would force its respective factors unchanged, contradicting failure of the full face. The matching restriction is the existing [marked theorem](https://github.com/eliottcassidy2000/each-problem/commit/0ec032e85d62a15e7a5e0c8cf4c0a0cd8a151841). Thus the single-core bound in the [SCC reduction](https://github.com/eliottcassidy2000/each-problem/commit/11c24bffd73624e0031cb6e27008e00c581a2476) needs no collar.

## Independent finite replay
For each of 2^(n choose 2) labelled tournaments n=2,...,6, enumerate all permutation masks for directed Hamilton paths, tabulate H, compute reflexive transitive closure, and compare H of each cross-SCC arc reversal. Ordered table (n, cross arcs, neutral, strict):
2: 2, 2, 0
3: 18, 12, 6
4: 192, 72, 120
5: 3000, 560, 2440
6: 75120, 6480, 68640
Zero negative cases; all neutral cases adjacent singleton pairs. The all-order injection is the proof, not the finite census.

Archive lenses: [Redei telescoping and redundant columns](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e), [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [cellwise exact recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). This is a named order-factorization and injection, not a proof of Chan–Pak or unrestricted cubical flagness.

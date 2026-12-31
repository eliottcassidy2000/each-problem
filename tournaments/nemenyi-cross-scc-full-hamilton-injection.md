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

## Exact whole-interval marked cover factorization

Define H(empty)=1. Write
- X_A(a;z)=sum over U subset A\{a} of H(A[U]) R_{A\U}(a) z^|U|, where R counts paths starting at a.
- Y_B(b;z)=sum over V subset B containing b of E_{B[V]}(b) H(B\V) z^|V|.
- C_D(z)=sum over U subset D of H(D[U]) H(D\U) z^|U|.

Every new Hamilton path using b->a decomposes uniquely into the prefix through b and suffix from a. Within each, SCC labels are nondecreasing because all remaining intercomponent arcs still point forward. Each prefix visits only components <=j, each suffix only >=i; exterior SCCs are forced to their original side. In every interior component D, the pair of named subsequences is an arbitrary ordered two-cover, and every tuple of these covers gives a legitimate path. Therefore, with F the product of H for exterior components, the exact gain polynomial by the NUMBER of vertices before the new seam within the crossed interval is

G(z)=F X_A(a;z) Y_B(b;z) product_{i<k<j} C_{C_k}(z).

H(T')=H(T)-L+G(1). No extra relation between the cuts is necessary; the two halves meet only at the fixed b->a. This answers the full intermediate surplus question, including its distribution by the new seam position. For example C_D(z) >= H(D)(1+z+...+z^|D|) coefficientwise (split each original path at that indexed cut); the excess coefficients are exactly the named covers whose seam fails to be directed forward. For singleton D, C_D=1+z exactly. Similarly split A before a and B after b to obtain coefficientwise lower bounds by the actual old position polynomials of a and b. At z=1 this upgrades the injection to H(T')>=H(T)[1+product(|C_k|+1)]-L, and factorizes the complete surplus, rather than only giving that bound.

In particular, when the crossed interval consists wholly of singletons, the gain polynomial is z(1+z)^(j-i-1), encoding the actual Boolean before-set for the Fermat reversal. For a nonsingleton middle component, its two-cover polynomial is the exact replacement for the Boolean binomial factor. For a transitive multi-vertex bank its C_D=(1+z)^|D|, because H of every induced subset is 1; no assertion that a strong component has this Boolean distribution. This is a general compositional mechanism connecting marked posets, Fermat packets and actual tournament paths, not a numerical identification.

Independent replay of every labelled cross-SCC flip through n=5 compared each seam-position coefficient with literal new Hamilton paths: 3,212 reversals, zero disagreements.

## Sharp middle-component equality classification

For ANY nonempty tournament D, let D_D(z)=C_D(z)-H(D)(1+z+...+z^|D|). Then D_D=0 iff D is a singleton or the directed triangle. In fact the coefficient of z already detects every other case: [z]D_D=sum_v H(D-v)-H(D)>0.

Proof. This coefficient counts pairs (v,Q) where Q is a Hamilton path of D-v but its start beats v, so the singleton cannot be prepended. For reducible D of size >=2, take v in the final SCC and any Hamilton path of D-v, starting in the first SCC; its start beats v. For a strong D of size >=4 there exists a vertex v with D-v strong. Here is a short argument, avoiding a black-box pancyclicity assumption. Start with a directed triangle and choose a longest proper directed cycle C. If |C|<=n-2, no outside vertex can be inserted, so each outside vertex either dominates all C or is dominated by all C (a mixed vector has a cyclic transition permitting insertion). By strong connectivity both types occur and there must be an arc from a vertex x dominated by C to a vertex y dominating C; otherwise the latter class has no incoming arcs from its complement. If |C|<=n-3, insert x,y on a cycle edge to make a longer proper cycle, contradiction. If |C|=n-2, use a contiguous directed subpath on |C|-1 of its vertices, then x,y, then back to the first vertex of the subpath. This is a directed (n-1)-cycle, again a contradiction. Thus a directed (n-1)-cycle exists; its omitted vertex is v. Pick b->v (exists by strong connectivity); the strong D-v admits a Hamilton path starting at b, giving the required bad singleton join. The directed triangle has exactly three ordered covers at each cut size and all joins are forward. The singleton case is immediate.

Thus the lower-bound product is exact on the middle factors precisely when every intervening SCC is a singleton or a cyclic triangle. In every other middle SCC, the use of a singleton prefix alone already yields strict surplus. This statement does not impose an equality condition on the two *rooted* end factors X_a,Y_b, which must be checked separately. In particular a triangle is not just an arbitrary numerical factor 3: its actual path-cut carrier has zero algebraic excess, a property no larger strong tournament shares.

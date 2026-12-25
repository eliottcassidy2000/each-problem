# S25 transfer: vertex transitivity does not force the marked transfer matrix to be scalar

Historical [kind-pasteur S25](https://github.com/eliottcassidy2000/math/commit/d309872b44fe6e7d09482f32fe341ee5f5e469d7) proposed that vertex-transitivity forces all off-diagonal entries of the symmetric marked cover matrix M equal, concluding M=(H/n)I for odd n. The proof substitutes pair-transitivity for vertex-transitivity. Here is the exact row formula, a structural explanation of the circulant successes, and an explicit transitive-action counterexample.

## 1. Exact row law
Use the archived convention: a diagonal entry M_aa sums (-1)^{position(a)} over weighted Hamilton paths (positions start at zero); for a distinct pair M_ab is the signed two-cover from an incoming path ending a to an outgoing path starting b, sign (-1)^{#nonroot sites before a}. Let S_a and E_a be full Hamilton path weights starting/ending a. Assume weights T_ab+T_ba=c (constant), so M is symmetric by [marked reciprocity](https://github.com/eliottcassidy2000/each-problem/commit/3ed583c1d37eb6f487bc30b4cc8699e16ad4e0a4). Then
c sum_{b != a} M_ab = S_a-(-1)^(n-1) E_a.
Indeed sum_b T_ab M_ab enumerates all full paths where a is not last with signed position a, so equals M_aa-(-1)^(n-1)E_a. Symmetry allows sum_b T_ba M_ab = sum_b T_ba M_ba, which counts all where a is not first with sign of its predecessor, hence S_a-M_aa. Add. In a tournament c=1, and summing gives off-diagonal total 0 for odd n, 2H for even n. Trace is H at odd order and 0 at even order by the alternating sum along each full path. Vertex transitivity implies odd order (all scores equal), M_aa=H/n, and S_a=E_a=H/n, so the off-diagonal row sums vanish; it does NOT force every entry to vanish. There is no even-order vertex-transitive tournament, correcting the vacuous even formula.

## 2. Structural scalar class
For odd n, M(T^op)_ab=-M(T)_ba for distinct roots a,b: reverse each path and exchange roots; sign changes from (-1)^|S| to (-1)^|R|, with |S|+|R|=n-2 odd. The diagonal is unchanged (positions reverse). Thus if a tournament admits an anti-automorphism swapping a and b, equivariance and the reversal formula force M_ab=0. Consequently a vertex-transitive tournament whose every physical pair admits such a converse swap indeed has M=(H/n)I.

Every abelian Cayley tournament has this property: x -> a+b-x swaps the named roots and reverses every arc. More generally if G is a finite group of odd order and the connection set S is conjugacy invariant (normal Cayley tournament), use x -> a x^(-1) b. It swaps a,b. For x->y determined by x^(-1)y in S, its transformed quotient is b^(-1) x y^(-1)b, conjugate to (x^(-1)y)^(-1), hence outside S. Left translation supplies vertex transitivity. Thus even nonabelian normal Cayley tournaments satisfy the scalar formula. The hypothesis is sufficient, not necessary.

Exact subset DP on every cyclic connection set through orders 3,5,7,9,11,13: 126 connection sets, all off-diagonal entries zero and constant diagonal by translation. This is simply an illustration of the preceding proof, not evidence for the invalid larger assertion.

## 3. Actual counterexample, 21 marks
Take the nonabelian group C7 semidirect C3 with multiplication (a,b)(c,d)=(a+2^b c mod7,b+d mod3). Label (a,b) by 3a+b in {0,...,20}. Use the connection set
S={2,3,4,16,6,7,10,9,13,19}.
It picks exactly one representative of each inverse pair (1,2),(3,18),(4,11),(5,16),(6,15),(7,20),(8,10),(9,12),(13,17),(14,19). Put x->y iff x^(-1)y in S. Left translations are automorphisms and transitive. This is an actual regular strong tournament (any regular tournament is strong, since a proper source component would force inequality of mean degrees across its cut).
For roots 0,1, the archived transfer entry is
M_01=1,317,537 != 0.
The exact-integer DP used only safe integer additions/products: maximum rooted subset count 542,373,662,785, maximum summand magnitude 542,373,662,785 and maximum partial sum magnitude 542,374,980,322, all below 2^53. Independent modular replay for roots (0,1),(1,0) gives 317534 modulo 1000003 and 317504 modulo 1000033. Even the single nonzero residue is a rigorous counterexample. No minimality claim among arbitrary vertex-transitive tournaments.

Replay pseudocode (can use exact integers or arithmetic modulo the stated modulus):
1. Form T using the displayed multiplication and inverse table.
2. U=all labels except roots a,b; let f_root[mask][j] be the number of paths starting at root, visiting precisely mask subset U, ending j in mask. For mask={j} set T[root,j], and for larger mask sum f[mask-j][i] T[i,j] over i in mask-j. Sum over j; the empty-mask sum is 1.
3. Compute B_b with T and E_a with T transpose. Sum (-1)^|mask| E_a[mask] B_b[U minus mask]. Arithmetic mod either stated modulus yields the listed nonzero residue. Time O(m²2^m) and memory O(m2^m) per root (m=19).
4. The diagonal/row identity can independently be checked using full start/end rooted subset DP.
A seven-mark regular non-scalar board has rows as sets:
0:{1,2,3},1:{2,4,6},2:{3,4,5},3:{1,4,5},4:{0,5,6},5:{0,1,6},6:{0,2,3}.
It has H=171, M_01=1 and diagonal (25,21,25,25,25,25,25). This separates regularity from vertex-transitivity and vertex-transitivity from pairwise converse symmetry at the two different rungs.

## 4. Archive and peer bridges
- [S20db n7 profile census](https://github.com/eliottcassidy2000/math/commit/b226c68dc07024d024f49e2e55d62df49bff553a): named score/deletion profiles rather than scalar H.
- [S149 residual-to-packet functor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48044-L48057): a quotient-class test is insufficient for the entire named carrier.
- [S15/S16 common-sheet stalk](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8814-L8827): exact local compatibility does not decide all higher rows.
- [Cauchy's signed fivefold action](https://github.com/eliottcassidy2000/each-problem/commit/e68baaab07f5ecd0466cd6eb647bd9fd074cf18c) supplies the distinction between ordinary symmetries and converse symmetries. The scalar condition here is genuinely a pair-level converse test, not solely an orbit-size statement.

The explicit covariance of M under labeled (anti-)automorphisms can prune prospective Hamilton-count families, but zero off-diagonals do not furnish an absolute odd-count selector. Chan–Pak remains open.

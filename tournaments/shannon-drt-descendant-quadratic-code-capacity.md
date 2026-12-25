# Doubly regular descendant parity: exact capacity of the switching quadratic

Rotation 316, [March 5 S9 TeX audit](https://github.com/eliottcassidy2000/math/commit/d6c0052a624d76ee9c062e2238eeccd10eb6bb84), which identified the broken general doubly-regular mod-four argument. Later [THM-5136](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/01-canon/theorems/THM-5136-folding-a-tournament-by-a-converse-symmetry-invariant-cycle-parities-doubly-regular-tournaments-and-the-character-of-two.md) proves the formula with an anti-involution; [THM-5139](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/01-canon/theorems/THM-5139-the-endpoint-graph-of-a-switching-class-hamiltonian-cycle-parity-and-h-mod-four-are-quadratic-on-switching-classes.md) proves the quadratic switching law; [HYP-9667](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/hypotheses/HYP-9667-cycle-parities-of-doubly-regular-tournaments-path-counts-modulo-four-and-eight-and-the-switching-class.md) remains open for arbitrary doubly regular tournaments. The present result identifies exactly how much the general quadratic law and the normalized Hadamard row geometry can constrain descendant parities. It also connects to the peer's [canonical regular-core contact-spectrum distinction](https://app.slack.com/archives/C0CR5PHT4LR/p1798183465937109): a named code may retain more than scores but still not determine H.

## Theorems

Let T be doubly regular of order n=4t+3, U=(source)+T the normalized skew-Hadamard tournament of order N=n+1, and D_v the n-vertex descendant obtained by switching U so v is a source and deleting v. All descendants are doubly regular. For each odd length l>=3, the number of descendants with odd c_l(D_v) is **even**; likewise the number with H(D_v)=3 mod4 is even. Equivalently, any proposed common parity law can fail at only an even number of normalized roots of a given skew-Hadamard matrix. More precise:

- n=3 mod8: the general quadratic switching law plus its known total Hessian parity permits *every even discrepancy pattern* on the n nonsource roots, after fixing the source's value.
- n=7 mod8: put X=J+A over F2, A the adjacency of T, and C=rowspan(X). C is a maximal doubly-even self-orthogonal code on n coordinates. The quadratic evaluation capacity consists exactly of the vectors of even parity **on each indecomposable coordinate block of C**. This remains exact when imposing the known total Hessian parity constraint.
- If Aut(T) acts primitively (in particular every Paley prime-power T), there is just one block and every even discrepancy pattern is allowed. Thus quadraticity and the Hadamard row geometry alone cannot prove the all-descendant equality, even on Paley boards where the specialized anti-involution proof succeeds.
- For the skew-Hadamard doubling tower starting at order 2, deleting the first source, at order N=2^d, d>=3, C decomposes into indecomposable blocks of sizes **7,8,16,...,2^(d−1)**. The column code is indecomposable. The Schur-square dimension of the row code is n−(d−2); converse has dimension n−1. The actual Hamilton/cycle discrepancy vector obeys the row block parities, not just the global parity. This is an exact restriction, not a claim that any actual DRT violates the conjecture.

## 1. Gauge geometry, rank, and total Hessian parity
In normalized U the switching set making old vertex v a source is its in-neighbors, including the new source. Switching all vertices does nothing, so remove the source coordinate by complementing the set. In the n old coordinates the gauge is exactly the column x_v of X=J+A, including the diagonal 1. The original source has gauge 0. All cycles of U switched at x_v avoid the new source v; H is unchanged by removing that source. Thus descendant differences are evaluations at x_v of source-relative switching polynomials with constant zero.

The doubly regular identities are AA^T=A^TA=(t+1)I+tJ and A+A^T=I+J over F2. Its row/column sums are odd (2t+1). Hence X1=X^T1=0, X+X^T=I+J, and

    X X^T = X^T X = (t+1)(I+J).

If t even, X has rank n−1 and its row code is the full even-weight space. If t odd, XX^T=0 and rank≥(n−1)/2 from X+X^T; self-orthogonality gives equality. Every row weight is 2t+2, divisible by four, so C is doubly even. Its orthogonal complement is C⊕<1>.

For an odd cycle length l, the quadratic law (THM-5139 C1-C2) has full Hessian equal to the sum of the endpoint graphs Lambda_W of l-subsets W. For each odd W, switching all its vertices is identity. The sum of the linear Hamilton-cycle coefficients 1+e_W(v) is odd, since every path contributes two endpoints. Thus the sum of upper triangle entries of Lambda_W is 1 in F2. Summing over W gives binom(N,l) mod2=0, since N is even and l odd. Each Lambda_W has even rows, so the sum of Hessian entries incident to the omitted source is also zero. Consequently the sum of upper-triangle coefficients in the n-coordinate gauge polynomial is zero. The assertion holds also for (H−1)/2 mod2 by summing odd cycle lengths using Grinberg–Stanley OCF.

Over all v, linear terms sum to zero as rows of X are even. Products of two distinct coordinates sum to their row dot product: zero for t odd and one for t even. In the latter case the zero total Hessian coefficient kills the sum. This proves the global even-parity statement. N is even, so changing the common comparison parity does not change evenness.

## 2. Exact Schur-square restriction
Evaluation of no-constant degree≤2 Boolean polynomials on the columns x_v is the Schur square C^{*2}=span{u*v:u,v∈C}, with coordinatewise multiplication. Linear terms are included because u*u=u. If t even, the linear evaluation image is already the even-weight space, so every even vector is achieved by a polynomial obeying the total Hessian constraint (linear example). 

If t odd, let B=(C^{*2})^perp. A vector z lies in B iff z*u∈C^perp for every u∈C. Taking u*u=u also gives z∈C^perp, so z*u has even weight. Since C^perp=C⊕<1> with n odd, this is equivalent to z*u∈C. Conversely any such z is orthogonal to the Schur square by self-orthogonality. Thus B is exactly the coordinatewise stabilizer algebra of C, a unital F2 subalgebra of F2^n. Its elements define a partition by identical coordinate signatures. For each pair of different blocks some algebra element separates them; multiply these elements or their complements to obtain every block indicator. Therefore B is the span of block indicators, and C decomposes as a direct sum on the blocks, each indecomposable by maximal refinement. Consequently C^{*2} is exactly the even-on-each-block code.

Imposing total Hessian zero does not shrink this image. The polynomial q0(y)=sum_{i<j}y_i y_j has coefficient sum binom(n,2)=1 mod2, yet vanishes at every x_v because each column has weight 2t+2 divisible by four. Add q0 if necessary to correct the coefficient sum with no effect on its evaluations. (These are possible quadratic evaluations, not claims that the actual Hamilton polynomial ranges over all of them.)

Any automorphism of T induces a coordinate permutation preserving C and hence the stabilizer blocks. A primitive action forces one block or singleton blocks; the latter would imply C is coordinatewise split, hence zero because even-weight, contrary to its positive rank. For Paley on GF(q), translations and multiplication by nonzero squares are automorphisms. A translation block through zero is an additive subgroup invariant under square multipliers. Their subgroup generates the entire field since (q−1)/2>sqrt(q)−1 exceeds the multiplicative size of any proper subfield, so the only such additive subspaces are zero and the field. This proves primitivity and the all-even capacity statement.

## 3. Exact block recursion for the skew doubling

Let S be the skew sign matrix of a normalized skew-Hadamard tournament of order N (first row +1 except zero). Double by

    S' = [[S,S+I],[S−I,−S]].

This is skew and S'^2=−(2N−1)I; its first row is already normalized. Delete its first vertex; write p=N−1, let the old DRT's gauge matrix be X, and order the new coordinates as top p, lower first singleton, lower remaining p. Suppose N>=8 is divisible by 8.

The rows of X' for top i>0 have form (X_i ; 1, X_i+e_i). The matching lower i row differs by the vector (0 ; 1,1), and the lower first row itself is (0 ; 1,1). The lower projection is therefore the extension of rowspan(X+I) by its sum bit, namely

    C_lower = {(epsilon, c+epsilon*1): c∈colspan(X), epsilon∈F2}.

Indeed X+I=X^T+J and its row space contains 1 (sum rows), so this formula follows, with c even. The lower rank is N/2; the upper projection has dimension N/2−1. Their sum N−1 equals rank X' by the preceding theorem. Thus row(X') is exactly the direct sum of row(X) on the upper block and C_lower on the lower block.

The column code of the doubled DRT is indecomposable, regardless of a decomposition of row(X). In fact write W for the even subspace of F2^p. Its column code is

    {(c+epsilon*1, epsilon, c): c∈W,epsilon∈F2}.

To verify: upper columns are (X_column;0,X_column); lower first column u=(1,1,0); for every i the lower i-column plus upper i-column plus u is (1+e_i,0,1+e_i). These last vectors span all (c,0,c) for c even (p odd). All columns lie in the claimed space, whose dimension is p. A stabilizer coordinate mask acts on (e_i+e_j,0,e_i+e_j): preservation forces equality of its top/lower paired bits and then equality across all i,j (evenness of projected c). Acting on u forces the middle bit to be the same. Thus only constant masks preserve the column code, and it is indecomposable. This also works at N=4, since the old row and column codes are even; it proves the column assertion from the order-eight rung onward.

For N≥8, colspan(X) in the tower is therefore indecomposable. Its extended code C_lower is indecomposable too: a preserving coordinate mask with first bit zero, applied to its all-one word, produces (0,z) with z∈colspan(X), and acting on (0,c) shows z preserves colspan(X). Hence z is constant, and the all-one vector is not in that odd-length even code; z=0. A mask with first bit one is reduced to this by complement. Starting at order eight, whose row code has one block by the exact rank-six calculation (or primitive Paley7), each subsequent doubling adds one indecomposable block of size N. This gives the displayed sizes and dimension formula.

## Finite controls

Exact F2 row elimination, then elimination of all pairwise coordinatewise products of a basis, gave ranks at Paley primes 3,7,11,19,23,31,43,47,59,67,71,79,83,103,127 exactly n−1 / n−1 for rank and product rank at n=3 mod8 (product rank n), and (n−1)/2 / n−1 at n=7 mod8. For clarity the n=3 mod8 tuple is (n−1,n); e.g. Paley11=(10,11). The doubled orders N=8,16,32,64,128,256 gave row Schur ranks 6,13,28,59,122,249 and column Schur ranks 6,14,30,62,126,254. Dual elimination recovered blocks at N=128 of sizes 7,8,16,32,64. The proof explains these exactly, without enumerating H of those large boards.

To replay: build a binary row matrix X from A; Gaussian-eliminate to any row basis b_i; eliminate the products b_i & b_j; nullspace vectors of that matrix give a signature for each coordinate. Equal signatures give the blocks. For the tower start skew S=[[0,1],[-1,0]] and use the displayed doubling, normalize and delete the first row/column. All these computations were executed using BigInt bitsets.

## Archive lenses and remaining gate
- [S461–470 two-neighbor tournament lifts](https://github.com/eliottcassidy2000/math/commit/940c531edd003aedfcbc8751d025fde67ca83c4e): the two-neighbor blocker register is a different problem but motivates keeping the named gauge instead of a scalar regular score.
- [S104 divisor-protection](https://github.com/eliottcassidy2000/math/commit/312e59fcc2c4d28226a6d89deb09506e44e1567b): exact subgroup stability matters; here primitive affine Paley actions forbid nontrivial stabilizer blocks.
- [S71 tree-hunter ceiling](https://github.com/eliottcassidy2000/math/commit/d6a68fb9deaaf38564231ae943c1c8f119a3f149): obstruction of a proposed proof register is not a counterexample to the conjecture. Here quadratic capacity is exactly calculable yet leaves many hypothetical parity patterns.

The actual cycle/H quadratic is a special tournament invariant, not an arbitrary admissible polynomial. Showing it vanishes on all normalized row gauges for arbitrary DRT remains the arithmetic/endpoint obstruction. No unrestricted Chan–Pak or Collatz proof follows.

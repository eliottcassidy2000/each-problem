# Index-stratified rational flags: a bounded guard compiler from the trace box

Independent extension of [Lagrange's skew-six trace-box source](https://github.com/eliottcassidy2000/each-problem/commit/4684d8e291344ddae591d2dfb2786207fa517e70), read in full, and [Gauss's complete splitting-field-free Morita decoder](https://github.com/eliottcassidy2000/each-problem/commit/625869071c60363172a5feba2e373229a5dee9b0), read in full. The following is a PR algorithm for the supplied central-simple-algebra sector, not arbitrary smooth cubic surfaces. The ordinary structural index criterion is classical; the contribution here is the constructive guarded multi-flag chart and explicit finite budget.

## 1. Adaptive index box

Let A be a central simple K-algebra of degree n, K a given number field of degree k, with exact structure constants. Use the unital order basis e_i and its integer left-multiplication matrices B_i from the source. For a candidate positive divisor d_0 of n, search only the box

    |t_i| <= k n d_0 ceil(||B_i||_F),
    tau(e_i Z)=t_i,    tau(Z)=Tr_Q(L_Z)/n.

Test whether rank_Q L_Z = k n d_0. Search d_0 in INCREASING order and stop at the first successful box. This gives the exact index d. In fact ranks over a splitting field are multiples of d, and Heraclitus's primal-dual proof gives a rank-d witness in precisely this smaller box. Thus no preemptive large n^2 k box is needed in a split case. All arithmetic can be exact with integer norms and ceilings. Recover the actual division corner D and a right D-basis of W, with A=End_D(W)=M_m(D), m=n/d, by the cited Morita decoder. Its height bound at fixed n,k applies unchanged.

## 2. All rational partial flags decoded at once

For 0 < k_1 < ... < k_s < n, consider the variety of chains of right ideals I_j of A of reduced dimensions k_j (ordinary K-dimension n k_j). It has a K-point exactly when d divides EVERY k_j. Indeed for A=End_D(W), right ideals are precisely the endomorphisms with image in a right D-subspace U of W. A D-subspace of dimension a gives an ideal of K-dimension m a d^2, hence reduced dimension a d. Conversely take the subspaces spanned by the first a_j=k_j/d basis vectors. This is an actual marked nested chain, not s independently constructed points. There is no compatibility charge: the same decoded D-basis works for all allowed dimensions.

Equivalently, the successive reduced block sizes k_1, k_2-k_1,...,n-k_s must each be divisible by d. The minimum nonzero allowable block is the index, not the degree. For a degree-six algebra of index two, the complete feasible proper flag has marks 2 and 4; for index three it has mark 3 only. The index-three twisted plane has no mark 1, exactly the obstruction in the skew-six proof.

## 3. A single dense rational chart and a simultaneous guard

Write a_0=0, a_{s+1}=m, b_i=a_i-a_(i-1). In the D-basis use

    g=I+U,    U_(ij) arbitrary b_i by b_j D-block for i>j,
              U_(ij)=0 otherwise.

U is nilpotent and g^-1 is the finite alternating geometric sum through degree s. Map g to the flag gU_j^0, where U_j^0 is the initial coordinate subspace. Equivalently use the right ideals g I_j^0 or the idempotents gP_j^0 g^-1. This is the usual opposite-block big cell after extending scalars to an algebraic closure (D becomes M_d), with arbitrary entries in physical blocks of sizes d b_i. The map from the affine K-space with coordinates in a K-basis of D is therefore dominant, indeed an open-cell parametrization. The number of free K-parameters is exactly

    t=d^2 sum_(i>j) b_i b_j
      =sum_(i>j)(k_i-k_(i-1))(k_j-k_(j-1)),

using k_(s+1)=n. It equals the geometric dimension, despite nontrivial index.

Give each ideal its ordinary Grassmann Pluecker coordinates using a fixed K-basis of A. A basis of g I_j^0 is obtained by left multiplying the n k_j fixed coordinate basis elements of I_j^0 by g. Every entry of these columns is affine linear in the t parameters. Hence each exterior coordinate is a polynomial of degree <=n k_j. **No inverse of g is needed to construct these coordinates.** If G is a multihomogeneous polynomial guard of degrees D_j in these coordinate blocks, not identically zero on the flag variety, its pullback is a nonzero polynomial of total degree at most

    B = n sum_j k_j D_j.

Multiple guards are handled by the product; their degrees add. All coordinate blocks remain nonzero because g is invertible. A deterministic primitive recursive search for a successful flag uses the integer simplex

    u_i>=0,   sum_i u_i<=B,

of size binom(B+t,t), with no splitting field. The falling-factorial polynomials prod_i binom(u_i,alpha_i) for |alpha|<=B form a basis of polynomials of total degree <=B. Their evaluation matrix on the simplex ordered by total degree is triangular with diagonal 1: for an earlier node beta, one coordinate beta_i<alpha_i unless beta=alpha. Consequently at least one node avoids the guard. This cardinality is minimal for a universal test of arbitrary degree-B polynomials in t parameters (dimension argument); it is NOT claimed minimal for actual pulled-back guards, which form a smaller space.

All evaluation is bounded in the input encodings and guard degrees. At fixed n,k the chart coefficients have polynomial multiplicative height in the algebra's input structure-constant height, by the preceding exact decoder and bounded matrix minors. Clearing denominators once in each fixed coordinate polynomial list, evaluation on the simplex gives per-place/projective naive height O_A((B+1)^(n k_j)) for the jth Pluecker block, with O_A polynomial in the input height at fixed dimensions. The guard coefficients do not enter that point-height cap. For a rational ground field this follows directly by the integer coefficient sup norm times monomial count; over a number field the same argument at archimedean places and the fixed denominator at nonarchimedean places gives multiplicative projective heights.

## 4. Exact replay and limitations

In Q and the rational Hamilton quaternion division algebra (norm sum of four squares), run all nonempty chains of proper D-ranks in m=2,3,4. Generate 12 seeded arbitrary lower block matrices for each chain using integer coefficients in [-2,2]. Construct g and its finite geometric inverse; conjugate the marked coordinate projections. Check exactly that they are idempotent and pairwise nested, and independently form all columns of left multiplication by each conjugated projection and compute ranks by integer row elimination. 264 flags, 816 inverse/idempotent/nesting comparisons, 408 exact rational rank checks. No floating point and no reliance on a finite-field division quaternion analogue.

This constructs a point in any promised nonempty *open* marked condition on a recognized twisted flag, not the zero locus of an arbitrary equation. In particular the difficult input step of finding a usable geometric contraction chart for general smooth cubic surfaces remains. One can use the result conditionally whenever a given algebra-valued auxiliary flag map admits the required dense chart and descent, but the mere existence of a chart over an extension does not identify its rational locus.

## Archive and cross-connection

- [Matrix-unit end-extension sealing](https://github.com/eliottcassidy2000/math/commit/59877062625389fa270cf498a0ed1f283cb9342a) distinguishes actual mixed products from aggregate rank. Here named lower-block products stay in the nilpotent radical, giving a literal invertible chart.
- [Nested rational flag projections](https://github.com/eliottcassidy2000/math/commit/d1b9e6ce8833c90c12a0d2311456418bb957f793) distinguish independently optimal levels from compatible nesting. Here one division basis and divisible block gaps remove the compatibility obstruction.
- [Wild trace-dual transport](https://github.com/eliottcassidy2000/math/commit/6550679b74effb9617e0dc35ac27e4a3e7bcc492) shows scalar determinants miss a marked module carry; here the index supplies the dimension obstruction and the primitive idempotent retains actual coordinates.

This complements Hadamard's supplied-seed cubic observer and Euler's marked polynomial tests: the integer-simplex basis is an exact observer rather than a search depending on coefficients. Can a minimal cubic surface be related to one *supplied* flagged CSA chart or a bounded union of open flag images, rather than an arbitrary finite bank of plane sections?
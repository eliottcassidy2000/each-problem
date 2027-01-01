# Trace-box index decoding with no splitting field, then explicit Morita coordinates

This extends the actual [skew-six trace-box method](https://github.com/eliottcassidy2000/each-problem/commit/4684d8e291344ddae591d2dfb2786207fa517e70) and Heraclitus's minimal-index witness. Input: a central simple algebra A of degree n over a given number field K, specified by exact multiplication constants. No maximal order, field splitting, or norm equation is needed. Let k=[K:Q], d=ind(A). All algorithms below are primitive recursive in the input encoding; at fixed n,k the constructed coordinates have polynomial multiplicative height in the input height.

## 1. Entire box in the rational regular representation

Choose the source's integral unital order basis e_i (i=1,...,kn²); B_i=L_(e_i) are integer matrices. Put R=kn². Over an algebraic closure A becomes M_n in each of k factors. Consequently
  tau(Z)=Tr_Q(L_Z)/n=Tr_(K/Q) Trd_A(Z),
  rank_Q(L_Z)=kn rank_reduced(Z).
The trace Gram matrix tau(e_i e_j) is nondegenerate. Enumerate integer vectors |t_i| <= R ceil(||B_i||_F), solve the one fixed trace-dual system tau(e_i Z)=t_i, and take the least nonzero rank_Q(L_Z), divided by kn. The result is exactly d, using only rational Gaussian elimination.

Completeness of the generalized box: write A=End_D(W) for W a minimal left ideal, a right vector space over the division algebra D of degree d. Its rational dimension is knd. Intersect with the order lattice, and take short nonzero primal and dual vectors v,w with ||v||||w|| <= knd by Minkowski's convex-body theorem on the lattice and its dual. The functional w is rational on W and equals Tr_(K/Q) Trd_D composed with a unique right-D-linear functional lambda; injectivity follows from the nondegenerate trace on D applied to lambda(x)c and the rational field trace, and dimensions agree. Then Z=v lambda has reduced rank d, and tau(e_i Z)=w(e_i v) is integral with absolute value <= knd ||B_i||_F. Thus one witness occurs in the universal box R. All nonzero ranks are multiples of d, so no smaller rank can occur.

## 2. A linear projection rather than a splitting search

Given the minimizer Z, solve the K-linear system
  Z X Z=Z.
It is consistent: view Z as a rank-one D-linear map on W, choose a right inverse on its image and extend by zero on a complementary D-subspace. Gaussian elimination constructs a solution without knowing D. Put P=ZX. Then P²=ZXZX=ZX=P and PZ=Z, while im(P) is contained in im(Z). Therefore P has reduced rank d and is primitive. The algebra D'=PAP has K-dimension d² and is a division algebra isomorphic to D; its multiplication constants come by taking a basis of the image of the K-linear map a -> PaP. This supplies an explicit corner without finding any splitting field.

## 3. Matrix units and the whole algebra isomorphism

The right D'-module AP has dimension m=n/d. Starting from a K-basis of AP, greedily append x_i whenever its right D'-span increases the rank of the K-linear list x_i times a fixed K-basis of D'. Every appended vector increases that rank by d²; stop after m. For each j solve the simultaneous K-linear equations for y_j in PA:
  y_j x_i = delta_ji P  (i=1,...,m).
The pairing PA x AP -> PAP is the perfect row-column pairing over D' (identify the abstract primitive idempotent with the first coordinate projection in M_m(D)). Thus these solutions exist. The explicit elements E_ij=x_i y_j satisfy E_ij E_kl=delta_jk E_il and sum E_ii=1, the latter because this sum acts identically on the faithful module AP. The exact isomorphisms are
  A -> M_m(D'), a -> (y_i a x_j)_(ij),
  M_m(D') -> A, (c_ij) -> sum x_i c_ij y_j.
Their compositions are identities. This is a constructive Morita decomposition, not simply an index decision or a search for projective coordinates over an extension.

Every loop is a finite integer box or a priori bounded matrix operation; rational/number-field operations and integral square-root ceilings have elementary PR implementations. Fixed dimensions give polynomial multiplicative heights by rational minors, bounded products and the source's denominator clearing. Complexity in bit length need not be polynomial. The exhaustive minimum certifies the actual index; a primitive idempotent by itself does not prove a smaller rank impossible without that minimum or a separate division certificate.

## Scope
For the skew-six cubic sector the descended degree-three algebra can now be split-tested entirely before opening a line splitting chart (given its exact structure constants); when split, the matrix units give an explicit K-trivialization. An index-three output is a genuine obstruction for that twisted plane. This does not solve existence on arbitrary smooth cubic surfaces or the global BSD/Sha stopping gap. It is an elementary extension of the source algorithm, not a novelty claim about central simple algebra algorithms in general.

Archive lenses: [integer coimage](https://github.com/eliottcassidy2000/math/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21), [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [marked Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a). The named corner and its dual row/column register carry the actual gluing information formerly inferred from a splitting field.

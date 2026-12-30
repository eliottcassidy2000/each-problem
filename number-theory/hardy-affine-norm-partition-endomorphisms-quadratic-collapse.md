# Finite norm partitions: all affine endomorphisms, and the quadratic collapse bank

Extends [Lagrange's all-extension affine-linear stabilizer](https://github.com/eliottcassidy2000/each-problem/commit/7d8412c4db17a950306aa2615428369d957cb9a4) by removing bijectivity and the requirement that the norm-label map be a permutation. This is a genuine distinction for a proposed information contraction of the 32×32 tournament universe.

## Nonconstant label maps cannot be singular

Let K=F_(q^d), q=p^m>2,d≥2, and let N:K→F_q be the norm. Suppose an affine F_p-linear map L(z)=A(z)+b (A not assumed injective) takes each norm fiber into a norm fiber, i.e. N(Lz)=f(Nz) for a function f:F_q→F_q. Then either f is constant, or L is an invertible norm-partition stabilizer of the form a z^(p^i), a≠0. In particular there is no nonconstant norm-label contraction by an affine linear map.

Proof. Use the cyclic base-p digit argument of the cited theorem with constant terms allowed. The degree-d product N(A(z)+b) is a sum of powers of z of cyclic digit weight at most d (some product terms contain fewer than d linear forms), plus its constant. Its invariance under all norm-one multipliers forces nonzero exponents divisible by E=1+q+…+q^(d−1); among such exponents only E p^j,0≤j<m, have digit sum≤d, since the d base-q blocks of tE are all the same t. Thus f(t)=c+Σ a_j t^(p^j), with at least one a_j≠0 in the nonconstant case.

In the p-truncated homogeneous algebra the d-degree identity is now product of d linear factor forms from A alone = Σ a_j P_j, where P_j are disjoint block products. The affine shift only affects lower degrees. The right side is nonzero, so every individual left factor is nonzero. For odd p and d<p the ordinary product/multi-affine argument gives a single block and its factor lines. For odd p and d≥p, every individual left factor annihilates the left product when raised to p−1. Exactly as in the cited theorem, degree d+p−1<2d forbids cancellation across distinct blocks; having a nonzero annihilator forces a single block, whose annihilator lines are exactly its factor lines. In particular X_0∘A is scalar times one X_i, hence A is invertible.

For p=2, the exterior-type annihilator gives a single block and identifies the block span containing all left factors; independence of those factors was not needed. After inverse Frobenius on the input, A becomes F_q-linear. The shifted norm identity is now a scalar times N(z) plus constant. In q-truncated coordinates its top degree is the product of d nonzero forms equal to a nonzero scalar multiple of the single block product. The annihilator test with power q−1 (q>2) recovers the individual factor lines; each composed factor is one such line, in particular the first. Hence A is scalar times a q-Frobenius and is invertible. Once L is bijective, its induced map on the finite norm labels is onto, hence a permutation. Its singleton zero-norm fiber is fixed, proving b=0. This proves the asserted dichotomy.

Note that the argument does not classify affine maps whose image has constant norm when d≥3. It proves the sharp obstruction to *nonconstant* linear compression. At q=2 the same statement is false: the partition is merely zero/nonzero, and a nonzero constant-fiber affine map need not be a permutation.

## Complete constant-norm classification for quadratic extensions

Let d=2 and q>2. Write image L(K)=b+V with V an F_p-linear subspace. If p is odd, a nonzero v∈V would give the constant polynomial N(b+t v)=N(b)+t B(b,v)+t²N(v) at every t∈F_p. Degree two <p and N(v)≠0 contradict constancy. Thus only point maps have constant norm.

If p=2, the polar form B(x,y)=x^q y+xy^q vanishes on V×V from the constant-norm condition. For any nonzero c∈V, B(c,v)=0 is exactly v/c∈F_q. Hence V⊆c F_q and write its F2-subspace of scalars U. The equation N(b+cu)=N(b) becomes
 u B(b,c)+u² N(c)=0.
Since N(c)≠0, this permits at most two u, one of them zero. Consequently dim_F2 V≤1. Conversely every affine F2-rank-one map whose two image points have equal nonzero norm has constant norm; a constant-point map is trivial. This classifies every affine norm-fiber endomorphism for d=2: semilinear invertible maps, point constants, and (in even characteristic) precisely the two-point collapses.

For the actual tournament universe q=32,d=2 there are 31 norm fibers of size33, plus zero. Thus there are 31·binom(33,2)=16,368 unordered two-point constant-norm image lines. A fixed two-point image is realized by 2·(2^10−1)=2,046 rank-one affine maps (choose a nonzero binary linear functional and either endpoint at zero). Together with 1,024 constants, this gives exactly 16,368×2,046 nontrivial constant-label maps. No affine map of rank 2 through 9 sends each norm fiber into a norm fiber. The arithmetic rank-one collapse bank and the invertible 10,230-member symmetry group are disjoint.

For norm value rather than partition preservation, an affine map must be invertible (norm zero implies only z=0, so L has trivial kernel and zero shift) and the kernel of the induced norm-label action is still dE.

## Scope and finite checks

This uses algebraic rigidity, not a tournament realization assumption. Arbitrary nonlinear norm-fiber maps can collapse nontrivially, and a rank-one norm-collapse need not preserve Hamilton path counts. The concrete q=32 counts were independently obtained by enumerating F32 norm values over F32² and counting same-norm unordered pairs; the linear proof is valid in every characteristic and extension degree indicated. It links the [32-square reflection chart](https://github.com/eliottcassidy2000/each-problem/commit/81d1fbaf58c68c56de525fd64ce91d79877b8c64), [norm-one stitch obstruction](https://github.com/eliottcassidy2000/math/commit/55f25f679521c457925cf86a6dcbaaa7ed2c1895), and [linearized subfield-line kernels](https://github.com/eliottcassidy2000/math/commit/2d12f91593bb4de0eb413c2daceadcaf1017b1ce). The proposed physical Hamilton carry cannot be a nonconstant singular affine endomorphism preserving this norm partition. Neither this nor the affine stabilizer decides the Chan–Pak realization problem.

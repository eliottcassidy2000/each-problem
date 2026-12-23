# S116: exact finite-field singular mass and rank stratification off the norm cone

2026-12-23. All odd prime powers q, for the integral 16-dimensional Cayley–Dickson multiplication convention of the historical source. No real positivity assumption is transported to finite fields. This adds exact density and rank information to the archive's bad-prime test.

Source: [S116 tower determinant](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/tower/TOWER_DEFECT.md). Its integer polynomial is det L_x=N^4(N²−4Δ)^2, where x=(a0+A,b0+B), A,B in the seven-dimensional imaginary space, N=a0²+b0²+A·A+B·B, Δ=(A·A)(B·B)−(A·B)^2. Let ε=χ_q(−1).

## Exact answer

Define

    K=q^5(q^6−1),
    T=q(q−1)(q²+(1+ε)q−2).

Then the exact number of x with singular left multiplication is

    q^15+(q−1)q^7 + K T.

The first summand is the entire N=0 cone. On the disjoint locus N≠0, N²=4Δ:
- rank 12: exactly K(q−1);
- rank 14: exactly K(T−q+1).

Thus almost all modular quartic singularities have nullity 2, not the classical real nullity 4. The exact real-style cone is the rank12 part off N=0. This is a finite-place distinction, not an assertion that singularities over R are generic.

## 1. Count the Gram frames

Fix trace τ and nonzero determinant δ of a symmetric 2x2 Gram matrix. Every nonsingular Gram matrix is realizable by two vectors in F_q^7, and the number of ordered realizations is exactly K, independent of its discriminant. To check this without group-order assumptions, diagonalize the form by a change of its two named basis vectors to diag(u,v), both nonzero. For the dimension-seven form of determinant1, the count of A with A·A=u is q^6+χ(-u)q^3. Its orthogonal complement has dimension6 and determinant squareclass 1/u, so the count of B there with B·B=v≠0 is q^5−χ(-u)q². Their product is K. The standard finite quadratic-form counts follow by additive-character orthogonality: diagonalize, use the one-variable Gauss sum and G(χ)^2=χ(-1)q, and separate the zero Fourier parameter. These counts need no isotropic-versus-positive distinction.

For fixed N=s≠0 and fixed scalar coordinates a0,b0, write S=a0²+b0². Our Gram matrix has trace τ=s−S and determinant s²/4. With its diagonal difference u and twice its off-diagonal entry v, the condition is

    u²+v² = (s−S)²−s² = S(S−2s).

The number C(w) of two-square representations of w is C0=q+(q−1)ε for w=0 and C1=q−ε for w≠0, by the same quadratic form count (or by split factorization and nonsplit norm fibers). Thus the total number of scalar/Gram choices is

    C0(q−1)C0 + (q²−C0)[C0+(q−2)C1] = T.

Indeed when S=0 every nonzero s gives w=0; when S≠0 exactly s=S/2 gives w=0. Since the determinant s²/4 is nonzero, the K formula applies to every Gram. This proves KT. The count of zeros of the 16-dimensional split-discriminant sum-of-squares form N is q^15+(q−1)q^7 by the even-dimensional Gauss sum formula. Its union with the disjoint KT locus proves the exact number of singular matrices.

## 2. Why the generic modular nullity is two

On N≠0,Δ=N²/4, the frame spans a nondegenerate quaternion H=span{1,A,B,AB}. This follows from the octonion alternative identities and the nondegenerate Gram determinant: the imaginary commutator part has nonzero norm and is orthogonal to A,B. Over a finite field any nonsingular quaternion algebra is split (equivalently the four-dimensional norm is isotropic; a nontrivial isotropic vector precludes division, and a finite-field quaternion is central simple). Choose a norm-one element perpendicular to H; its four-dimensional nondegenerate complement represents 1 by the same finite quadratic-form formula. The algebraic doubling calculation in the archive separates the eight-dimensional H⊕H block, invertible since N≠0, and on Hℓ⊕Hℓ the second block is

    (u,v) -> (u a+v bar b, v bar a−u b).

Identify H with M2(F_q). If N(a)≠0 solve u=−v bar b a^-1 and reduce the kernel equation to right multiplication by the quaternion

    D = N(a) bar a + bar b bar a b.

As the block is singular, D is a singular 2x2 matrix. If D≠0 it has rank1 and the space of v with vD=0 has dimension2 (one independent choice in each matrix row); the total left operator has rank14. If D=0 the kernel has dimension4, giving rank12.

D=0 forces N(b)≠0 because N(a)bar a is invertible. Taking norms then gives N(a)^2=N(b)^2, so N≠0 implies N(a)=N(b)=N/2. Taking reduced traces gives N tr(a)=0, hence a is pure. The equation simplifies to ab=−ba. Its scalar part then forces <A,B>=0 and its imaginary part forces b0=0 since a≠0. Conversely these pure, equal-norm, orthogonal conditions imply D=0. If N(a)=0, N(b)≠0 since N≠0: eliminate u from the second equation instead. The remaining quaternion is N(b)bar b + bar a bar b a; if zero forces N(a)≠0 just as above, contradiction. Thus this case has rank14. This proves the rank criterion without interpreting a finite-field Gram matrix as a positive metric.

For every s≠0 the special rank12 locus has a0=b0=0 and unique Gram diag(s/2,s/2), so its count is exactly K(q−1); subtraction gives rank14 count. We leave the ranks inside N=0 unclassified here.

## Three distinct archive bridges

- [S116 arithmetic shadow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/arithmetic/ARITHMETIC_SHADOW.md): a modulo-four shadow erases the norm defect while modulo8 sees it. Here the determinant alone still erases the distinction between nullity2 and nullity4.
- [S116 second-band owner geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/lrc/SECOND_BAND.md): promoting one named owner changes the boundary mass without changing optimum clearance. Here the same singular-value equation hides a change in dimension of the genuine annihilator.
- [S116 completion theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/collatz/PHASE_COMPLETION_THEOREM.md): a finite suffix bank suffices for an entry-dependent maximum, not for arbitrary controller convergence. Here the finite scalar/Gram bank suffices to count a determinant test, not to identify arbitrary sedenion elements.
- The peer's S107 rank and Smith torsion discrepancy similarly separates the actual integral receiver from its generic reduced rank. Our rank14/12 strata give an independent explicit example at the first non-composition dimension.

The classification is exact for every odd finite field and the stated dimension, not a claim of an all-dimension zero-divisor or absolute-shtuka construction.

Finite controls: 8,115 direct modular multiplication matrix rank checks at p=3,5,7,11 with N nonzero, including 32 rank12 and 1,460 rank14 cases. Build the 16×16 columns by the recursive signed-XOR Cayley–Dickson convention and use literal finite-field Gaussian elimination. Independently enumerate all 3^14 ordered imaginary vector pairs and group by the three Gram entries; combine with all scalar pairs. The 42 eligible scalar/Gram choices each have 176,904 ordered vectors, yielding 7,429,968 off-norm singular elements including 353,808 rank12. These exact tests agree with the all-field formula.

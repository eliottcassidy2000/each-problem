# The two-torsion/three-torsion conductor budget for the BSD witness route

2026-12-30. Supplies the missing **explicit conductor cap** for [Euler's conditional central coefficient estimate](https://github.com/eliottcassidy2000/each-problem/commit/b6bf5ff4cc8f0b3298ef96798ab8870839e72866) and [period–Tamagawa lower bound](https://github.com/eliottcassidy2000/each-problem/commit/40e659bda888f8da3bd4a6eb1cb50efa8748f330). The primitive-recursive claim is on explicit projective abelian group equations and multiplication charts, with a certified good-reduction exclusion set S. No functional equation is proved here.

**Theorem.** Let A/K be an abelian variety of dimension g, n=2g, and L_l=K(A[l]) for l=2,3. Write D_l for the relative discriminant ideal of L_l/K. If v has residue characteristic p, use l=2 for p odd and l=3 for p=2. Then
    Sw_v(V_l A) = Sw_v(A[l]),
where the right side is the finite representation Swan conductor, computed with its F_l-linear dimensions. In particular the (usual l-adic) conductor exponent satisfies
    f_v(A) <= n * (1+v_v(D_l)).
Consequently, if S contains every bad-reduction place, an upper bound for the absolute conductor of the restriction of scalars is
    C <= |disc(K)|^n * (Norm(product_(v in S) v) * Norm(D_2 D_3))^n.
The conductor convention here includes the field-discriminant factor exactly as for restriction of scalars. A convention without it is bounded by the same expression.

## 1. Finite reduction sees all wild ramification

At v with p≠l use the integral lattice T_l A, free rank n over Z_l. The wild inertia group is pro-p. The kernel of GL_n(Z_l)->GL_n(F_l) is pro-l (also when l=2): it is the inverse limit of the congruence kernels, which are finite l-groups. Hence the image of wild inertia on T_l A maps injectively onto its mod-l image. No tame assertion is being made; that part can include infinite unipotent monodromy.

Every positive upper ramification group therefore acts through the same finite p-group that is visible on A[l]. For each such subgroup P, the averaging idempotent |P|^(-1) sum P is integral over Z_l because p≠l. The invariant summand of T_l A is its image, and reducing this split idempotent modulo l yields precisely the invariant subspace of A[l]. Their ranks agree. The quotient property of upper numbering identifies the finite upper ramification groups in Gal(L_l,w/K_v) with the images of the absolute ones. The integral of the codimension of invariants over positive upper indices, the Swan conductor, thus agrees exactly. This is stronger than just bounding a wild exponent from the size of the finite group.

## 2. Bound the finite Swan contribution by the different

Write G_i for the lower-numbered ramification groups of the finite Galois extension L_l,w/K_v, with i>=0, and b for the last i>=1 for which G_i is nontrivial (or no positive break in the tame case). In lower numbering
    v_w(different) = sum_(i>=0)(|G_i|-1).
If b exists, every i=0,...,b has |G_i|>=2, hence b <= v_w(different). The largest positive upper break is at most b by the Herbrand function (each lower-interval rescaling <=1). Every codimension of invariants is <=n, so Sw_v <= n v_w(different). The global relative-discriminant exponent at v is the sum of these different exponents weighted by residue degrees over primes w|v, hence is no less than any single v_w(different). The tame/inertia codimension of V_l A is at most n regardless of whether finite level l detects it. Combining gives the displayed local bound. The good places have conductor zero and do not require a torsion ramification computation. Multiplying and replacing the selected D_l by D_2 D_3 gives the global bound.

## 3. Bounded field computation

The multiplication maps [2], [3] and identity define explicit finite etale torsion schemes in characteristic zero, with at most l^(2g) geometric points. Bounded elimination on projective charts, characteristic polynomial separation of the finite algebra, and bounded number-field polynomial algorithms give splitting fields for these points and hence L_l. It suffices even to use any explicitly computed Galois extension containing L_l: its relative discriminant gives the same upper bound via the same ramification argument. One can bound Norm(D_l) by the absolute discriminant of an integral primitive-element polynomial of the resulting field over Q: field discriminant divides polynomial discriminant, and |disc(L)|=|disc(K)|^[L:K] Norm(D_{L/K}). No exact minimal integral basis or local Neron model is needed for the cap. The degrees, coefficient bounds and discriminants are PR from the given multiplication charts by finite algebraic computation; the finite torsion scheme's field extension degree is at most the factorial of its length if no sharper Galois bound is used.

If exact Swan values rather than a conductor cap are desired, one may compute local integral bases and the finite ramification filtration in the torsion field, then sum mod-l invariant codimensions with the finite Herbrand weights. This extra step is unnecessary for a bound on a completed L-function.

The good-reduction bank matters: a Tate curve at an odd p with parameter valuation divisible by six can have unramified mod-2 and mod-3 inertia reads even though tame l-adic monodromy is nontrivial. We deliberately do not infer potentially good reduction from the two finite torsion fields. The input S can be constructed from certified spreading of the explicit smooth proper group model, as in the period note.

## 4. Combined analytic route

Assume the analytic functional equation/strip-growth hypothesis in Euler's note, not implied by Dec 25 full BSD alone. The conductor cap here gives a PR input to its enclosing-disk bound. With the local chart lower bound on Omega times Tamagawa, torsion from two good primes, and the height comparison, the rank-two first-vector search is then PR on the supplied geometric models. This leaves the hypothesized analytic symmetry and middle geometric construction as separate tasks. [Gauss's direct synthetic Green identity](https://github.com/eliottcassidy2000/each-problem/commit/328d8023c1315cff8a133f6955a4b66798bf7164) is an alternative to importing the functional equation, but its two quantitative budgets are not yet capped.

## Archive lenses
- [Wild Tate inertia exact kernel](https://github.com/eliottcassidy2000/math/blob/ff6757f89d39f258f23cf3d81a3f8e27f7a2cb89/research/ramanujan_tate_wild_inertia_exact_finite_kernel_and_dyadic_precision_20261214.md): its wild-only read uses prime-to-p/p separation on local cohomology; here the same prime separation makes all *positive* ramification codimensions exactly visible at mod l.
- [Crossed-probe cubic ramification](https://github.com/eliottcassidy2000/math/blob/ff6757f89d39f258f23cf3d81a3f8e27f7a2cb89/research/nemenyi-hodge-crossed-probe-order-cyclic-cubic-ramification.md): integral trace loss distinguishes tame and wild different; here the different is used only as an upper budget on positive breaks rather than mistaking tame monodromy for one discriminant digit.
- [Acyclic relay prime-power exponent](https://github.com/eliottcassidy2000/math/blob/ff6757f89d39f258f23cf3d81a3f8e27f7a2cb89/research/nemenyi-acyclic-relay-exponent-prime-power-paths.md): a congruence-kernel filtration is prime-specific, while full group exponent is a separate read; the pro-l kernel cannot hold the pro-p wild action, which is exactly why one finite characteristic suffices at each other prime.

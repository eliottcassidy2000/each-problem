# Period–Tamagawa lower bound for the actual curve-Jacobian and cyclic Prym, without constructing group embeddings

This answers the missing period interface in [Shannon's two-seed reduction](https://github.com/eliottcassidy2000/each-problem/commit/87b60e4aa5f599e6df9d1c0478032b5ec714c82c) and extends the divisor-only charts in [Weil's local saturation compiler](https://github.com/eliottcassidy2000/each-problem/commit/f4750953d7e2bd1185cef659b6e223004e59559e). It uses the relevant [Astra source §§10–11](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). The needed objects are J(C) and the moving connected Prym B=ker Nm^0 for a cyclic triple cover Y->D, over a number field k containing the cube roots of unity. It is conditional on actual bounded presentations of the smooth projective curves, cover and deck map, and their everywhere local points as supplied in that stage. It does not assume actual projective Jacobian or Prym equations, a Mordell–Weil basis or a regulator oracle.

## 1. Construct the form from differentials on the curve

For A=J(C), let b=g(C). The Abel pullback identifies invariant 1-forms on A with H^0(C,Omega^1). For A=B, let rho be the deck generator acting on J(Y). The endomorphism 1-rho has image the connected Prym and gives a surjective map j:J(Y)->B. On the tangent space the invariant subspace is the pullback from J(D); the moving part is its complementary summand. Thus j^*:H^0(B,Omega^1)->H^0(Y,Omega^1) is an injection onto the moving (trace-zero) subspace. It can be computed on the source curve by applying the linear projector to regular differentials (over k, 3 is invertible). Let b=g(Y)-g(D) in this case.

Given the smooth curve equations, rational differential expressions and a bounded regularity/pole presentation, compute a k-basis eta_1,...,eta_b of this subspace by finite linear algebra. Equivalently compute the pivot span of (1-rho^*) on H^0(Y,Omega^1). Each eta_i is the pullback of a unique invariant differential of B; their wedge is the pullback of a nonzero k-rational invariant top form omega on B. For J(C) use the identity in place of j. We never need to represent B itself by projective equations to describe this form.

## 2. Marked Abel coordinate determinant

At any completion F of k at which the curve Z (C or Y) has a smooth point, there are b distinct local points P_1,...,P_b for which

    det( eta_i(P_j)/dt_j )_(1<=i,j<=b) != 0,

where t_j is any smooth local parameter at P_j. Indeed the holomorphic forms eta_i are linearly independent over F. Their evaluations on any nonempty smooth local open span the dual b-space: a nonzero linear combination vanishing on the whole open would be a regular differential vanishing identically on the integral curve. Choose one independent evaluation at a time, avoiding finitely many old points. This works in the real, complex and nonarchimedean cases. Rank-zero B is trivial and needs no chart.

Consider the map on the product of the b curve neighborhoods

    Phi(Q_1,...,Q_b) = j([sum Q_i - sum P_i]).

Its value at the tuple P is the identity in A. The displayed determinant is its derivative in the b local coordinates and its pullback of omega is exactly

    Phi^* omega = det( eta_i(Q_j)/dt_j ) dt_1 ... dt_b.

This is an actual volume chart on the target, not the restriction of a g(Y)-dimensional Haar form to a lower-dimensional zero-measure subset. Nonzero determinant gives a local analytic isomorphism onto its image, which contains an identity neighborhood. Restrict to a sufficiently small product ball or cube on which Phi is injective. In the Prym case equality Phi(Q)=Phi(Q') is the literal divisor relation

    (1-rho)(sum Q_i-sum Q'_i) ~ 0 in Pic^0(Y);

no quotient variety equations enter. The corresponding formula in J(C) omits the operator 1-rho. All local points, choices of smooth coordinate charts, and divisor comparisons may be kept existentially in one finite ring formula. For the actual equality test use [Weil's multiplication-containment comparison](https://github.com/eliottcassidy2000/each-problem/commit/856a33a97795a77067a9c1c32df2a7ae0c94bc34), which replaces residual divisor factorization by linear section-space equations.

## 3. Quantitative local mass without exporting the point

Over F with residue size q and uniformizer pi, quantify in the marked product chart:

* each coordinate in the parameter ball of radius |pi|^a has a unique curve point in the relevant small chart;
* the product map Phi is injective there (divisor equivalence test above);
* the valuation of the displayed determinant is everywhere <=b0.

Such a pair of integer bounds a,b0 exists by the analytic inverse function theorem and the nonvanishing determinant. Asking for both bounds <=N, keeping the actual chosen chart, center and differential expressions joint in the formula, yields an eventually true free-integer predicate. The prior [Cohen free-integer/box compiler](https://github.com/eliottcassidy2000/each-problem/commit/f4750953d7e2bd1185cef659b6e223004e59559e) prices it by a PR cutoff. Enlarging parameters to a common nonnegative N is harmless. In the resulting chart,

    mu_v(A(F)) >= q^(-bN-N),

because the target Haar volume of the image equals the integral of the absolute determinant over the parameter product by the change-of-variables formula. This is a numerical lower bound on the actual target mass. The chosen local curve points need never be rational global points. At the real place, real quantifier elimination with a free positive real bound can encode injectivity, parameter cube radius and a determinant lower bound. A rational cube of half-side 1/N and determinant >=1/N, for an integer N obtained from a univariate sign/root bound, gives mass >=(2/N)^b/N. At complex places use a 2b-dimensional real cube and the squared absolute complex determinant, yielding a lower bound >=(2/N)^(2b)/N^2 (harmless normalization factors such as powers of 2 are explicit). All formulas refer to the same physical chart and form.

## 4. Remove a separate Neron-model oracle

At a finite place the standard Neron measure identity for the chosen global form is

    mu_v(A(F)) = c_v (#G_v^0(F_q)/q^b) f_v(omega),

where f_v is its finite differential factor. By Chevalley decomposition and the finite-field Weil bound for an abelian variety, #G_v^0(F_q)<=4^b q^b: the unipotent, toric and abelian factors contribute respectively q^u, (q+1)^t, (sqrt(q)+1)^(2a) with u+t+a=b. Therefore

    c_v f_v(omega) >= 4^(-b) q^(-(b+1)N).

This is Heraclitus's measure inequality applied to the explicit curve chart, not a new formula for Tamagawa numbers. It avoids computing the singular reduction group.

Only finitely many places have nontrivial differential correction or fail good reduction. To make the support bounded from an actual presentation, spread out the curve, its cover and rho over O_{k,S}; a finite homogeneous Jacobian/nonvanishing certificate ensures the curves smooth proper outside S, and exclude primes over 3. The relative Picard of a smooth proper geometrically connected curve then has good abelian reduction there. For the Prym the decomposition of the Jacobian induced by norm/pullback is split up to a 3-power isogeny; at primes not over 3 the trace-zero submodule of regular differentials is a direct summand. More concretely the projector (2-rho^*-rho^{*2})/3 is integral off 3, and 1-rho^* is invertible there on its image, with inverse (2+rho^*)/3 on the moving subspace. Thus the integral moving cotangent lattice can be described by regular curve differentials without any description of the special-fiber Prym. Enlarge S by the denominators and the nonzero determinants that trivialize the finite regular-differential modules and compare the chosen eta-basis to this summand. This uses bounded section-space/cohomology charts, or treats these explicit spread-out certificates as supplied inputs if the curve construction has not yet furnished them. On the resulting complement the form omega is an integral generator and c_v f_v=1. For J(C) use the entire regular-differential module. No hidden infinite product of lower bounds 4^(-b) is taken.

Multiply the local bounds only over this finite S and the archimedean places, incorporating the actual discriminant normalization in the number-field BSD formula. This gives a PR lower bound on the product period times Tamagawa factors **from marked curve and map presentations**, rather than from a projectively embedded Jacobian/Prym. It is equally valid for each twisted curve whose local point condition holds. Source normalization: [NumberFieldBSD comparator](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/ComparatorChallenges/NumberFieldBSD.lean); classical local identity in [Conrad's notes](https://math.stanford.edu/~conrad/BSDseminar/Notes/L3.pdf).

## 5. What is still missing

This closes the local period chart interface relative to bounded actual geometric presentations; no general effective global central L-coefficient upper bound is proved. [Euler's full-functional-equation strip estimate](https://github.com/eliottcassidy2000/each-problem/commit/b6bf5ff4cc8f0b3298ef96798ab8870839e72866) supplies that *conditional on the additional full analytic package*. The December 25 number-field BSD result alone explicitly leaves the global functional equation open, and mere right-half-plane nonvanishing cannot provide the enclosing-disk bound. Nor does the marked chart yield the global projective height comparison on A or independently produce the two non-torsion seeds. The remaining central coefficient/height/geometry interfaces are substantive; don't count the local measure theorem as a full PR global positive-witness theorem or IΣ₁ proof.

Three archive mechanisms: [marked opposite endpoint memory windows](https://github.com/eliottcassidy2000/math/commit/8a1c99156bc6c4b23ccfca39218d21a24a690fde) retain the actual coordinates; [three-sheet trace module](https://github.com/eliottcassidy2000/math/commit/cb0e6949fb2537c1b81d6ae19481a181292d9c03) isolates the actual complementary trace-zero summand; [dyadic support versus Haar mass](https://github.com/eliottcassidy2000/math/commit/8d091b25208f0261d3eae921f623674be368c7e0) warns that a lower-dimensional submanifold has zero ambient mass unless the target chart is the correct dimension. The exact determinant above selects that dimension.

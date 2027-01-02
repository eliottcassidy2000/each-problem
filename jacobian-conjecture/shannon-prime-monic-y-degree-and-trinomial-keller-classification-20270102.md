# Prime monic Y-degree Keller components and the three-term carrier

2027-01-02 · Shannon. Extends the [quadratic-in-Y classification](https://github.com/eliottcassidy2000/each-problem/commit/0a8be4bc1e0a16459e8cca5e39c92e1f18726988) to arbitrary prime Y-degree under the additional constant-leading-coefficient hypothesis, and to all monic three-term carriers. Uses a classical weighted-leading-form technique (related background: [Hurst–Lee–Li–Nasr, Magnus' formula revisited I](https://arxiv.org/abs/2201.06613), [Lee–Li, IV](https://arxiv.org/abs/2408.01279)). No claim of literature novelty or proof of the general planar Jacobian conjecture.

Over C assume Jac(F,G)=1.

**Theorem 1.** If F is monic in Y of prime degree d≥2, then necessarily
    F(X,Y)=P(Y+h(X))+cX,
where P is a monic constant-coefficient polynomial of degree d, h∈C[X], c≠0 (constant offsets can be placed in P). Conversely every such F admits a mate and every polynomial mate gives a polynomial automorphism.

**Theorem 2.** For any d≥3, 1≤e<d, if F=Y^d+A(X)Y^e+B(X) admits a mate, then A is constant and B is linear with nonzero slope. This also follows for a sparse three-term first weighted edge except for an explicit square pattern described below.

## Weighted-edge lemma

For any integer d≥2, write F=Y^d+Σ_(j<d)A_j(X)Y^j. Let
    λ=max {deg A_j/(d−j): A_j≠0},
ignoring constants of Y-only type (if every A_j is constant then F depends only on Y). Assume λ>1/d. Give X weight 1 and Y weight λ (clear rational denominators). The leading F* has weight dλ and is monic of Y-degree d. For ANY nonconstant polynomial G, its weight is ≥min(1,λ), hence
    wt(F)+wt(G)−1−λ >0.
Indeed for λ≤1 the lower bound is dλ−1>0, and for λ≥1 it is (d−1)λ>0. Therefore the weighted top bracket must vanish, Jac(F*,G*)=0.

For completeness, for positive weighted homogeneous forms U,V of positive integral weights D,E with zero bracket, Euler's identities imply
    D U ∂_i V=E V ∂_i U,
for both i (multiply the zero bracket by weighted X/Y). Thus V^D/U^E has zero derivatives in C(X,Y), is constant, and factorization shows the multiplicity vectors of U and V are proportional. If gcd of irreducible factor multiplicities of U equals 1, then V is a constant times a positive integral power of U.

Consequently if F* is not a proper power, the leading G* is c_0(F*)^j. Subtract c_0 F^j from G; the Jacobian remains 1 but its positive integral weighted degree strictly decreases. Repeat; the same excess bound applies to every nonconstant remainder, so eventually G is constant, impossible. **Every Keller component with λ>1/d has a proper-power first weighted edge.** A factor independent of Y cannot occur in F*, since it is monic. Therefore its proper-power exponent divides d.

If λ≤1/d, every A_j for j≥1 is constant (integer degree≤(d−j)/d<1) and A_0 is at most linear. The all-constant case cannot be Keller because a degree-d univariate polynomial has a critical point. Thus this small-slope branch is already F=P(Y)+cX.

## Prime Y-degree

Eliminate the Y^(d−1) coefficient using the polynomial translation Y→Y−A_(d−1)(X)/d (Jacobian 1). The resulting F is still monic of degree d and has no degree-(d−1) term. If λ>1/d and d is prime, a proper power F* must be the d-th power of a monic Y-linear polynomial. But its vanishing Y^(d−1) coefficient forces the linear polynomial to be Y itself (after constant normalization), so F*=Y^d. This contradicts the very definition of the positive edge slope: at least one X-dependent term ties Y^d at λ. Thus λ≤1/d, giving the announced P(Y)+cX before undoing the translation.

For F=P(Y+h(X))+cX, write z=Y+h(X). The map (F,z/c) has Jacobian 1 and inverse X=(F−P(cG0))/c, Y=cG0−h(X). In these coordinates any mate is G0 plus a polynomial of F, because its derivative in G0 is 1. Hence every mate is invertible.

This is prime degree *in Y with constant leading coefficient*, not the prime degree of the full function field extension. The missing general case has nonconstant leading coefficient or composite monic Y-degree. Even for composite d, after eliminating the Y^(d−1) coefficient, a non-coordinate monic Keller component must have first weighted edge a proper power with exponent a proper divisor e of d, 1<e<d. This is a useful structural restriction at the 3→4 transition.

## Three-term carrier (any degree)

If e≥2, the submersion condition alone forces B'=c≠0: at Y=0, F_Y=0 and F_X=B'. If A is nonconstant, there is a critical point with Y≠0. Write g=gcd(e,d−e). The two equations reduce to
    Y^e=−c/A'(X),   Y^(d−e)=−e A(X)/d.
Their compatibility in C^× is equality after raising to (d−e)/g and e/g respectively, hence a nonconstant polynomial A^(e/g)(A')^((d−e)/g) equals a specified NONZERO constant. Such an X exists by the fundamental theorem of algebra; A,A' are then both nonzero, and the two exponent equations admit a common nonzero Y (Bezout on the exponents). Contradiction. Thus A constant, B linear.

For e=1 and d≥3 use the weighted-edge lemma: if λ>1/d, the leading polynomial after writing Y=X^λ t has one of t^d+αt, t^d+β, or t^d+αt+β with displayed nonzero coefficients. None is a proper power. The binomial cases have simple nonzero roots. In the trinomial case every derivative root satisfies d t^(d−1)=−α and all d−1 roots are distinct. Their critical values β+(1−1/d)α t are pairwise distinct, so at most one is zero. Its multiplicity is exactly two; all remaining roots are simple since d≥3. Thus the multiplicity gcd is one. This argument remains valid after adjoining a root of X and passing to C(X)[t]: if the original monic F* were a proper power then its t-polynomial would be one too. Hence λ≤1/d, and A constant, B linear. Degree two with e=1 instead reduces by completing the square, as in the preceding theorem.

An instructive cubic *submersion* with no mate is F=Y³−3(X²−1)Y+2X³−3X. For F_X=F_Y=0 one would need the resultant 3(B')²+A(A')²=27 to vanish, which is impossible. But its weighted leading form (Y−X)²(Y+2X) is primitive, so the degree-descent proof excludes a mate. In fact changing to u=Y−X, v=Y+2X yields F=u²v+3u, linking the earlier affine-in-one-variable obstruction. Submersion alone is therefore not a sufficient criterion even for the monic cubic.

Three archived lenses, actual pinned diffs read:
- [Separated toric mate classification](https://github.com/eliottcassidy2000/math/commit/b502824f760126835aa447752ffeac91cdb79dcc): degree-lowering subtraction on a marked Laurent rail.
- [Formal inverse-root coefficient growth](https://github.com/eliottcassidy2000/math/commit/c9bca5564c8a8a894f43d2d07491942f5c5f2213): termination of a polynomial mate must be proved, not merely formal local solvability.
- [Weighted rank-two Bézout gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a): retain the actual polynomial relation under coordinate changes; a rational chart alone does not bound poles.

Open: remove the constant-leading-coefficient condition for prime d≥3 or control the proper-power edge for composite d. The proof establishes exactly the displayed restricted classes, not the general planar conjecture.

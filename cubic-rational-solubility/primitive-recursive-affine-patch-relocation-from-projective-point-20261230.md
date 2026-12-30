# A primitive-recursive affine-patch relocation compiler for cubics given a projective witness

This is an effective refinement of the **known** unirationality constructions, not a new existence theorem for cubic surfaces. The current [Astra cubic manuscript, v1.0.0](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex) uses projective existence plus unirationality to decide a marked affine patch, then an unbounded rational point search on positive inputs. We isolate and eliminate the latter search **once a projective witness is provided**. This does not extract a PR projective witness from a PR YES/NO algorithm.

Primary geometric source: J. Kollár, [Unirationality of cubic hypersurfaces, §10 and proof §12](https://arxiv.org/pdf/math/0005146). The construction below reorganizes his generic-line/tangent/secant formula as bounded rational-function arithmetic, and adds a finite grid selection. 

## Theorem (uniform PR relocation)

Let X⊂P^r_Q, r≥3, be a geometrically integral, normal cubic hypersurface with no cone vertex; in particular any smooth cubic hypersurface satisfies these hypotheses. Given a rational projective point P on X and a rational homogeneous polynomial G whose restriction to X is not identically zero, there is a uniform primitive-recursive procedure producing a rational point R on X with G(R)≠0. The input includes P and G. More generally the singular-double-point construction below works without normality.

In particular, for an affine cubic f with geometrically integral normal nonconical homogenization F, if a PR algorithm produces any nonzero projective zero of F on YES inputs, then a PR algorithm produces a zero with homogenizing coordinate nonzero, hence an affine rational witness. This is an implication between **witness-producing** algorithms; a PR binary decision alone does not imply the premise.

## 1. Normalizing the starting point

Use linear algebra to choose an invertible rational coordinate transformation with P=(1:0:...:0). This requires no search over unbounded rational matrices: extend a nonzero vector P by a suitable subset of the standard basis. Write f(x)=F(1,x)=L(x)+Q(x)+C(x) with homogeneous parts of degrees 1,2,3.

If P is singular, L=0. Since X is nonconical, P cannot be a triple point (a triple point of a cubic is a cone vertex), so Q≠0. The map
```
u ↦ −Q(u)u/C(u)
```
is generically defined, with image dense in X: it is the residual point of a general line through P, inverted by projection from P away from the exceptional directions. This gives a PR rational expression for the map. The grid selection in Section 3 applies directly.

If P is smooth, reorder the affine coordinates so that the derivative in x_r is nonzero at the origin. Thus its derivative as a polynomial is not identically zero. Work from here with the smooth point and the normal cubic; characteristic zero and the noncone condition ensure the generic projection has degree two and is separable.

## 2. Explicit ring operations for the smooth-anchor map

Use independent variables u=(u_1,...,u_(r−1),1), v=(v_1,...,v_(r−2)), w=(w_1,...,w_(r−2)), and the rational function field K=Q(u,v,w). Form the quadratic K-algebra

A=K[T]/(C(u)T²+Q(u)T+L(u)).

The generic residual quadratic is irreducible, since X is integral and projection from the given smooth point has generic degree two. Characteristic zero gives separability. In A, Q_1^0=T u is the first residual point on the line through the origin. Form a tangent direction D with components
D_i=v_i+T w_i for 1≤i≤r−2, D_(r−1)=1,
and choose D_r=−(Σ_(i<r) ∂_i f(Q_1^0)D_i)/∂_r f(Q_1^0).
The denominator is nonzero generically by the chosen partial derivative on the integral hypersurface.

Expand f(Q_1^0+σD)=H_2 σ²+H_3 σ³ (the constant and linear terms vanish). Its residual tangent point is

Y=Q_1^0−(H_2/H_3)D.

Express Y=A_0+T A_1 componentwise, with A_0,A_1∈K^r. The two conjugate tangent points lie on the line A_0+λ A_1. Compute the coefficients G_j of f(A_0+λ A_1)=Σ_(j=0)^3 G_j λ^j. Its first two roots are the conjugates of T. Therefore its third root is

λ_*=−G_2/G_3+Q(u)/C(u),

and the output is A_0+λ_* A_1, converted back to the original homogeneous coordinates.

This is exactly the type of dominant map established in Kollár §10, §12, with generic irreducible tangent sections and transverse residual points. The rational functions used as denominators are nonzero in the generic construction. Dominance is the geometric correctness input, and is unconditional here. No invocation of BSD, a cubic surface conjecture, or a rational point oracle occurs after P is given.

For computation, elements of A are pairs of rational functions using T²=−L/C−(Q/C)T; the involution sends T to −Q/C−T, and inversion is conjugate divided by norm. Thus all operations reduce to a finite algebraic straight-line program with polynomially many sums and products per displayed cubic substitution; there is no number-field factoring or rational root search. The formula applies even when P is an Eckardt point: the chosen tangent points are on the generic residual quadratic, not obtained by a futile first tangent through P itself.

## 3. Replace generic parameter choices by an explicit bounded grid

Represent each formal rational function by a pair of integer multivariate polynomials (common constant denominators can be cleared). Reduction of fractions is unnecessary; addition, multiplication and inversion have explicit pair operations. For the output rational function and all inversion steps, collect:
- the nonzero denominator polynomials;
- the numerator of G evaluated on the resulting projective coordinate vector.

By dominance and the condition on G, the latter numerator is also nonzero. Let W be the product of this finite list of nonzero polynomials over Q and D its total degree. All coefficients, D, and W are computed by finite polynomial loops on the displayed formula; these are primitive-recursive operations in the input. More explicitly, each rational field operation on polynomials of maximum total degree d increases it to at most 2d; each coefficient L1-norm bound S increases to at most 2S², apart from the bounded input constants. The number of such operations is PR in the ambient dimension because every substitution is in a cubic (finitely many monomials of degree ≤3) and the quadratic algebra has dimension two. This supplies an explicit, albeit loose, PR bound on the output representation.

By the elementary product-grid root lemma, a nonzero multivariate polynomial of total degree D cannot vanish everywhere on {0,...,D} in each variable. The lemma follows by induction from the univariate root bound; it applies also to D=0. Enumerate this finite integer grid of the 3r−5 input parameters, evaluate W, and take the first nonzero evaluation. Every division in the construction is then valid and the output satisfies F=0, G≠0. The number of grid points (D+1)^(3r−5), and all rational arithmetic on specialization, are PR. This is an actual terminating PR procedure, not merely a search which succeeds by density.

The same grid argument for the direct singular-point projection uses r direction parameters.

This also gives uniform PR avoidance of any finite list of proper hypersurfaces: replace G by their product. No estimate of the first rational point of X has been obtained; the height budget is in terms of the input P as well as the hypersurface and the forbidden polynomial.

## 4. Exact worked check on a starting tangent degeneracy

Take the Fermat cubic surface X_0³+X_1³+X_2³+X_3³=0 with P=(1:−1:0:0), and demand X_2 X_3≠0. In the chart X_0=1 put X_1=z−1, X_2=x, X_3=y. Then f=x³+y³+z³−3z²+3z. With u=(1,1,1), v_1=0, w_1=2, the residual quadratic is 3T²−3T+3. Exact arithmetic in Q[T]/(T²−T+1) followed by the tangent and secant operations yields (x,y,z)=(−6/7,6/7,0), i.e. the projective point (7:−7:−6:6). Substitution directly verifies the cubic and forbidden-polynomial condition. This is only a worked example of the formula; the universal argument rests on dominance and bounded grid selection.

## 5. Scope for the primitive-recursive cubic question

- The [conditional arbitrary-arity YES/NO compiler](https://github.com/eliottcassidy2000/each-problem/commit/2a60b8c51be083b3c7e6e4ecc0cbe3de7fb39e45) uses Astra's Theorems I/II/Appendix D as correctness inputs. This note removes an additional possible unbounded search **when a projective witness budget is established** on its geometric normal cubic branches.
- [Plane cubics already have a full-BSD-conditional PR witness construction](https://github.com/eliottcassidy2000/each-problem/commit/9f4b740ab476cbebc87de88635e3646343ff26d0); the present theorem has projective dimension at least two and does not replace genus-one arithmetic.
- [The leading-cubic smooth-section result](https://github.com/eliottcassidy2000/each-problem/commit/7caf126c32eee9c6c72b299771e386dec9d95405) gives a denominator budget on a large unconditional affine positive family, but not numerator heights. This relocation lemma does not convert the denominator-only bound to a projective point bound.
- Astra's Theorems I–III are recent manuscript claims and the newly proved surface argument has no Lean formalization or human peer review in this release. We use neither as an established geometric input to the present lemma; Kollár's published theorem is the geometric source. No general primitive-recursive witness bound is claimed.

Archive lenses: [chart-free Macaulay gcd](https://github.com/eliottcassidy2000/math/commit/a2a3513915c6c8a3d5bad76bdbe7c9beed681d0b), [physical height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [named projective phase registers](https://github.com/eliottcassidy2000/each-problem/commit/3d69cb533799d9ba7caf8ec40d413a5263a38b47). The shared proof pattern is replacing a generic existence step by a finite grid after exposing every nonzero named polynomial, and retaining the distinction between bounded recognition and bounded witness generation.

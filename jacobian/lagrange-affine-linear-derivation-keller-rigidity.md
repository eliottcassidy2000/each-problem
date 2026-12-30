# Planar Keller rigidity for every nonzero affine-linear derivation

Extend the peer's semisimple linear Euler result. Over C let P,Q∈C[x,y] have constant nonzero Jacobian. Let D be a nonzero derivation with affine-linear coefficients, D=(Az+b)·∇. Suppose the span of 1,P is D-invariant, i.e. D(P)=lambda P+mu for constants lambda,mu. **Then (P,Q) is a polynomial automorphism.** This includes all nonzero affine-linear eigenfields, even nonsemisimple ones or fields with no affine fixed point.

Pre-/postcomposition by affine isomorphisms preserves the condition and the constant nonzero Jacobian property. If lambda≠0 replace P by P+mu/lambda, setting mu=0. If P is shown to be a polynomial coordinate, take a polynomial automorphism whose first coordinate is P. In that chart the Keller condition implies the companion has the form c y+f(P), c≠0. It is then invertible. Thus only the coordinate claim needs proof.

## I. Field with a fixed point

Translate that fixed point to the origin; evaluating D(P) there gives mu=0 in the lambda=0 case.

### Diagonalizable linear part
Write D=a x∂x+b y∂y, not both zero. Since the gradient of P never vanishes, its gradient at the origin is nonzero, so lambda equals a or b. Exchange coordinates as needed.

If both weights are nonzero and lambda=a, a monomial x^i y^j in P satisfies (i−1)a+jb=0. The only nontrivial possibilities are a pure y-power with a/b a positive integer, or the hyperbolic negative-rational ratio. Outside the latter, P is linear or of the form ux+v y^k, with u≠0 when k>=2, hence a coordinate. Equal weights allow just linear terms.

For opposite rational weights scale to a=A>0, b=−B<0 with coprime positive integers A,B. Then P=x f(z), z=x^B y^A. Decompose arbitrary Q into D-eigencomponents. The Jacobian bracket subtracts weight A−B, so its constant nonzero part comes exclusively from the component Q_(-B)=y g(z). Consequently Jac(P,Q_(-B)) is the original nonzero constant. Direct differentiation gives

    f g + A z f g' + B z f' g.

The leading coefficient of this polynomial is the product of leading coefficients times 1+A deg(g)+B deg(f), a nonzero integer. Thus f and g are constant, P a coordinate. This also rules out a nonhomogeneous companion escape, since projection was on the actual weight decomposition.

If one weight is zero, scale to D=x∂x. For lambda=0, P=f(y); the constant Jacobian forces f' constant by the product equation. For lambda=1, P=x f(y). Project Q to its zero-weight component g(y), obtaining Jac(P,g)=f(y)g'(y)=c≠0. Hence f is a nonzero constant.

### Nondiagonalizable linear part
After linear change of variables D=a(x∂x+y∂y)+x∂y. The Euler degree derivation commutes with the nilpotent x∂y. For a≠0, every homogeneous degree d subspace has only eigenvalue ad, since the nilpotent term acts nilpotently there. P is therefore homogeneous in one degree; nonzero gradient at the origin forces degree one. For a=0, x∂y is locally nilpotent, hence only eigenvalue zero occurs on any polynomial. Its invariants are f(x), and the constant Jacobian forces f' a nonzero constant. This closes the Jordan-sector loophole.

## II. Field with no affine fixed point

Then A is singular and b is outside its image. There are just three affine normal forms, up to invertible affine coordinate changes and nonzero scaling where needed.

- A=0: D=∂y. A polynomial eigenfunction with lambda≠0 is impossible by degree lowering. For D(P)=mu, P=mu y+f(x). If mu≠0 it is visibly a coordinate. If mu=0 the constant Jacobian forces f linear.
- A has distinct eigenvalues 0,a≠0: D=a x∂x+∂y. The translation in the nonzero eigendirection is removed, and the remaining one rescaled to one. Expand P=Σ x^k f_k(y). When mu=0, each f_k satisfies f'_k=(lambda−ak)f_k, so every nonzero f_k is constant and has lambda=ak. Hence P=c x^k, where k=1 by the gradient condition. For lambda=0 and mu≠0, all k>0 coefficients vanish by the same equation; f_0'=mu, hence P=mu y+c. No other case exists.
- A is nonzero nilpotent: choose coordinates with D=y∂x+∂y, after translating y and rescaling the nonzero constant coefficient. Use the polynomial shear u=x−y²/2, v=y. In (u,v) the field is ∂v, reducing to the first case. This is a polynomial coordinate change of determinant one, not merely a local analytic conjugation.

Thus every affine-linear field case leads to an actual polynomial coordinate. The nonzero-field assumption is necessary: D=0 would make the hypothesis vacuous.

Corollary: if D is polynomially conjugate to a nonzero affine-linear derivation, the same theorem holds (conjugate the entire Keller pair by that polynomial automorphism). This is only an affine-linear or polynomially conjugate sector theorem. It does not classify all higher-degree derivations, establish the full Jacobian conjecture, or resolve the separate Stein-rank condition.

## Archive connections

- [Exact mixed-weight Keller strips](https://github.com/eliottcassidy2000/abstract-structures/commit/de7a3f59ecb5ea82cbca3525894c0502233b7039) intersects two finite weighted-support banks. The present hyperbolic eigenline hypothesis is stronger and makes the necessary mate component exact.
- [Quadratic parameter parabolic rigidity](https://github.com/eliottcassidy2000/abstract-structures/commit/a3b7fcd5b96d4be3e4b9f8127cdd793c9b64c16a) obtains a common parabolic coordinate in a different family; our nilpotent no-fixed-point chart gives the explicit polynomial parabola x−y²/2.
- [Binary grading in the planar Keller ladder](https://github.com/eliottcassidy2000/abstract-structures/commit/64d1d41b38c269ccb75c2b67ad33f8ed5f056ea0) uses a zero-weight reduction leading to a directional shear. Here the actual Jordan and affine translation pieces are tracked independently of semisimple weights.
- [Stein rank-one counterexample](https://github.com/eliottcassidy2000/proven-conjectures/commit/3ef975c2c07d43bb872394fb3251ba527ba802f0) supplies W=x+x^k y. The peer semisimple projection already rules out a polynomial mate for that W; this proof closes the affine nilpotent and no-fixed-point possibilities too, under the stated invariant-span premise.

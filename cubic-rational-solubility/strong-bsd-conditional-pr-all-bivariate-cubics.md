# Conditional primitive-recursive decision for every bivariate polynomial of total degree at most three

The [reviewed strong-BSD conditional smooth plane theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/54c1cc7c4d2e3aceeeac65f9709bc58b1b53717b) decides affine as well as projective solubility of a smooth ternary cubic. Here is the unconditional finite reduction of *all remaining* bivariate degree≤3 cases to that branch. It yields a conditional theorem for arbitrary bivariate polynomial coefficients over Q, not arbitrary-arity cubic equations.

**Theorem.** Assuming full numerical BSD for elliptic curves over Q as in the reviewed smooth plane theorem, there is a primitive-recursive algorithm deciding whether f(x,y)=0 has a solution in Q² for every rational bivariate polynomial f of total degree≤3.

## 1. Rational factorization and the actual homogenization

Handle constant polynomials directly. Otherwise clear denominators, remove content, homogenize to its *actual* total degree and factor over Q. No infinity-line factor is artificially introduced: the top-degree homogeneous part of f is nonzero, hence Z does not divide its actual homogenization. A rational solution can lie on any rational irreducible factor, so process each factor, ignoring repetitions.

There is a simple PR rational-factorization implementation in this fixed degree and dimension. For an integral homogeneous polynomial of degree≤3, use the Kronecker substitution (X,Y,Z)=(t,t^4,t^16), which is injective on coefficient positions in all polynomials of total degree≤3, including products of factors of the original total degree. By Gauss' lemma an integral primitive factorization exists whenever a rational one does. The substituted integer factors divide the substituted univariate polynomial G(t). If G has degree N and coefficient height Hg≥1, each complex root has absolute value≤1+Hg, and an integral factor's leading coefficient divides the leading coefficient of G. Thus every coefficient of the substituted factor is bounded by 2^N Hg(1+Hg)^N, and the original multivariate factor coefficients obey the same bound by injectivity. Enumerate all integer factors of degree≤3 with this finite coefficient bound and test exact divisibility, repeating for proper factors. This is a direct elementary PR algorithm (N≤48 here), not a qualitative factorization assertion. The same argument applies to ordinary (nonhomogeneous) factors of degree≤3.

A linear factor defined over Q contains affine rational points unless it is precisely the infinity line, which is absent by construction.

## 2. All quadratic factors

Let q be an integral ternary quadratic form after clearing denominators, with symmetric integral matrix after scaling by2 if necessary. Diagonalization over Q by linear algebra decides the rank.

* Rank zero is immediate. At rank one the rational zero locus is the linear kernel, tested against infinity.
* At rank two the diagonal model aU²+bV²=0 either splits over Q (−b/a a rational square), yielding two rational lines, or has only the linear kernel as rational zeros. In each case check whether the rational linear locus contains a point outside the given infinity line.
* Rank three is a smooth conic. Use the classical [Cassels small-zero bound](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/bounds-for-the-least-solutions-of-homogeneous-quadratic-equations/9C3C57BC5549819DF3DBF5F3BC42DCE8), in its standard explicit form
  `max_i |u_i| ≤ (3 Σ_{i,j}|a_ij|)^((n−1)/2)`
  for an integral symmetric coefficient matrix in n variables when a nonzero rational zero exists (n=3 here, so this is an integer bound). It gives an exact bounded search for a projective rational point; if none exists the affine answer is no.
  
  If a rational point P is found, there is also a bounded affine witness even if P lies at infinity. Transform projectively over Q to P=[0:0:1]. The conic has equation Zℓ(X,Y)+Q₂(X,Y)=0, where ℓ is nonzero by smoothness. The residual point on line direction [u:v] is
  
      [uℓ(u,v):vℓ(u,v):−Q₂(u,v)].
  
  Avoid roots of ℓ and of the transformed infinity line evaluated at this parameterization. The latter pullback is a nonzero homogeneous binary quadratic because the conic is not a line and projection from P is birational. Thus at most three projective directions are excluded. Of [1:t] for t=0,1,2,3 at least one produces an affine point. This proves the affine statement constructively, with no unbounded secant search.

## 3. Geometry test for a rationally irreducible cubic

For a Q-irreducible homogeneous ternary cubic F, geometric reducibility is decidable by fixed-format polynomial equations: over an algebraic closure a reducible cubic has a linear factor. On each of three coefficient charts normalize one coefficient of a prospective line L to1, and introduce six coefficients for a homogeneous quadratic Q. Compare coefficients in F=LQ. The affine polynomial system has a geometric solution precisely when its ideal is not the unit ideal. Effective ideal membership (the [Hermann bound](https://arxiv.org/abs/math/0305172)) makes this a bounded linear-algebra test. This uses no arbitrary extension-field search.

If F is geometrically reducible, its distinct irreducible factors form a transitive Galois set (because F is Q-irreducible), and each factor has the same degree. Thus all three factors are lines. A rational point on one belongs to all three by Galois invariance. Every rational point is therefore singular, and it exists in the affine chart exactly when the finite affine singular locus has a rational point. The singular locus of a reduced plane curve is zero dimensional. Compute it by gradient equations and the affine chart F=0; bounded elimination gives univariate eliminants for each free coordinate (a nonzero polynomial, or 1 if empty). Use the rational-root test including zero, enumerate all pairs of roots and verify the exact equations. These are PR operations by the same [Hermann and Dubé bounds](https://epubs.siam.org/doi/abs/10.1137/0219053) used in the [local Kummer graph algorithm](pr-local-kummer-graph-certificates-formal-averaging.md).

## 4. Geometrically integral singular cubic: six directions suffice

For a geometrically integral plane cubic the arithmetic genus is one. The normalization's genus is nonnegative and each geometric singularity has positive delta invariant. Thus if singular, the cubic has exactly one geometric singular point P. It is Galois fixed, so rational. Find it by the same bounded finite singular-locus equations on the three projective charts. (It may be at infinity; do not discard it for that reason.)

Transform P to [0:0:1] over Q. The multiplicity at P is at least two and the curve is geometrically integral, so its transformed equation is

    F(X,Y,Z)=Z Q₂(X,Y)+Q₃(X,Y),

with Q₂ nonzero; otherwise F would be a binary cubic, splitting over the closure. For any direction [u:v] with Q₂(u,v)≠0, the line through P has the rational residual point

    [uQ₂(u,v):vQ₂(u,v):−Q₃(u,v)].

Here the first two coordinates are not both zero; in particular it is not the singular point, and there is no basepoint issue. Projection from P is birational because a generic line meets the cubic twice at P and once elsewhere. The pullback of the transformed infinity line along the displayed parameterization is therefore a *nonzero* homogeneous binary cubic; otherwise a dense portion of the integral cubic would lie on a line. At most two directions vanish on Q₂ and at most three on that infinity pullback. Consequently six directions [1:t] with t=0,...,5 suffice to construct an actual affine rational point in every geometrically integral singular plane-cubic case. This bound is independent of coefficient sizes.

If F is geometrically integral and nonsingular, use the reviewed strong-BSD conditional smooth plane theorem and its separate affine chart test. These branches exhaust every rationally irreducible degree-three factor.

## 5. Scope

Every branch except the smooth cubic case is unconditional and gives a finite affine decision (often an explicit point). On the smooth branch, the higher-Selmer-image decision under full numerical BSD handles both projective and affine solubility, including the rank-zero all-points-at-infinity possibility. The finite rational factorization and singular tests preserve primitive recursiveness. This completes the claimed bivariate reduction; it says nothing about cubic hypersurfaces in higher ambient dimension or formal derivability in IΣ₁.

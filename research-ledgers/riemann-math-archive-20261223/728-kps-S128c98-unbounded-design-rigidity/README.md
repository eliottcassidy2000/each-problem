# Transfer 728 — complete degree-unbounded rigidity of the affine-line design, even allowing a monomial base and arbitrary middle coefficient

Source [S128c98 / THM-1310](https://github.com/eliottcassidy2000/math/commit/15784205767170a5e0190d55090550c63cdcffcf) closed the fiber computation and found its design equations unique **in a bounded polynomial box** modulo translation in z. Its k=2,4,5 searches were explicitly detection-floor negatives, not general no-go proofs. An open lead requested allowing a free middle coefficient and higher base multiplicity. Here the entire named affine-line construction is classified over characteristic zero, with **no degree bound and no equivariance hypothesis on the unknown polynomials**. This extends rather than repeats the earlier transfer 710 degree-four marked torus classification; the coordinate group and the restrictions are different.

## 1. The family under consideration

Take m≥1 and k≥2 integers, h a scalar, and P(x), W(x,y), B(x,y) arbitrary polynomials over a characteristic-zero field K. Define

    u=1+x^m y,
    T=u^(k−1) z+W(x,y),
    F=(uT, h y+P(x)T, −x^k z+B(x,y)).

This includes the exact archived design, with m=1,k=3,h=1,P=3x,W=y²(4+3xy),B=2x−3x²y. Allowing arbitrary h, P, W, B and all m,k is much broader than the source's small coefficient search. It does not include arbitrary affine-in-z maps or all possible leading directions: the form of the chosen first and third leading factors remains a hypothesis.

**Theorem.** F is Keller (constant nonzero Jacobian) if and only if m=1,k=3,h≠0 and P(x)=λx with λ≠0, and, writing α=3h/λ, there exist a scalar d and an arbitrary polynomial K0(x,y) such that

    W = α y²(4+3xy) + u² K0,
    B = α(2x−3x²y) − x³ K0 + d.

Its determinant is −2hα=−6h²/λ. Every solution is obtained from the known Alpöge seed F0 by the source automorphism z↦(z+K0)/α and the target affine automorphism (a,b,c)↦(αa,hb,αc+d). Thus every map in this broad design family lies in a **single polynomial-automorphism double orbit**, with field degree three. Varying base multiplicity m, direction degree k, or the middle coefficient polynomial introduces no new essential seed in this class.

## 2. Put all undetermined residue data into a Laurent polynomial

On the open chart x u≠0 use coordinates (x,u,T). The inverse source coordinates are y=(u−1)/x^m and z=(T−W)/u^(k−1); this is a rational coordinate change of Jacobian x^m u^(k−1). Define

    R = x^k u W + u^k B.

After the substitution for y, R is a finite Laurent polynomial in x and ordinary polynomial in u, not necessarily a polynomial in x alone. The original F in chart coordinates becomes

    (uT, h(u−1)/x^m + P(x)T, R/u^k − x^k u^(1−k) T).

The freedom W now appears only in the chart and in the final polynomiality condition. In particular the determinant test is independent of W once R is fixed. Set

    E = x R_x + u R_u − k R,
    L = m−(m−1)u.

Differentiate the chart map and multiply its determinant by x^m u^(k−1). The result is a polynomial of degree at most two in T. Its T² coefficient is

    k x^(m+k−1) (x P'(x)−P(x)).

Hence P=λx in characteristic zero (all monomials except degree one are killed). For this linear middle coefficient the remaining two coefficients are exactly

    [T] J = hk x^(k−1)L + λ x^m E/u,
    [1] J = (h/x) [L(R_u−kR/u)−E].

These identities follow by expanding the determinant of the three literal rows

    (0,T,u),
    (−hm(u−1)x^(−m−1)+λT, h x^(−m), λx),
    (R_x/u^k−k x^(k−1)u^(1−k)T,
       R_u/u^k−kR/u^(k+1)+(k−1)x^k u^(−k)T,
       −x^k u^(1−k)).

The constant coefficient must be nonzero, so h≠0; if λ=0 the T coefficient cannot vanish, so λ≠0. Let α=kh/λ for now. Vanishing of [T] gives the **Euler equation**

    E=−α x^(k−m−1) u L.

The Euler operator x∂x+u∂u acts on each Laurent monomial by its total degree (possibly negative). Characteristic zero and finite support make each distinct degree an independent exact coefficient condition.

## 3. Every higher base multiplicity m>1 is impossible

For m>1, the two terms on the right have degrees k−m and k−m+1, neither equal to k. Therefore the general Laurent solution of the Euler equation is

    R=α x^n u(1−u) + H_k(x,u),    n=k−m−1,

where H_k is homogeneous of total degree k (a Laurent polynomial, polynomial in u). Substitute the particular solution in [1] J. Its contribution is

    h α(k−1) x^(n−1) (u−1) L
    = h α(k−1) x^(n−1) [−m+(2m−1)u−(m−1)u²].

The homogeneous part H_k contributes only in degrees k−2 and k−1. The lowest degree of the particular contribution is k−m−2, strictly below both. Its coefficient is nonzero, so a constant determinant forces k=m+2. But then the next particular contribution is degree one, with coefficient proportional to 2m−1≠0. Since H_k contributes only in degrees m,m+1, it cannot cancel the degree-one term for m≥2. Contradiction.

This rules out all higher monomial base multiplicities even where an unguided high-degree coefficient search would have unbounded parameters. It does not rely on the equivariant linear-part obstruction (indeed arbitrary W,B were allowed).

## 4. The m=1 branch forces k=3 and exactly the known seed orbit

When m=1, L=1. Euler gives

    R=α x^(k−2)u + H_k.

The particular contribution to [1] J is hα x^(k−3)(1−k+u). Its lowest homogeneous degree k−3 is strictly below the homogeneous part's only degree k−2, with nonzero coefficient. A nonzero constant requires k=3. Then α=3h/λ and J=−2hα; the degree-one equation is

    (H_k)_u−3H_k/u = −α x u.

Comparing Laurent monomials yields H_k=α x u² + d u³. All remaining exponent choices, including negative x exponents, have a nonzero multiplier unless their u degree equals 3; homogeneity then forces the x exponent to vanish. In particular

    R=α x u(1+u)+d u³.

Now return to K[x,y], u=1+xy. The defining identity R=x³ uW+u³B requires

    x³W ≡ α x(1+u) mod u².

The particular W0=y²(4+3xy)=y²(1+3u) gives x³ W0=x(u−1)²(1+3u)≡x(1+u) mod u². As gcd(x,u)=1 (indeed x is a unit modulo u² since xy=u−1), cancellation is valid, and W=αW0+u²K0 for arbitrary polynomial K0. The defining identity then gives B=α(2x−3x²y)−x³K0+d. These are precisely the expressions in the theorem. Conversely substituting them gives

    F(x,y,z) = diag(α,h,α) F0(x,y,(z+K0(x,y))/α) + (0,0,d),

which is manifestly Keller with determinant −2hα and a noninjective map of degree three. The unrestricted degree of K0 is pure coordinate shear, not an additional essential parameter. No reliance on numerical solvability of a truncated system remains.

## 5. Connections and scope

* [S71q's formal-language/constraint viewpoint](https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5) asks which identities generate the structure rather than which finite examples reproduce the invariant. Here the two chart coefficient identities determine all allowed degrees and the entire gauge direction.
* [S247's inherited ray witness](https://github.com/eliottcassidy2000/math/commit/1c862e6ac085611b0957c99e68d0101423b577db) distinguishes inherited scale from genuinely new digit data. The same distinction is literal here: free h and λ are target/source scaling, K0 is a shear, only the residue R's forced homogeneous terms carry the core structure. The source's conditional LRC proof is not being invoked.
* [S165's manifest/hidden symmetry split](https://github.com/eliottcassidy2000/math/commit/7eca1f381cc3d482f6d8bea7efb72af5273388f3) separates a visible coordinate symmetry from relabeling equivalence. This theorem requires no visible torus-equivariance of the perturbation K0: all such solutions nevertheless lie in the same automorphism orbit. Symmetry is recovered structurally, not assumed.
* Neményi's [reduced fixed-subtree law](https://github.com/eliottcassidy2000/each-problem/commit/2482871d006464cbdbbc82d9a60f590277b4e509) answers our [727's full iterated monodromy](https://github.com/eliottcassidy2000/each-problem/commit/8039d3a3a9efcdc251b015e98743ba313910d91d) question by retaining a surviving genealogical skeleton, whose dominant long-depth branching is binary even though the local fixed-child arities are 0,1,3. Here too the generative core is distinguished from the unbounded ways of decorating it: coordinate-gauge parameters do not alter the single-map monodromy. They CAN change iteration behavior if postcomposition is not inverse precomposition, so the full wreath result for the reordered seed is not silently transferred to arbitrary F in this family.

Source pointers to the public context, if needed: [counterexamples in dimensions greater than two](https://arxiv.org/abs/2608.00222) and [graded Keller maps](https://arxiv.org/abs/2607.20210) describe the announced degree-seven seed and subsequent broader families. The present rigidity is explicitly for the named design template and is not a uniqueness claim for all degree-three noninvertible Keller maps. It neither solves the planar conjecture nor rules out z-quadratic design families.

Searches in abstract-structures, numerology, translations for Euler-homogeneous Keller design were empty. The next genuine extension would allow a general polynomial u=f(x)+g(x)y or the middle inhomogeneous term to depend nonlinearly on y, rather than just increase a coefficient box. These changes alter the Euler operator itself and are not covered by the theorem.

## 6. Exact replay

The determinant coefficients are verified for 96 combinations m=1..4, k=2..7, r=0..3 with P=λ x^r and an unspecified Laurent function R, and the general P(x) coefficient follows by the displayed determinant. Four explicit solutions with different h,λ,d and K0 (including degree sixteen and rational parameters) verify all determinants and the exact automorphism equivalence.

```python
import sympy as S
x,u,T,h,l=S.symbols('x u T h l')
R=S.Function('R')(x,u)
tests=0
for m in range(1,5):
 for k in range(2,8):
  for r in range(0,4):
   F=S.Matrix([u*T,h*(u-1)/x**m+l*x**r*T,R/u**k-x**k*T/u**(k-1)])
   J=S.expand(x**m*u**(k-1)*F.jacobian([x,u,T]).det())
   P=S.Poly(J,T)
   assert S.cancel(P.nth(2)-k*l*(r-1)*x**(m+r+k-1))==0
   E=x*S.diff(R,x)+u*S.diff(R,u)-k*R
   L=m-(m-1)*u
   assert S.cancel(P.nth(0)-h/x*(L*(S.diff(R,u)-k*R/u)-E))==0
   if r==1:assert S.cancel(P.nth(1)-(h*k*x**(k-1)*L+l*x**m/u*E))==0
   tests+=1
print('formal Laurent determinant identities',tests)
y,z=S.symbols('y z');U=1+x*y
p0=U**3*z+y*y*U*(4+3*x*y);q0=y+3*x*U**2*z+3*x*y*y*(4+3*x*y);r0=2*x-3*x*x*y-x**3*z
for hh,ll,d,K in [(2,5,7,x**2+y**5),(1,3,0,0),(3,11,-2,x*y**2+z*0),(S.Rational(1,3),S.Rational(5,2),S.Rational(-2,7),x**7*y**9+1)]:
 alpha=3*hh/ll
 # keep rationals
 alpha=S.Rational(3)*hh/ll
 W=alpha*y*y*(4+3*x*y)+U**2*K
 B3=alpha*(2*x-3*x*x*y)+d-x**3*K
 G=S.Matrix([U*(U**2*z+W),hh*y+ll*x*(U**2*z+W),-x**3*z+B3])
 want=S.Matrix([alpha*p0.subs(z,(z+K)/alpha),hh*q0.subs(z,(z+K)/alpha),alpha*r0.subs(z,(z+K)/alpha)+d])
 assert all(S.expand(a-b)==0 for a,b in zip(G,want))
 assert S.expand(G.jacobian([x,y,z]).det())==-2*hh*alpha
 print('parameters',hh,ll,d,'K degree',S.Poly(K,x,y).total_degree(),'det',-2*hh*alpha)

```

Output:
```
formal Laurent determinant identities 96
parameters 2 5 7 K degree 5 det -24/5
parameters 1 3 0 K degree 0 det -2
parameters 3 11 -2 K degree 3 det -54/11
parameters 1/3 5/2 -2/7 K degree 16 det -4/15
```

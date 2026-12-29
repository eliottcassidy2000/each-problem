# S123 transfer (871/5047): a canonical balanced-core reduction for torus-equivariant Keller maps

Source: [mac-mini S123](https://github.com/eliottcassidy2000/math/commit/41ac5a38fc47ceeaeacee547d5bdd18a6f563b5b) gives the positively-graded case. We extend this to a mixed-sign multigrading, identifying exactly what can be stripped without changing any fiber. The general high-dimensional JC is false by the explicit Alpöge map; see [Gao's account and further families](https://arxiv.org/abs/2608.00222). JC2 without extra restrictions remains outside this proof.

## 1. Nonnegative weights: every positive layer is an exact spectator

Let F:C^n -> C^n be Keller (nonzero constant Jacobian determinant), equivariant for diagonal algebraic torus actions on source/target, potentially different. Its value at zero is fixed. Subtract that value and compose with the inverse of the linear isomorphism dF_0. Equivariance of dF_0 then identifies source and target weight representations. These transformations preserve all fiber cardinalities and automorphism status, and the normalized map has linear part I.

Suppose a cocharacter has weights 0 on variables t and strictly positive integer weights on variables x, with distinct positive levels d_1<...<d_s. Equivariance forces the normalized map to have the form
```
F_0 = f(t),
F_j = B_j(t) x_j + P_j(t,x_1,...,x_(j-1)).
```
Indeed, a monomial of weight d_j contains no higher-weight variable, and any variable of exact weight d_j can occur once only and accompanied only by weight-zero variables. The full Jacobian is block lower triangular; its determinant is det(df)*prod_j det(B_j(t)). Because this polynomial equals a nonzero constant, each factor is a nonzero constant, and B_j has a polynomial inverse by adjugate. The map G(t,x)=(t,F_1,...,F_s) is therefore a polynomial automorphism: solve its triangular layers successively, over C[t]. Thus
```
F=(f x id) o G.
```
The equality is literal in the normalized coordinates. In particular F is polynomially left-right equivalent to f stabilized by identity coordinates. Every fiber over (a,b) is isomorphic to f^(-1)(a), with a unique lift of each base point. Generic degree and the actual nonproper value locus (a product with the positive-coordinate space) are preserved. This removes all properness assumptions; no cover argument necessary. The restriction f is itself Keller. In particular strictly positive weights give an explicit inverse; one zero-weight variable is also harmless. The old archive's blanket claim that x+H cannot be positively graded is false: (x+y^2,y) has weights (2,1).

## 2. The balanced core is canonical even for indefinite multigradings

Let w_1,...,w_n in Z^r be the characters of the torus. Form their rational polyhedral cone C=sum_i R_{>=0} w_i and its lineality space L=C intersect (-C). Define the core indices I={i:w_i in L}. A weight belongs to L iff it participates with strictly positive coefficient in a nonnegative relation sum_j a_j w_j=0 (this includes weight zero). For the forward direction, -w_i is a nonnegative combination, and adding w_i produces the relation. The reverse direction follows by solving for -w_i. Rationality allows integer relations.

There is an integral cocharacter ell with ell(w_i)=0 on I and ell(w_i)>0 otherwise. In the quotient by L the cone is pointed and rational polyhedral; any rational functional strictly positive on its nonzero generating rays works, and can be cleared of denominators. Hence section 1 canonically reduces F (up to coordinates within equal character spaces) to the invariant core coordinate subspace. The core carries the restricted full torus action, not merely the one cocharacter. Every nonnegative weight-zero monomial uses core variables only. The core is intrinsic to the representation, whereas a particular choice of ell or triangular inversion order need not be unique.

Notice the distinction: an indefinite cocharacter alone does NOT imply every variable is balanced. E.g. (1,0),(-1,0),(0,-1),(0,-2) has an indefinite projection onto first+second coordinates, but only the first two sites can participate in nonnegative weight-zero relations. The other two can be stripped by ell=-(second coordinate).

## 3. One invariant parameter: mixed signs no longer obstruct invertibility

Suppose the cone of nonnegative relations
K={a in R_{>=0}^n: sum a_i w_i=0}
has dimension at most one. If it is zero, the core is empty and section 1 applies. If K is a ray, let a be its primitive nonnegative integral generator. Its support is exactly I. After stripping the other variables, a has strictly positive entries. If the core is a singleton, its only character is zero, so the base is a one-dimensional Keller map, affine. Otherwise the real kernel of the restricted weight matrix is precisely R*a: a lies in the strictly positive orthant, so any additional real kernel direction could be added with small coefficient while remaining positive, contradicting dimension one. Thus the integer kernel is Z*a.

Write t=prod x_i^a_i on the core. An equivariant monomial in component i has exponent vector e_i+j*a for j integral, and because there is another core variable with positive a-coordinate, j cannot be negative. Therefore every core component is x_i*f_i(t) for a polynomial f_i. Its Jacobian determinant, by the rank-one matrix determinant lemma on the dense torus and then polynomial identity, is exactly
```
det J = prod_i f_i + t * sum_i a_i f_i' prod_(j != i) f_j.
```
No f_i may be zero as a polynomial. Let d_i=deg f_i. The coefficient of degree sum_i d_i in this expression is
(1+sum_i a_i d_i) prod_i lc(f_i) != 0.
Since det J is a nonzero constant, all d_i=0. Thus every core component is a nonzero scalar multiplication (identity in the normalized chart). Applying section 1 proves F invertible.

**Corollary.** Every torus-equivariant Keller map whose character matrix has rank >= n-1 is invertible, whether or not the action admits a strictly positive grading. More generally one may have arbitrarily many unbalanced linear dependencies outside the core: it is dimension K <=1 that suffices. In a core of dimension >=2 the theorem applies whenever the core has exactly one primitive positive dependence. Example: characters (1,0),(0,1),(-1,-1) on three variables admit no positive cocharacter, yet any equivariant Keller map is linear diagonal. There is no contradiction with the three-dimensional explicit counterexample: its weight vector (1,-1,-2) has two independent nonnegative primitive relations (1,1,0) and (2,0,1), so dim K=2. This is sharp as a uniform dimension-of-relation-cone theorem.

For the S123 example an independent exact symbolic computation gives det=-2 and agreement at the three rational points (0,0,-1/4),(1,-3/2,13/2),(-1,3/2,13/2), all with image (-1/4,0,0); this is just verification of the published counterexample. It is not being newly claimed here.

## 4. Three roots and a cross-problem test

* [death-star S59n graded determinant anatomy](https://github.com/eliottcassidy2000/math/commit/5ad7e6bd371ca46882e3620ca1f14190ef717203): retain the actual invariant coordinates and not merely the scalar sign of a cocharacter. Its example has two independent nonnegative relations, exactly one beyond our bound.
* [death-star S59q equivariant JC2](https://github.com/eliottcassidy2000/math/commit/c38196bfcdd583c452e023d32aa54cbe9a4f3024): the two-variable hyperbolic computation now holds for arbitrary positive integer circuit coefficients in arbitrary dimension.
* [opus S399 fixed-locus restriction](https://github.com/eliottcassidy2000/math/commit/b13cfd8e455bddf82ac2cdb7ad17ca00e1c369c7): requiring a nonnegative cocharacter upgrades the invariant restriction to a full fiber-equivalence, not just a statement about fixed points.
* Peer [marked directed-cycle bounded-width transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798517117430769) likewise strips spectators while keeping the relation-bearing frontier. Our previous [Gaussian critical-face descent](https://github.com/eliottcassidy2000/each-problem/blob/94f267b25cfc77e274a4aedcdf091404968ab3ea/gaussian-moment-conjecture/riemann-s393-lindemann-critical-face.md) retains all charge-balanced monomials; the geometric section here shows that precisely those charges, not a chosen sign convention, form the irreducible coordinate core. No implication to GMC2 or to the unrestricted Chan–Pak conjecture follows.

Next: dimension K=2 contains the counterexample, so the remaining target must isolate geometries of the two relation generators (e.g. disjoint support versus shared-site coupling). Merely counting invariant coordinates is no longer sufficient.

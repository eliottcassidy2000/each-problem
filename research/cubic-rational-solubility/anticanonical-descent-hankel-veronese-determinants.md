# Descending both symmetric determinant charts, even when the Hankel conic is nonsplit

This is a descent lemma for the two geometric singular surfaces in the determinant-minus-product construction. It assumes that the modified cubic and its unique geometric singular surface of dimension two have descended to the chart field K, a characteristic-zero field. It does not assume that the surface has a K-point, or choose an individual hyperplane from a Galois triple. For the geometric classification see [Laza's cubic fourfold paper](https://arxiv.org/pdf/0704.3256).

## Hankel rank five

Suppose the unique geometric surface is a cone over a rational normal quartic with one vertex. Uniqueness of the vertex gives a K-line in the underlying six-dimensional vector space. Quotient by it. The base C in the quotient P^4 is a K-curve geometrically isomorphic to P^1, need not be split, and has its actual degree-four hyperplane bundle H. Put A=ω_C^(-1). Geometrically A=O(2) and H=A²; this equality of actual line bundles holds over K since their ratio is geometrically trivial, hence has a one-dimensional space of sections by base change and a nonvanishing section. The anticanonical embedding is a plane conic over K, even if C(K) is empty.

Let V=H^0(C,A), of dimension three. The multiplication
```
 Sym² V → H^0(C,A²)
```
is onto, since the anticanonical plane conic is cut by one quadratic equation Q in Sym² V. Its dual identifies the five-dimensional quotient coordinate space with W=Q^perp inside Sym²(V*), literally a hyperplane of symmetric 3×3 matrices over K. Since H is the full degree-four linear system (both spaces of sections have dimension five and the geometric quartic spans P^4), this is an identification of the given projective embedding, not just an abstract conic model. The cone vertex is exactly the one-dimensional kernel of the resulting linear matrix map M from K^6.

A point of C goes to its rank-one evaluation square. Every line joining two points of C therefore lies in det(M)=0. The determinant is not identically zero on W: over closure put Q in identity form and use diag(1,1,−2). The secant variety of the rational normal quartic is an irreducible cubic hypersurface (the classical middle catalecticant); the original modified cubic contains its cone by the singular-secant argument and has the same degree. Hence G=a det M for a nonzero a∈K. The coordinate proof does not split the conic. Nonzero K-rational rank-one matrices in W exist exactly when the anticanonical conic has a K-point: a symmetric rank-one matrix is scalar times vv^T over K, and its trace condition is Q(v)=0.

## Veronese rank six

If the unique surface is a geometric Veronese plane, its actual hyperplane bundle H becomes O(2), and its canonical bundle becomes O(−3). Then H²⊗ω is a line bundle defined over K that becomes O(1). Its global sections embed the surface as an actual P² over K; consequently the complete H embedding is its symmetric-square evaluation map. In the given six coordinates the modified cubic is a scalar times an ordinary symmetric determinant, since it contains every secant of the surface. This gives a direct split chart without constructing line-bundle classes over a splitting extension or appealing to a Brauer classification.

In either case if F=a det M+P and the cubic product P has a K-linear factor h, a positive K-witness is immediate: for any nonzero v∈K³ solve M(x)v=0 and h(x)=0, at most four homogeneous equations in six coordinates. This does not price choosing a factor of an irreducible cubic norm, nor imply a rational witness over a smaller field. The distinction is between matrix descent and product-factor descent; a nonsplit conic only obstructs a rank-one parameter, not the matrix.

Archive lenses: [two-copy degree cap](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/project11_two_copy_projective_degree_direction_cap.md) distinguishes a descended quotient from individual directions; [three square joins](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-collatz-three-square-joins-fixed-two-descent-class.md) separates a square-class obstruction from the full carrier; [nonlinear gluing and finite moments](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/broad_geometry_reconstruction_20261019/bridges/unprompted_bridges_session7.md) distinguishes compatibility of local restrictions from an actual global presentation.

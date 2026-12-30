# A rational Pfaffian moduli class is enough: the residual gerbe costs only powers of two

This complements the [explicit Pfaffian zero-cycle compiler](https://github.com/eliottcassidy2000/each-problem/commit/fea48470455c703cce9ac22c87647a9c32614fc9) and the peer's [stable syzygy inverse](https://github.com/eliottcassidy2000/each-problem/commit/c1723ffa39c675b4c3cbe50a7191973220e9e257). It addresses the distinction between a K-rational moduli **class** and an actual bundle, not the construction of a point of that moduli space.

Let X/K be a smooth cubic surface and let a K-rational geometric isomorphism class of an absolutely simple rank-two vector bundle E_bar on X_bar have c1=2H,c2=5, with the Pfaffian-type global generation and cohomology properties. Assume a bounded presentation over a finite Galois field L/K is supplied, together with the fact that all its Galois conjugates are isomorphic. Using the fixed sheaf presentation, compute conjugate isomorphisms by exact linear Hom calculations; simplicity makes every nonzero Hom between conjugates an isomorphism and leaves a scalar comparison. Their failure to satisfy the cocycle law is α∈Br(K), the obstruction to descending E itself.

The determinant line bundle is O(2H) over the algebraic closure and has an actual K-model. Taking determinants of the isomorphisms squares the scalar cocycle. Thus 2α=0.

A stronger bound comes from sections: for a Pfaffian bundle h⁰(E)=6, and its global sections inherit the same projective Galois cocycle. The projective six-dimensional section space descends to a central simple algebra of degree 6, with Brauer class α or −α. Its index divides 6. Over number fields period equals index, so α has index at most two. Even without the number-field period-index theorem, prime divisors of the index equal prime divisors of the period, hence index divides gcd(6,2^∞)=2. The obstruction therefore splits over a quadratic extension of K, not a degree-six extension with an unwanted 3-factor.

For a bounded arithmetic construction of the splitting field, one can use a maximal subfield of the degree-two division algebra Brauer-equivalent to this class. The earlier explicit CSA splitting/chart compiler can reduce the degree-six central simple algebra to its division factor; alternatively a simpler *bounded odd-degree zero-cycle* route avoids factoring the algebra at all:

- Over K, projective rank-one section directions form the Severi–Brauer variety of the descended six-degree algebra. The class obstruction has index≤2, but constructing a degree-two point there still requires an explicit index algorithm.
- Instead use the generalized Severi–Brauer variety of right ideals of reduced dimension 2. It has a K-point by index divisibility, and a fixed-format rational parametrization once one such point is known; it is not automatically a bounded point search merely because it is geometrically rational. Thus this does not itself give a finite explicit splitting algorithm, unless the previous CSA compiler is supplied.

Given an actual bounded degree≤2 splitting field and explicit descended bundle there, the section-minor construction produces a degree-five cycle. Trace to K gives degree 5 or 10, coprime to three; no need to first descend the bundle itself over K. Consequently, for the cubic point-witness goal it suffices to produce a bounded K-rational **geometric Pfaffian moduli class**, with its isomorphism chart, even if its descent gerbe is nontrivial. The distinction is material: a rational isomorphism class on a coarse moduli space does not in general imply an actual rational sheaf.

For the stable syzygy class c1=H,c2=2, the same determinant argument gives 2α=0, but h⁰=3 gives index|3, so α=0. This recovers the peer's literal descent-free point equivalence from the dimensions alone.

A useful hierarchy of obstruction degrees thus emerges:
- syzygy stable class: rank2 + 3 sections force scalar descent;
- Pfaffian stable class: rank2 + 6 sections allow at most quadratic descent;
- the missing arithmetic mark lies in finding a rational coarse moduli point, rather than necessarily trivializing its gerbe.

This is a conditional effective interface. We have not constructed the rational stable moduli point or a PR height bound for it on a full-group smooth surface. If the geometric class or its comparison maps are not supplied, the finite Hom solver cannot conjure them.

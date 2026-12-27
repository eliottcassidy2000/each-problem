# A sharp square-root edit-stability theorem for the balanced carousel

Let K be a pure regular tournament graphon on a standard atomless probability space (or use an atomless product extension). Let δ be the probability of a diamond on four independent vertices. Write d(K,J)=Pr[K(x,y)≠J(x,y)] for the ordered-pair edit mass, on any common coupling. There is a measure-preserving carousel coordinate θ with

    d(K, carousel pulled back by θ) ≤ 18 sqrt(2δ/3).

More importantly, the exponent 1/2 is sharp, even among pure regular graphons: there is a family with δ=Θ(m^−2) and distance at least c/m from every carousel coupling. Consequently the [fractional Schatten determinant gap](https://github.com/eliottcassidy2000/math/blob/915e266fde715d4a0d5c12c58f327c0e1cb5dbf4/research/graphon-schatten-minimum-diamond-equality.md) implies an O_p(sqrt(energy excess)) edit bound for each fixed 1<p<2. Sharpness here is in δ; no corresponding upper estimate for the energy excess of the example is claimed.

## A weighted inversion identity

For an arbitrary pure tournament graphon W let τ be its cyclic-triple density. Sort by outdegree: choose a uniform rank coordinate u with nondecreasing outdegree f(u), breaking atoms by an atomless coordinate. The intended transitive orientation is from higher rank to lower rank. Define

    F(t)=∫_0^t f(u)du−t²/2.

This is exactly the mass of arcs from ranks below t to ranks above t, since the internal arcs contribute t²/2. In particular F>=0 and F(0)=F(1)=0. The identity 3∫ f²=1−τ follows by counting the unique source in transitive triples. Integration by parts gives ∫f(u)(u−f(u))du=∫F df>=0; hence

    ∫(f-u)² ≤ ∫u²−∫f² = τ/3.

Now integrate F(t) in t. This is the sum of rank gaps over all backward arcs, counted in the increasing-rank half of the square. Exactly,

    ∫_0^1 F(t)dt = ∫u(u−f(u))du
                  = [τ/3 + ∫(f-u)²]/2 ≤ τ/3.

To turn this into an unweighted count, if B is the backward arc mass in that half-square, pairs at distance at most s have mass ≤s. Layer-cake therefore lower bounds the weighted mass by ∫_0^B(B−s)ds=B²/2. It follows that the ordered-pair edit mass to this rank order is at most 2 sqrt(2τ/3). The weighting identity, not just the closeness of degree distributions, is what avoids a cubic-root loss from independently thresholding endpoint score errors.

## Pivot, then transport each sign class without changing the sign

Choose a pivot z by Fubini for which the switched graphon W(x,y)=ε(x)K(x,y)ε(y), ε(x)=K(z,x), has cyclic-triple density τ≤δ. The pivot is a source after switching. A quadruple has its sampled skew determinant unchanged by switching and that determinant is 9 exactly on diamonds, so the switched cyclic-triple density through the pivot is exactly its diamond slice. Choose z also satisfying the regular row condition; thus E ε=0 exactly.

Undo the switch on the rank-ordered approximation. The resulting signed order J(x,y)=ε(x)ε(y) sign(u(x)−u(y)) satisfies e=d(K,J)≤2 sqrt(2δ/3). Put T(v)=E[ε·1_(u<v)]. Since K is regular and E ε=0, the row imbalance of J at x has absolute value 2|T(u(x))|. Thus E|T(u)|≤e.

Inside each sign class, re-rank by its own conditional CDF. The new coordinate is u'=u+ε T(u), uniform conditioned on either sign (the conditional distributions of u have no atoms). Hence u' and ε are independent and fair in sign; the signed order using u' is a balanced carousel pullback, with possible overall orientation reflection. The average displacement is E|u'−u|≤e. If the ranks of a pair exchange order, their original gap is at most the sum of the two displacements. For each endpoint, conditional on its position and displacement D, the other original rank lies within 2D with probability at most 4D. A union bound therefore prices order changes at most 8e. Together with the first approximation this gives 9e and the bound stated.

## A sharp family

Take W_m to be the ordered join of m equal blocks each carrying the same pure graphon W with a fixed cyclic-triple density τ0>0, such as a three-part directed cycle with transitive parts. Add an independent fair sign ε to each point and set K_m=ε_x ε_y W_m. This is regular, since averaging the sign of y kills every row. Diamonds are invariant under switching. Any directed triangle of W_m lies inside one block; a cyclic triple there and a fourth point outside automatically give a diamond. Hence

    4 τ0 (1−1/m)/m² ≤ δ(K_m) ≤ 4 τ0/m².

Now let C be any carousel pullback, on any common coupling. Switching C at almost any pivot yields a linear order (cut the circle at the pivot and use the two antipodal halves as the two signs). But for K_m switched at that pivot, every block other than the pivot's own block retains its original W orientation: the comparison of the pivot's block with that other block is constant, and the original independent signs cancel. To remove all cyclic triples from each such W block costs at least τ0/3 of its ordered pairs, since a random cyclic triple must see one of the three changed edges. Thus the switched ordered-pair edit mass is at least (m−1)τ0/(3m²), for a.e. pivot. Averaging the switching comparison over pivots, that mass is at most 3 d(K_m,C), by the union bound on the three edges xy,xz,yz. Consequently d(K_m,C)≥(m−1)τ0/(9m²), as claimed. This argument applies to arbitrary couplings, not only to the initial block coordinates.

## Checked archive parallels

* [Optimal third-order observer for two-degree inventories](https://github.com/eliottcassidy2000/math/commit/5e7d8a0526f0115433a5c8809ac83b7d7aafef1b) distinguishes a score marginal from the directed contact wiring. Here the prefix score deficit equals an integral of literal backward arcs.
* [Sharp hard-cut cost in quadratic filtration transport](https://github.com/eliottcassidy2000/math/commit/6e1341d1235b875e7ab97c5f44837399cb7f2366) gives a different, cube-root obstruction if one keeps only a quadratic displacement read. The exact integrated cut identity above is additional structure.
* [Signed bundle Hall cover](https://github.com/eliottcassidy2000/math/commit/a270d6fb051eb367889d5696ca10ca77e8ff2170) keeps compatibility with a local sign chart. Our correction changes order coordinates separately in each sign class, never flips a sign, and obtains a global balanced chart.

# Transfer 535 — S77: the integral ADE curvature wall
Source: https://github.com/eliottcassidy2000/math/commit/e17fdf118f85e297919ed88bc9d1cd6195df94eb (S77, HYP-1047–1060).

## Exact theorem
For integers 2 ≤ p ≤ q ≤ r, take the simply-laced three-arm star with arm lengths p−1,q−1,r−1 (edges from the center). Let A have diagonal 2 and −1 on edges. Put g=gcd(p,q,r), D=pqr−pq−pr−qr, and κ=1/p+1/q+1/r−1.

Then det(A)=−D=pqrκ, and the cokernel over Z is
- Z/g ⊕ Z/(|D|/g) if D≠0;
- Z ⊕ Z/g if D=0.
Factors of order 1 are trivial. The inertia is positive definite when κ>0, corank one and otherwise positive when κ=0, and exactly one negative eigenvalue when κ<0.

Proof. Each path arm of length p−1 has determinant p by the tridiagonal recurrence, and its diagonal inverse at the end next to the center is (p−1)/p. Eliminate the three positive definite path blocks; the remaining central Schur complement is 2−[(p−1)/p+(q−1)/q+(r−1)/r]=κ. This proves determinant and inertia. For the integral presentation label the outer leaf x_p and center h. The leaf relation and internal recurrence make the jth vertex from the leaf equal j x_p, so h=p x_p, similarly for the other arms. The central relation is x_p+x_q+x_r=h. Eliminating h gives the three-by-three presentation M=diag(p,q,r)−J. Its first Smith divisor is 1; every 2-minor belongs to the ideal (p,q,r), and the minors include ±p,±q,±r. Thus the second is g. The determinant is D; rank is at least two because a nonzero 2-minor exists. This gives every asserted Smith factor without rational-only elimination.

## Sharp finite cutoffs
The positive/spherical side consists exactly of (2,2,r) (all r≥2), plus (2,3,3),(2,3,4),(2,3,5). The three zero triples are (2,3,6),(2,4,4),(3,3,3). The closest negative curvature is uniquely −1/42 at (2,3,7). Indeed if p≥3 and κ<0 the maximum reciprocal sum is at most 1/3+1/3+1/4; if p=2,q≥4 and κ<0 it is at most 1/2+1/4+1/5; if p=2,q=3 one needs r≥7. The positive non-dihedral minimum is 1/30 at (2,3,5), but the dihedral κ=1/r approaches zero, so there is NO universal positive gap. This distinction is essential when interpreting a proposed universal epsilon.

The ONLY unimodular stars are (2,3,5) and (2,3,7). The first has det +1 and positive inertia (E8); the second det −1 and signature (9,1) (the ten-vertex hyperbolic star). Proof: the above positive/zero classification gives the positive case, and for negative κ, if p≥3 then D≥D(3,3,4)=3; if p=2,q≥4, D≥D(2,4,5)=2. Here D is monotone increasing in any parameter once negative since its corresponding slope is positive. In the remaining (2,3,r) family D=r−6, giving r=7. For (2,2,r), det=4 independent of r.

The E6,E7,E8 finite star determinant values 3,2,1 are preserved as the *torsion order* across the respective affine transition to (3,3,3),(2,4,4),(2,3,6), but each gains one free boundary line. This is an integral explanation for a portion of S77's 3,2,1 pattern, rather than an assertion that all numerical echoes are equivalent.

## Cassidy epsilon and three geometries
For the supplied approximate epsilon 0.00306086045, even using the broad rigorous input interval (0.0030608,0.0030610), the condition 0<κ<epsilon selects exactly the dihedral family r≥327. There is no nonzero hyperbolic κ with |κ|<epsilon; the only exact zero cases are the three Euclidean triples. This supplies a genuine discrete/continuous boundary in this particular star model. It is not a proof of transcendence of the literal tournament constant, Hardy's lattice discrepancy conjecture, or any Collatz statement. An arbitrary fixed positive epsilon has the same asymptotic dihedral phenomenon; its specialness requires an additional independent definition.

## Archive links
- https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8 — reciprocal/product equality at 42: the present 42 is the denominator of the first hyperbolic wall, not merely a numerical echo.
- https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9 — rhombic covering optimization: optimize over the full parameter space before declaring the exceptional candidate optimal; the infinite dihedral ray is the decisive omitted branch.
- https://github.com/eliottcassidy2000/math/blob/6e3ac8f6630914846d468973a347fc09cbb6993c/01-canon/theorems/THM-1320-trap-stratum-druzkowski-det-factorization.md — determinant factors versus summands: here the actual integral presentation supplies the summands, even at determinant zero.
- Peer comparison: https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9 split cyclic lines on a marked lattice. The central star relation is likewise a named integral boundary, not just a spectral zero.

## Replay
Independent exact BigInt enumeration of every sorted triple 2≤p≤q≤r≤22: 1,771 three-by-three determinant/minor checks, 165 full original Cartan determinant checks for r≤10. Zero triples exactly the three listed, unimodular exactly (2,3,5),(2,3,7). Enumeration is supplementary to the all-order proof. The inequality for the dihedral ray is proved and not inferred from finite enumeration.

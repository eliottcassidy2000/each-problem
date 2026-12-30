# Local universal torsor test by bounded base chart precision

This is the direct complement to [Euler's proper associated bundle approach](https://github.com/eliottcassidy2000/each-problem/commit/4b055b2141a5133622511daa3d30519de1244537) and the [deep-unit fiber observer](https://github.com/eliottcassidy2000/each-problem/commit/a4c68ac98ac00d877f9ef28d348516508675c0bc). It avoids constructing a toric compactification for the local decision stage.

## Input interface

Let F be a smooth projective cubic over K=Q_p, defined integrally, and U a torsor under a K-torus split by an explicit finite Galois extension E/K. Suppose we are given finitely many projective principal open charts D_+(Q_j) covering X after base extension, over K, with integral homogeneous Q_j. On each chart give the descent cocycle of a chosen split trivialization, in a cocharacter basis, as invertible regular functions over E. In the projective degree-zero localized coordinate ring, express each coordinate and its inverse as

    r=P/(c Q_j^u),    r^-1=P'/(c' Q_j^v),

where P,P' are homogeneous integral E-polynomials, c,c' are nonzero integral E-constants, and u,v>=0. They are identities as functions on X, not necessarily off X.

These finite chart data exist in the universal-torsor situation: after splitting, the torsor is a product of frame torsors of line bundles. Choose a finite Zariski principal-open cover trivializing all the finitely many line bundles, refine by all Galois translates so that the charts are invariant, then express the descent coordinate ratios as units in the chart ring. If charts begin over E, taking products of conjugate chart polynomials gives K-principal opens; for any K-rational point in an E-chart all its conjugates also contain that point. Thus the refinement covers the K-points. A global common Bezout identity below requires the refined cover to cover X geometrically; keep a full finite Galois-stable common refinement of the original cover (or restrict to the standard geometric cover of K-principal opens when constructed from the underlying line bundles). We assume a covering system with explicit identity, and do not assert a bound on compiling it from the original cubic.

By the projective Nullstellensatz, for a geometric covering system one can supply a common integral certificate

    N_X x_i^M = sum_j H_ij Q_j + A_i F       for all i,

after clearing denominators, with all terms homogeneous and N_X nonzero. The [gradient certificate](https://github.com/eliottcassidy2000/each-problem/commit/c86032a2721c53dc634a36f682177e9f2a36b8dc) similarly supplies a nonzero integer N_grad for the partial derivatives.

## Exact precision

For a primitive K-point x, the cover identity forces at least one Q_j(x) with v_p(Q_j(x))<=v_p(N_X), since a coordinate is a unit. Write e=v_E(p) and C=e v_p(N_X). On that chart v_E(Q_j(x))<=C. The inverse descriptions imply

    -v_E(c)-u C <= v_E(r(x)) <= v_E(c')+v C,

and therefore v_E(P(x))<=v_E(c)+v_E(c')+(u+v)C. Take M_0 to be the maximum of this last bound over all chart cocycle coordinates, and also include C. Let a=e+1, b=a+v_E([E:K]), the depth of the deep-unit detection lemma. Choose integer B satisfying

    eB >= M_0+b+1,     B > v_p(N_grad).

If y is any primitive integral tuple congruent to x mod p^B, not necessarily a point of X, the evaluations of integral polynomials P,Q_j on y differ from their values on x by numbers of valuation at least eB. Denominators and numerators stay nonzero and

    r(y)/r(x) in U^b.

This is just the quotient of two near-1 ratios, with the integer exponent u on the denominator. The inequality also preserves the marked valuation and determines the same cochain in N tensor (E^×/U^b). With multiple chart valid at a point the cocycles give the same class, via change of trivialization.

Now enumerate primitive integer tuples y mod p^(B+v_p(N_grad)). Retain those with F(y)=0 mod that modulus. By the gradient identity at least one derivative has valuation <=v_p(N_grad) and B>v_p(N_grad), so strong Hensel gives a genuine point x congruent to y mod p^B. Choose every chart with v_E(Q_j(y))<=C; valuation preservation ensures at least one from the covering identity at the genuine point. Evaluate the cocycle coordinates at y modulo U^b; they are the actual reduced cocycle at x by the comparison above. Use the finite presentation of the valuation-plus-unit quotient to test whether this cocycle is a coboundary. The deep-unit lemma proves injection on H^1, so this succeeds iff the actual fiber at x is soluble.

Conversely any U(K)-point lies above an X(K)-point; choose a primitive representative and reduce it modulo the enumerated modulus. Its chart and reduced fiber class are included and pass. Thus the finite test is exact in both directions.

All enumerations and arithmetic bounds are primitive recursive **in the supplied finite chart data and certificates**. This is a direct finite interface for the local nonproper torsor problem. The unresolved construction task is primitive-recursive global compilation of the chart/trivialization/Bezout data and the finite S-unit descent presentation from the initial cubic coefficients. The proof does not claim the entire local/global theorem is formalized in IΣ_1.

In particular no search for a point in an unbounded nonproper affine fiber is required: properness of the base gives the finite denominator fence, and the deep-unit group averaging makes that fence sufficient.

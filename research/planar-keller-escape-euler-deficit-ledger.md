# Euler deficit ledger and the unibranch planar escape obstruction

This extends the [weighted homogeneous no-go argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798583158066939) beyond weighted homogeneous curves, without claiming the planar Jacobian conjecture.

Let F:C² -> C² have nonzero constant Jacobian, generic degree d, and nonproperness locus D a nonempty reduced algebraic curve. Every fiber is finite by the local inverse theorem and algebraicity. Let D_i be its irreducible components, and choose a finite set S containing all singularities, component intersections and exceptional points where the cardinality of the fiber changes along a component. Write e_i=d-m_i, where m_i is generic fiber cardinality on D_i, and e_p=d-|F^-1(p)| for p in S. Let C_i be the normalization of D_i and b_ip the number of points of C_i above p. Then

    d-1 = sum_i e_i chi_c(C_i) + sum_(p in S) (e_p - sum_i b_ip e_i).

Indeed the fiber cardinality off D is d and Euler integration for constructible maps gives 1=d - integral_D (d-|fiber|) d chi_c. Each D_i minus S is isomorphic to C_i minus its preimage of S. Add the displayed contributions by finite additivity. Also e_p>=e_i for every incident component: finite preimages of p have disjoint local inverse neighborhoods and persist along every neighboring branch. Similarly each e_i>=0.

In particular if D is irreducible with normalization C and a bijective normalization morphism (one branch at every point), the formula collapses to

    d-1 = e + sum_(p in S)(e_p-e).

All summands in this last sum are nonnegative. Hence e_p<=d-1 EVERYWHERE on D; the map is surjective, and more precisely sum_(p in S)(m-|F^-1(p)|)=m-1 for generic m=d-e. A point with transitive local complement monodromy is impossible: if it had a finite preimage, its local inverse would extend to the whole small complement and give a fixed sheet, whereas a transitive permutation group on d>1 sheets fixes none. Transitivity would force an empty fiber, contradicting the ledger.

This does not require a homogeneous equation, a torus-knot link, or a linear target coordinate. A broader sufficient no-go criterion is any escape curve with normalization components isomorphic to C and an incidence tree in which all branches at any intersection are smooth or unibranch on their own component, provided each intersection p satisfies e_p>=sum_i b_ip e_i and at one unibranch point there is transitive local monodromy and the resulting total ledger exceeds d-1. The exact identity, rather than that extra conditional criterion, is the main result. At multibranch intersections the difference between maximum and sum of incident deficits matters, so nonnegative correction cannot be presumed.

The hypotheses about irreducibility and bijective affine-line normalization are conditional, not asserted for general Keller nonproperness curves. This does not transfer the [3D cubic escape normalization](https://github.com/eliottcassidy2000/each-problem/commit/8a1358dd1a91f382eefa9f20885240b8ae9f3ceb) to a planar map, but gives a precise target: constrain singular branch identifications and local monodromy simultaneously.
# Every discriminant component is already defined over the physical node splitting field

2026-12-30. Uses the reviewed [boundary-cluster delta theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/a2d628a15eb30fc02b8c06804699fdaea6c3c275) and [complete line-factor converter](https://github.com/eliottcassidy2000/each-problem/commit/9b1c2c2b1cf158d40aa9ee77feb343288b648afd). This is a field-budget improvement valid for *all* geometric components, including conics and higher degrees.

Keep the ordinary isolated fifteen-node norm-trace chart with conjugate cubic field, reduced plane sextic D, smooth q_i and finite common base. Let L0 be the actual node splitting field over marked base E; the projection map is defined over E. Let r be the number of geometric D components. Twelve outside parent nodes count with multiplicity at their projected locations; call these locations marked. The reviewed local theorem gives δ_z(D) at least the number of parent nodes above z, and at EVERY marked location the curve multiplicity is exactly two: the open invertible critical case has a nondegenerate ordinary quadratic term; the one-zero and common-base cases have a nonzero rank-one quadratic term.

**Theorem.** Every geometric irreducible component C of D is individually defined over L0; no further factor-splitting field is needed.

Proof. The global total delta is at most 9+r, by genus of a plane sextic. Thus the sum of δ_z over UNMARKED locations is at most r−3. For a reduced curve, local delta is the sum of the intrinsic deltas of its component germs and their pairwise local intersection multiplicities. Bezout gives positive total intersection multiplicity deg(C)deg(C') for every distinct pair of geometric components. If a fixed component C had marked intersections with at most one other component, then all intersections with at least r−2 other components would be at UNMARKED locations. Their contributions to total unmarked delta would be at least r−2 (even if several such intersections share one location, their pairwise intersection contributions add). This contradicts the budget r−3.

So C has a marked intersection with component C' and a marked intersection with a DIFFERENT component C''. These two marks are distinct: curve multiplicity two at a marked location precludes three components through it. They determine C *uniquely among the components of D*: the other component at the first mark is C', the other component at the second mark is C''. Each marked point is defined over L0 because it is the projection of an actual physical node. Every automorphism over L0 thus fixes both marks, permutes D components, and must fix C. The irreducible factor of C normalized at a nonzero coefficient has coefficients in L0. QED.

In particular the line-component field budget requires no extra conic splitting, discriminant square root, or assumption that twelve projected nodes are distinct. This is stronger than a geometric factor count; it uses the exact marked delta budget.

## Consequence for Singer's cyclic case

In the Singer rank-tariff 4 branch with Galois group C15, the marked rank-six chart field E has degree five over Q and L0/E is cyclic cubic ([classification](https://github.com/eliottcassidy2000/each-problem/commit/baeede793341a360d885e08ee1b8f65f4b7c5409)). Thus the Galois action on every geometric D component has orbit size 1 or 3. A number of line components not divisible by three forces a fixed E-line. Combining the delta result (3<=r<=5, with six lines excluded in [reviewed parity proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/0dff6d7940414a2eabbd5d5d9348f20ed6299ecc)), the only degree patterns that can lack an E-line are:
- 2+2+2 (all conics, r=3),
- 3+1+1+1 (three lines in one cyclic orbit, r=4).

Indeed r=3 gives 4+1+1, 3+2+1, 2+2+2; r=4 gives 3+1+1+1 or 2+2+1+1; r=5 gives 2+1+1+1+1. For all other patterns there are 1,2, or4 lines, so an E-line is guaranteed by the actual splitting field. The full line converter plus the supplied-quintic-line descent gives a bounded Q-point in those cases, irrespective of tangencies.

This is scoped to C15 and the stated geometric guards. The C3×D10 Singer variant allows quadratic line orbits (the transverse quadratic-pair gate is relevant); Petersen A5/S5 permits further orbit structures. The all-conic and cyclic triangle patterns remain open. Here r counts sextic components, not the earlier rank tariff.

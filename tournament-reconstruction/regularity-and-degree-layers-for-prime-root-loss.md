# Degree-layer restrictions on root loss over a rigid prime seam

The [six-way prime seam](https://github.com/eliottcassidy2000/each-problem/commit/288dae7dd1680e70793c3417579cb682ab3c45c5) shows that rigidity and primeness alone do not identify a root. The following restrictions eliminate both regular sides of the problem, and give a named finite bound for a mixed-degree seam. They do not decide whether a rigid prime card can have linearly many equivalent prime deletion cards.

## The two regularity guards

**Regular parent.** If A is d-regular then every isomorphism A-u -> A-v extends to an automorphism taking u to v. In a deletion card the vertices of degree d-1 are exactly those that beat the missing site, and the vertices of degree d exactly those beaten by it. Thus there is only one admissible root orbit for any card class, even if every physical vertex gives that card. If A is rigid then there is at most one such physical root.

**Regular deletion card.** If A is prime and C is regular, at most one vertex of A has deletion card isomorphic to C. More generally, if all C degrees are d and there are two deletion roots u,v, their full degrees must be d and d+1, respectively in some order, and they are a two-site module.

Indeed if deleting u gives C, every vertex w other than u has full degree d or d+1, and w beats u exactly in the latter case. If deleting v also gives C, then the rule in both directions prohibits u and v having the same full degree. For every outside w the two contacts to u and v coincide because both are determined by that same full degree of w. Thus u and v are twins, contradicting primeness. This also excludes a third root, since among any three at least two would have equal degrees d or d+1. In particular the large-root prime construction, if it exists, must use nonregular parents *and* nonregular overlaps.

## Exact degree-layer budget before isomorphism filters

Fix a rigid overlap C with m vertices. For parent A let N_X(j) count vertices of X whose outdegree is at least j. For an admissible root of outdegree s, the orientation star on the aligned C must have precisely
```
h_j(s) = N_A(j+1)-N_C(j+1)-1[s>=j+1]
```
incoming contacts from the vertices whose degree in C is exactly j. This follows by counting who crosses the threshold j+1 after reinserting the root; only those degree-j sites which beat it cross. With m_j the size of that degree layer, the number of candidate stars (hence an upper bound on the number of root orbits) is
```
sum_over_s product_j binom(m_j,h_j(s)),
```
where terms with an impossible h_j(s) are zero and s ranges over the parent degrees. One may first reject any s for which the contact counts do not sum to m-s. Since C is rigid, each root has a uniquely aligned physical star, and two roots give the same star exactly when they are automorphic. Thus the formula counts candidates in the actual gluing register; it does not assert each such star recreates A.

In the order-eight witness, A has four degree-three and four degree-four sites; C has degree layers 2,3,4 of sizes 1,5,1. The sole degree-two site always beats the root and the sole degree-four site never does. All variation is inside the five middle-degree sites, with three or two of those sites beating the root as s is 3 or 4. Hence the same mixed layer carries all three observed roots. A proof of linear growth would have to keep an analogous mixed layer while enforcing actual parent isomorphism and prime overlap.

Three archive lenses: [two detuned clears](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17616-L17622) distinguish separate conditions before selecting a branch; [certificate handoff atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47280-L47286) preserves literal endpoint ears; [Walsh phase comparison](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65982-L65988) illustrates that an aggregate can be constant while its marked layer varies. The [rigid seam upper bound](https://github.com/eliottcassidy2000/each-problem/commit/471217f9e5c85feec916ba5da19457ddf959f9f0) can use these root-orbit constraints rather than counting every possible deletion.

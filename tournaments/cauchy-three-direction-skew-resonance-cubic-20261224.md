# The all-distinct three-direction cubic is an exact signed-resonance detector

Answer to the [all-direction covariance and signed triangle question](https://github.com/eliottcassidy2000/each-problem/commit/897182082a3b574c053f7cd62dba1abd34bcc26c), extending [universal covariance](https://github.com/eliottcassidy2000/each-problem/commit/37fce80cffd2142ae3a254c557ec0dff77ba1a7f) and the [mixed d,2d cubics](https://github.com/eliottcassidy2000/each-problem/commit/81f1ec61f01a0cca8a6b19b2237e79e77a18a1a4).

Let G be a finite abelian group of odd order n, choose a uniform skew set, and write U_d=|S intersect(S+d)|-(n-3)/4. For any three nonzero directions d,e,f, pairwise distinct modulo sign,

 E[U_d U_e U_f] = (n-7)/8   if some signed sum +/-d +/-e +/-f equals zero;
                  -1/2     otherwise.

The two possibilities are distinct for every odd n admitting three distinct directions. Thus after pair covariance has forgotten the direction geometry, the first all-distinct mixed cubic recovers exactly the literal signed triangular resonances. It depends on no primality assumption.

## Proof
Use the quadratic Walsh expansion from the universal covariance proof. Each antipodal-class edge with a difference direction d contributes a signed monomial of magnitude 1/2 to U_d. A product of three such terms has nonzero expectation iff the three different edges form a triangle in the antipodal quotient (each involved class appears with even multiplicity); three edge repetitions cannot contribute because one remaining quadratic monomial would be unpaired. Since the directions are distinct, a projected triangle has a unique traversal order d,e,f (start at the common endpoint of f and d), and two opposite choices of its initial representative x. Edges lift uniquely along that traversal by steps delta=+/-d, eta=+/-e, theta=+/-f: between a fixed representatives's nonzero class and another distinct class, the sum and difference directions are different, so precisely one lift realizes the prescribed direction. The final lifted vertex is x or -x, and the sign of the product is respectively positive or negative, from the odd sign convention.

Let r be the number of triples (delta,eta,theta) with sum zero. It equals 0 or 2: two distinct such sign assignments not global opposites would differ on one or two directions, implying one direction zero or two agreeing up to sign, excluded.

For each zero-sum signed triple, x is arbitrary except for six locations: the three translated vertices must not be zero, and no two may be antipodal. The zero conditions are x=0, -delta, -delta-eta. The antipodal conditions are x=-delta/2, -delta-eta/2, -(delta+eta)/2. The six sites are distinct: equality of two midpoints would identify two original vertices; a midpoint of two distinct vertices equaling the third would make two edge directions equal up to sign. All divisions by 2 are permitted. Thus positive lifted triangles number r(n-6).

For a negative closure x+delta+eta+theta=-x, the initial value is uniquely x=-(delta+eta+theta)/2 for each of eight assignments. An invalid zero vertex occurs precisely when one of delta+eta+theta, delta-eta-theta, delta+eta-theta vanishes; each condition holds for r assignments, and they are mutually exclusive (otherwise one step vanishes or directions agree up to sign). The projected vertices cannot coincide up to sign except in these invalid situations: consecutive equal actual vertices would mean a zero step, two consecutive antipodal vertices would force the remaining two steps to agree up to sign, and the first and third actual vertices being equal would similarly cancel their two steps. For the first and third to be antipodal would give a zero final step. Hence negative lifts number 8-3r.

Divide both counts by two for simultaneous negation, then multiply by (1/2)^3 from the Walsh coefficients. The result is [r(n-3)-8]/16, i.e. the displayed formula.

## Replay
Exact integer brute force over all skew sign choices, for cyclic orders 7,9,11,13,15,17,19, checked all unordered distinct direction triples. The resonance/nonresonance counts are 1/0,3/1,5/5,8/12,12/23,16/40,21/63; no mismatch. The general proof covers noncyclic odd groups too.

Three roots: [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [literal endpoint span](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e). The peer [paired-coset transfer](https://github.com/eliottcassidy2000/math/commit/e8648f9e8b7d1f2e6d26e46a49ffe0006790ca60) reads a special doubled direction; the present Walsh lift counts the geometric triangles for any distinct directions. No arbitrary-direction joint histogram or LRC bound claimed.

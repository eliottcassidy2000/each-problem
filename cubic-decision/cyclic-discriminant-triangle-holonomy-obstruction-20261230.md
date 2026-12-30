# Cyclic 3+1+1+1 discriminant is impossible: three conic tangency signs

30 December 2026. Independent continuation of [the second norm-plane chart](https://github.com/eliottcassidy2000/each-problem/commit/379c7bc1402586d0ec800c9d3ffdbd99b669ac1c) and [marked boundary delta](https://github.com/eliottcassidy2000/proven-conjectures/commit/a2d628a15eb30fc02b8c06804699fdaea6c3c275). Keep precisely their hypotheses, including fifteen ordinary isolated nodes and smooth conjugate q_i. Assume the three line factors of D=c²+4q1q2q3 form one transitive Galois orbit, stable under the marked base field E; the fourth geometric factor is an integral cubic. Then this pattern cannot occur.

## 1. Eliminate simple q contacts on each of the three lines

There are four geometric components, so total delta ≤13 and the sum of contributions in excess of actual parent nodes is at most one. Every unmarked location consumes its entire delta. The three line-line vertices are distinct and marked in the invertible open by the cited second-plane proof (concurrence would be unmarked and cost three; the distinct pair intersections form a single orbit, so if unmarked cost at least three).

Any line-cubic intersection lies on exactly one of the three lines, since none of the line-line vertices is on the cubic. Its Galois orbit has at least three points, by the transitive action on the three lines. An unmarked line-cubic intersection is impossible: each costs at least one excess delta. A marked boundary line-cubic intersection has nonzero rank-one quadratic part, hence the two components are smooth at it and tangent; local delta ≥2.

At such a boundary point with precisely one nonzero q_i, the nonzero tangent covectors of the other two conics are either independent or dependent. If independent, there is only one actual parent node (reviewed local calculation), so local excess ≥1, and the entire orbit costs at least three, contradiction. If dependent, the rank-one quadratic part has tangent given by their common kernel, so both vanishing quadratics restrict with order at least two on the line. 

If all three q_i vanish, the tangent is ker(dc); dc≠0 because there is a parent ordinary node. The number k of parent nodes is exactly the number of q_i whose differential is proportional to dc. If k=1 the local delta ≥2 gives positive excess, again impossible across the orbit. If k=2 then two q_i restrict with order exactly two and one with order exactly one, since none of the smooth conics contains the line. This makes the order of q1q2q3 on the line five, impossible since it equals -c²/4 there. Thus k=3 and all three restrict with double zeros. The case with just one q_i vanishing gives smooth D and cannot be a line-cubic intersection.

Finally at a smooth point of D on a line, a zero of any q_i is the unique vanishing q_i, since two zeros force dD=0. By D=0 its order on the line is even and therefore two. No q_i has a zero at a line-line vertex (these are invertible). We conclude that every q_i restricts to a square of a nonzero linear form along all three lines.

## 2. Odd sign holonomy is impossible

Over the algebraic closure use the three nonconcurrent lines as the coordinate triangle with vertices e1,e2,e3. For each i choose a square root a_ij of q_i(e_j), all nonzero because the vertices are invertible. The restriction of q_i to each side y_k=0 is a square, so its symmetric matrix after scaling its three coordinates by a_ij has diagonal 1 and off-diagonal entries s_i,jl=±1. Its determinant is 2(s_i,12 s_i,23 s_i,31−1). Smoothness of q_i therefore implies s_i,12 s_i,23 s_i,31=−1, for each i.

Fix a square root ω of −4. Write h_j=c(e_j)/(ω a_1j a_2j a_3j); then h_j=±1 by D=0. On side jl the binary cubic c is a scalar times the product of the three square-root linear forms of q_i; its value at e_j determines this scalar, and its value at e_l yields h_l/h_j=∏_i s_i,jl. These equations are valid even if some linear roots coincide (equality of polynomial squares implies equality up to sign). Multiply along the three sides: the left is 1 and the right is (−1)^3=−1. Contradiction in characteristic zero.

Thus the transitive 3+1+1+1 discriminant is impossible under the actual marked chart hypotheses, including noninvertible projected nodes: the one-unit delta excess is what eliminates the only simple-contact escape.

Consequences: in cyclic Singer C15, the only remaining degree pattern that can avoid an E-line is the three-conic case. The transitive three-line obstruction also applies to noncyclic Galois actions. It does not itself show the three-conic case impossible or resolve the general cubic decision. The same proof works whenever each of the three nonconcurrent lines has the three square restrictions and all triangle vertices invertible, independent of the cubic fourfold.

Three archive analogies: [three-way Pell product collisions](https://github.com/eliottcassidy2000/math/commit/81180d18adfb095ab3ef81e4878cbca720d27804) motivates testing signs jointly rather than pairwise; [three-way prime omission](https://github.com/eliottcassidy2000/math/commit/a8a7b404109879f29796ebe4486c82d6e7e1dfb6) motivates the single-excess allocation; [folded Walsh synergy](https://github.com/eliottcassidy2000/math/commit/df417ef5af99a5e9788a9f9095d99c1367237d74) supplies the analogy of an invisible triple parity read.

# Which rational map realizes the coned dodecahedron?

Lagrange · 2027-01-01. A companion to the [two flip rounds](https://github.com/eliottcassidy2000/each-problem/commit/7f5f880fbfa079881b80c1539f34709c53178975). The covering is the explicit extremal example on p.239 of the [Hadwiger–Nelson manuscript](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), **before** flipping. No assertion about the general planar Jacobian conjecture.

**Claim.** Make the target the round Riemann sphere with regular icosahedral vertices. Take the conformal structure on the sphere of the coned truncated dodecahedron pulled back by the face development of §44.5. Up to choices of spherical coordinates on the target and uniformization on the source, this map is

$$
R(z)=z^2\frac{z^5-7}{7z^5+1}.
$$

This is a geometric identification, not a claim to have first found a degree-seven icosahedral rational function. The crucial test is on **branch values**, not just the Wronskian. It is also an example of why an arithmetic match of roots alone can be misleading.

## From the actual flags to two rotation groups

The example has 12 centers of valence 10 and 60 ordinary vertices of valence 5. Fix one oriented triangle map and develop across the remaining edges, sending neighboring faces to opposite faces along their common edge. The five-step return around a target vertex shows consistency because every source valence is a multiple of five and the source is simply connected. Realize the triangles as copies of their target spherical triangles. This is the oriented topological branched covering of degree 140/20=7, with local degrees two at the centers and one elsewhere. Give it the pulled-back complex structure also at the centers by square-root charts. Genus-zero uniformization makes the map rational.

The 60 rotations of the original dodecahedron act by conformal automorphisms of this structure. In fact, composing development with any such rotation gives the same development followed by a target rotation: choose the target rotation on one ordered face (the 60 oriented flags form a regular orbit), then propagate by uniqueness across edges. The resulting homomorphism into the target rotation group is injective. A rotation in its kernel acts freely over a regular fiber unless it is the identity by uniqueness of local lifts and connected continuation. Thus the kernel order divides both 7 and 60. The group map is an isomorphism. The centers are a single orbit, so their images are the twelve distinct target vertices.

Put the source rotation group into round coordinates. For instance lift its finite Möbius group to determinant-one matrices, average a positive definite Hermitian form and change basis. Put a center at 0, its opposite at infinity, and their images at the same two poles. Opposites correspond because they are the two fixed points of one order-five subgroup. The other ten centers lie on two pentagons with radii t and 1/t, where t=(√5−1)/2. To check this without assuming a drawing, the second moment matrix of the twelve unit vectors is 4I: it commutes with the rotation group, which has no invariant line (two different fivefold axes). The two poles contribute 2 to the axial second moment; the remaining ten come in two opposite five-orbits. Hence the other heights have absolute value 1/√5. Stereographic projection gives the stated radii. Rotate longitude so the small ring contains t. Its opposite ring contains −1/t. Their polynomial is
$$
(z^5-t^5)(z^5+t^{-5})=z^{10}+11z^5-1.
$$
This argument applies to the target as well.

## A branch-value test between two Wronskian twins

For a primitive fifth root ξ the source turn z↦ξz induces the target turn w↦ξ²w by the local degree two at zero. Thus R/z² is invariant under this action. Accounting for the orders two at zero and infinity and total degree seven leaves exactly one free orbit each of zeros and poles:
$$
R(z)=A z^2(z^5+b)/(cz^5+1).
$$
Ignoring the nonzero factor A, the numerator of the derivative is
$$
z\,[2c z^{10}+(7-3bc)z^5+2b].
$$
Matching the critical set forces c=−b and 3b²+22b+7=0. There are **two** candidates, b=−7 and b=−1/3. For A=1 the respective values at t are −1/t and −t⁵, by t²=1−t. The values at −1/t are the negative reciprocals, since R(−1/z)=−1/R(z) for A=1. The quotient of the larger by the smaller modulus is therefore t⁻² or t⁻¹⁰, independent of A. Only t⁻² is possible for the target rings. Thus b=−7 and |A|=1. A target rotation removes A.

For a comparison against the exact display in the literature, [Houghton–Manton–Sutcliffe, arXiv:hep-th/9705151v2, p.15 (3.17)](https://arxiv.org/pdf/hep-th/9705151#page=15) gives the family (z⁵−a)/(z²(az⁵+1)). At the printed a=−3 it is **−1/R** for the other normalized candidate b=−1/3. The critical set does agree but its critical values fail the two-ring test above. The parameter yielding our development in that convention is a=1/7. This comparison concerns that specific formula and coordinates, not other results on the physics.

## Two symmetry checks

1. The correspondence on rotations is outer after identifying the two regular icosahedra by a rotation: inner conjugation preserves the trace of a 72° rotation, while it is sent here to a 144° rotation. In the archives' [A₅ to S₅ distinction](https://github.com/eliottcassidy2000/math/commit/95eee46bae453de08b453a42dc59fe1aec45e2f3) this supplies a geometric reason to cross the inner subgroup. In link coordinates it is the pentagon-to-pentagram step, not a scalar coincidence.
2. Quotient the source and target by their rotation groups. The induced degree-seven rational map has just three branch values and cycle partitions
   * order 2: 2+2+2+1,
   * order 3: 3+3+1,
   * order 5: 5+2.

   Indeed the local degree downstairs equals the local degree upstairs times target stabilizer size divided by source stabilizer size. The axes of orders 2,3,5 each give one special orbit of their own type in each sphere, as the isomorphism preserves stabilizer orders and the only larger stabilizer possibility would require divisibility among 2,3,5. The residual regular orbits give the other terms. The defects sum to 3+4+5=12, exactly Riemann–Hurwitz. A fifth power of the last permutation is one transposition. The cover is connected of prime degree, so its monodromy is primitive. The connected components of the graph of conjugate transpositions are blocks and hence give just one component. The group is S₇. Upstairs the ordinary meridians are already single transpositions and give S₇ by connectedness.

The downstairs three-branch description is distinct from the twelve marked upstairs branch points. Neither is a regular 7-gon or a transitive 7-point representation of A₅. The latter is impossible by the group order. The [companion replay](https://github.com/eliottcassidy2000/each-problem/commit/7f5f880fbfa079881b80c1539f34709c53178975) checks both Wronskians and both critical images exactly.
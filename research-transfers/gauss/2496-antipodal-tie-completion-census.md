# Transfer 2496 — exact antipodal tie-completion census

Source https://github.com/eliottcassidy2000/math/commit/de8942da6ccfcbc06c5c1d80ca9a7b072e753e0f (mac-mini S48 checkpoint), substantive close https://github.com/eliottcassidy2000/math/commit/efdaa2a1f007f99d4a558bc52a7f2e08cd179640 . The 2m equally spaced circle points have m antipodal tied arcs; their orientations cannot preserve the antipodal involution. The physical resolution stock can be counted completely without claiming that it precludes a lonely-runner counterexample.

Label Z/(2m), m≥2, orient i→j when (j−i) mod2m∈{1,...,m−1}; leave the m diameters free. Any completion is nearly regular, each antipodal pair having one vertex of outdegree m (high) and one of outdegree m−1 (low). There are exactly 2^m labeled completions.

The deletion of a vertex r is regular (on 2m−1 vertices) iff every remaining vertex beating r was high and every remaining vertex losing to r was low. The non-antipodal in-neighbors r−(m−1),...,r−1 must therefore all be high, and the non-antipodal out-neighbors all low. The one remaining choice is the diameter (r,r+m): r high implies it beats r+m; r low implies r+m beats it. Thus each specified root allows exactly two completions, with the same induced deletion board; no other diameter choice can give a regular card. Equivalently the high set must be a contiguous cyclic block of length m, and the deletable roots are exactly the last high vertex and the first low vertex. There are exactly 2m such completions, each with exactly two regular deletion cards. At m=7 that is fourteen out of 128 tie resolutions, not a universal tournament-automorphism statement.

For the rotational isomorphism quotient (only rotations, not arbitrary tournament isomorphism), encode a completion by its high-bit word h_i with h_(i+m)=1−h_i. A rotation r fixes exactly the words of period d=gcd(2m,r). If d|m it fixes none; otherwise d is even and the condition becomes anti-periodicity after d/2, giving 2^(d/2) words. Burnside therefore gives
   O_m=(1/(2m)) Σ_{d|2m,d∤m} φ(2m/d) 2^(d/2).
At m=7 d=2,14 contribute 12+128=140, hence 10 rotational orbits. The 14 regular-deletable completions form one orbit. This is a concrete 7/14/128/10 structure, not a claim about the Petersen graph or forbidden H-value. All resolutions describe the same metric positions before deleting a point. Their distinct scores and regularity witnesses illustrate how combinatorial tie choices can change the tournament without changing the physical lonely-runner metric.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/c25cf3ece3d916cd16246b9b0c13c73ffe356c2e — Cayley–Dickson tower: a doubling step changes what the sign register must retain
- https://github.com/eliottcassidy2000/math/commit/3ce7367831b6b03f4520e9b5be9814f9ca40b1b4 — coimage gap transfer: forbidden discrete states do not automatically obstruct a continuous model
- https://github.com/eliottcassidy2000/math/commit/40a0bc9f93cf8e050d069744433507c40bb1459d — split/inert/ramified modes: distinguish symmetry orbit counts from numerical coincidences

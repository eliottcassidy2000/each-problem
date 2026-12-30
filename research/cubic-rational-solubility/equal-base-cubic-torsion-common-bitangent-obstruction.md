# Equal base-cubic torsion would force a named common bitangent or secant

30 December 2026. Answers the pairwise-square question following [the base-cubic two-torsion dichotomy](https://github.com/eliottcassidy2000/each-problem/commit/374cb7df64165409a3f51632393506f1aeeeef41). This distinguishes exactly which arithmetic field data are needed.

Let C be a smooth marked E-plane cubic having all-even intersection divisors with the branch conics G_i. It avoids their twelve crossings. Suppose η_i=η_j in Jac(C)[2]. Over the algebraic closure, G_iG_j restricted to C is a square of a section of O_C(2). Lift this section to a unique plane quadratic Q: quadrics restrict isomorphically onto H⁰(C,O_C(2)). The resulting identity is
```
             G_i G_j − Q² = C · L_ij,
```
with L_ij nonzero and LINEAR (quartic minus cubic). It cannot be zero because the product of the two distinct integral conics is not an ambient square. Both branch equations can be chosen over the pair label field. The section square root on C, and hence its lifted square, is unique up to sign of the root, so Q² descends even if Q does not. Thus the residual line is defined over the pair label field.

On L_ij the two conic divisors must have the same parity. Each has degree two. Either both divisors are double points, making L_ij a common bitangent, or both have two simple points and the unordered pairs are equal, making L_ij a secant of two G_i∩G_j crossing points. This is an exhaustive finite bank of at most ten lines. No assumption that C meets or contains either of the two secant endpoints is used.

## Two independent exclusions in the native setting

For the actual transitive Petersen A4 marking, the pair stabilizer V4 acts regularly on its four crossing points. No size-two subset is stable under the whole regular group, hence no secant defined over that label field. This remains true whenever that crossing action survives.

For bitangents, use the [native simultaneous diagonal reduction at 43](https://github.com/eliottcassidy2000/each-problem/commit/b35e6bb327bf803e06f729fa2ccc57900de8d81f). If the pair label field and the diagonal frame admit this reduction with odd residue degree over F43, none of the three pairs has a rational common bitangent. Indeed for conic coefficient rows g_i,g_j a line with coefficients (u,v,w) is a common tangent iff (u²,v²,w²) lies in the one-dimensional kernel of the two reciprocal coefficient rows. Compute that kernel by a cross product. At p=43 the native G rows are (22,13,6),(36,3,35),(38,1,18). The ratios of coordinates two and three to the first in the respective dual kernels are:
```
pair 01: (21,18),  18 is nonsquare
pair 02: (7,41),    7 is nonsquare
pair 12: (12,37),  12 and 37 are nonsquare.
```
All three coordinates are nonzero. A projective line over the local field can be normalized to integral coordinates with one unit; its reduction still satisfies both dual conic equations, since the two smooth conics have good reduction in this frame. It would give a rational point of the common-tangent bank in the residue field. Nonsquares persist over odd residue degree. Thus under that native-place guard the residual line cannot exist, and the equal-class possibility is excluded. The only remaining all-even possibility has three distinct nonzero 2-torsion points, with the separate constant twist test.

The residue guard is important. If coordinates are supplied only after a twist, or if a chosen place has even residue degree, the mod-43 numbers alone do not establish nonexistence of its bitangent. This is not a blanket exclusion over every quadratic marked-field extension; it also does not establish existence of the distinct-class case or reach an ambient rational point.

Archive lenses: [six-star owner matching](https://github.com/eliottcassidy2000/math/commit/20675f931fba0872deb79d436f8c8bc70d372dd7) preserves pair labels; [cubic clock intersection labels](https://github.com/eliottcassidy2000/math/commit/5a0a1aa8b7360cf7780ec4f23f3db7a9063702a5) keeps the native field of a geometric candidate; [norm-one orbit cross-ratio](https://github.com/eliottcassidy2000/math/commit/b2e5a355158bce009f58a19036292bec0aa15bbd) distinguishes geometric square choices from those that descend.

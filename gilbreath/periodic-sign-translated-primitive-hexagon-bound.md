# A translated primitive hexagon controls mixed periodic prime packets

Under the same [mixed q-periodic sign and nonzero flat-residue hypotheses](https://github.com/eliottcassidy2000/math/blob/b45e19d4d3587cbaeac501eff0cac04d48dcbd5e/research/gilbreath-periodic-phase-projective-turn-bound.md), write n=q−1−floor(t/q) for the width of the zero-block index interval, where t is the first zero index of the extended recurrence. For the subfamily with bounded translating step D, we prove q ≤ (3/2 + 9/π²) n² + O_D(n log(2+n)). In this range the prime-packet loss coefficient improves from 1/√3 to at least about 0.644. We also bound the translating step D≤3n without assuming the existence of straight runs. This is a deterministic bound for the specified sign templates, not a general Gilbreath bound.

## Two ordinary phases bound the translating integer

At a legal triple write x=A_j/C=j−j_* (mod q), where j_* is the exceptional phase with zero drift. Then, for a,b successive index increments and s=−σ_j/(2C),
```
x(b−a)=2(s−b).
```
Let D be the common absolute least representative of the two possible s. At phase x=2 the equation gives s=2b−a, and at phase x=−4 it gives s=2a−b. Both right sides have absolute value at most 3n as integers. At least one of these two triples is legal if q≥11: neither contains the exceptional phase, and the two proposed starts differ by six mod q, so cannot both be in the last two phase positions of the linear chart. Hence D≤3n. This is useful even when D>n and there are no straight stretches. We may also assume q>4n, since the other case is already within the error term.

## Count primitive directions in the correct shape

Normalize each turn by simultaneous negation so its target step is s=D. All pairs (a,b) lie in the centered hexagon
```
H_n = {(a,b): |a|, |b|, |a+b|≤n},
```
of area 3n². The phase depends only on the projective direction of (D−a,D−b). In particular we can divide their integer gcd, which is <q because D≤3n and q>4n. Division may move the point outside the translated hexagon for D large. We therefore count primitive directions **represented** in (D,D)+H_n, rather than assume their primitive representatives lie there.

If a primitive direction has a lattice representative in that translated hexagon but no primitive representative there, it could invalidate counting only primitive points in the translate. A way around this is to split into directions with a representative of multiplier one and those with multiplier ≥2. The latter primitive representative lies in the union of the scaled translates ((D,D)+H_n)/m for m≥2. Since D≤3n, this union is contained in the convex hull of 0 and the first half-scaled translate. Alternatively one can avoid this possible overcount at large D using a finite threshold as follows: count *all* points in the translated hexagon as potential turns, to obtain 3n²+O(n), but subtract from this count a positive density of repeated directions by comparing the hexagon to its half-scaled translate. This subtraction requires overlap and is not uniform when D is near the end of its allowed range.

Thus the centered estimate below is unconditional, whereas a 0.644 coefficient for **all** translating steps is not established by the primitive count above.

## Proven centered improvement and the remaining obstruction

For D=1 or 2, primitive representatives do stay in the centered hexagon H_(n+4). The centered set is invariant under negation, so opposite representatives are one direction. Möbius inversion gives (9/π²)n²+O(n log(2+n)) such directions: for a centered hexagon of area 3N² the primitive point count is (18/π²)N²+O(N log(2+N)), and we divide by two. Noether's opposite-entry and reflection count bounds straight triples by (3n²+5n)/(2D). Hence **for D=1 or 2** the displayed 0.644 loss holds (and is stronger still at D=2). More generally for bounded D the direction count has the same leading coefficient, and for D=o(n) it is (9/π²+o(1))n². This is a localized improvement, not a replacement for the unrestricted 1/√3 coefficient in Noether's proof.

The precise extra task for a universal improvement is to bound the number of rays meeting a translated lattice hexagon without incorrectly counting just the visible points lying inside it. The [bounded-integer-lift atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/bounded-integer-lift-of-residue-paths.md) is the starting dictionary: an affine lift keeps the height, while projectivizing to identify phase may leave the original feasible region.

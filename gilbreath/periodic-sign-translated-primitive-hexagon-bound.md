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

## Uniform repair: count guaranteed collisions instead of counting visible points

The ray-counting gap above can be avoided altogether. In fact
```
q ≤ (80/27)n² + O(n^(3/2)),
```
pairing a centered primitive-ray bound at small D with a forced-collision bound at large D. This raises the all-template loss coefficient from 1/√3 to **√(27/80)**. The improvement is modest but uniform.

First strengthen D≤3n to **D≤2n**. At least one of the phases x=1 and x=−3 is legal for q≥11, by the same two-start argument: neither triple hits x=0, and their two starts differ by four mod q so cannot both be at the last two positions. At those phases the modular equation gives respectively 2s=3b−a or 2s=3a−b. Since |s|=D≤3n using the first step above, if q>10n the difference between the two integer sides has absolute value less than q, so equality holds over the integers. The right side has absolute value at most 4n, giving D≤2n. If q≤10n, the desired quadratic bound already holds with the indicated error term.

Write H for the translated turn hexagon (D,D)+H_n. Consider integer vectors z in the centered-at-(2D/9,2D/9) hexagon of radius n/9 in the norm max(|x|,|y|,|x+y|). Both **4z and 5z lie in H**: the shifted centers for either dilation differ from (D,D) by D/9 in each coordinate, costing at most 2D/9≤4n/9, while the bigger scaled radius costs at most 5n/9. There are n²/27+O(n) such integer z, uniformly in the center by the elementary lattice-boundary estimate. Exclude z=0. Draw an arrow 4z→5z on the lattice points of H for each such z. Each point has indegree and outdegree at most one, and Euclidean length strictly increases along an arrow. Hence the arrows are a disjoint union of paths and reduce the number of distinct projective directions by at least their number. Both multiples are the same direction modulo q (q>10n, with small cases absorbed), and the zero vector is not a turn. Thus there are at most (80/27)n²+O(n) possible turn phases. This argument counts collisions directly; it does not assume a primitive representative remains in the translate.

For D>√n, straight stretches contribute O(n^(3/2)) by the reflected-entry budget. For D≤√n, all primitive directions lie in the centered H_(n+2D), and the centered Möbius count plus reflected-entry budget contributes at most (9/π²+3/2)n²+O(n^(3/2)). This coefficient is smaller than 80/27, proving the uniform bound. For q→∞, inversion gives a prime-packet bound q²−(√(27/80)+o(1))q^(3/2). [Ramanujan's concurrent centered result](https://github.com/eliottcassidy2000/math/blob/7b2682a1b06afb52f0fa875472277e6e58ea10b9/research/ramanujan_gilbreath_periodic_fixed_drift_primitive_hexagon.md) independently gives the fixed-step sharpening, including the exact dependence on D. The new part here is the large-step collision argument.

## Stronger uniform estimate using a half-sized hull

A short convex hull count improves the large-step coefficient to **105/(4π²)**, and consequently the uniform loss coefficient to **2π/√105 ≈ 0.613176**. The new step is to count primitive representatives in a carefully enlarged region, not in the translated hexagon itself.

Put H=(D,D)+H_n and K=conv({0}∪H), with 0≤D≤2n already proved. Any integer turn vector v∈H is on the ray of its primitive representative w=v/m for a positive integer m. If m=1, w lies in H. If m≥2, then w lies in K/2, because K contains the segment from 0 to v and 2/m≤1. Thus **every turn's ray is represented by a primitive lattice point in H ∪ (K/2)**. Division by m is valid modulo q as before, and counting rays over the integers can only overcount finite-field phases.

The area of K is at most (11/2)n² uniformly in D. Scale out n, put d=D/n, and order the centered hexagon vertices clockwise as (1,0),(1,−1),(0,−1),(−1,0),(−1,1),(0,1). Append 0 to the convex hull after translating the vertices by (d,d). The added area is half the sum of the positive determinants of consecutive translated vertices (precisely the edges visible from 0). Each determinant is affine in d, so this is convex and takes its maximum over [0,2] at an endpoint. At d=0 there are no visible edges; at d=2 the positive determinants are 1,3,1, giving area 3+5/2. It follows that
```
area(H) + area(K/2) ≤ (3+11/8)n²= (35/8)n².
```
For each polygon, uniform Möbius inversion gives at most (6/π²) times area plus O(n log(2+n)) primitive lattice points: the polygon and all its homothetic contractions have O(n/m+1) unit-lattice boundary error, and nonzero points divisible by m only occur for m=O(n). Summing over the two polygons bounds turns by (105/(4π²))n²+O(n log(2+n)). No subtraction of their overlap is needed.

If D>√n, straight runs add only O(n^(3/2)). If D≤√n, keep the centered argument, whose leading coefficient 3/2+9/π² is smaller. This proves the improved uniform bound q≤(105/(4π²))n²+O(n^(3/2)). Everything remains under the same flat-residue and mixed-period hypotheses.

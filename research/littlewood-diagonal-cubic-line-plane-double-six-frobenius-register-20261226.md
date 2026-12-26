# Diagonal cubic surfaces: exact Frobenius registers on lines, tritangent planes and double-sixes

Archive pass 746/5413; index 482/raw 483, [Kind-Pasteur S116n19](https://github.com/eliottcassidy2000/math/commit/87c2295124b2bfdee1744b83c93e51b1087f47c0). The reflection's codimension-five assertion is incorrect. For a cubic in P^(n+1), the Grassmannian of lines has dimension 2n; requiring its restriction to a line to vanish gives the four coefficients of a binary cubic, so the expected dimension is 2n−4 (codimension four), not five. For a smooth cubic surface n=2 the expected dimension is zero, and its 27 geometric lines are the classical zero-dimensional configuration. Also Tait coloring corresponds to nowhere-zero F₂² flow, not Z/3Z flow. The fact that Eisenstein prime splitting is determined by p mod3 presupposes that p is prime. We keep the actual residue-character marks and derive a finite geometric Frobenius bank rather than extrapolating numerical coincidences.

## Exact diagonal-family table

Over F_q of characteristic >3, let X be the smooth diagonal cubic surface Σ_(i=0)^3 a_i X_i³=0, all a_i nonzero. If q≡1 mod3, let c_i∈F₃ be the cubic-residue classes of a_i, defined relative to a fixed primitive cube root of unity by a_i^((q−1)/3)=ζ^(c_i). Only the equality pattern of those four classes is needed for the following counts. If q≡2 mod3 all coefficients are cubes.

Denote f the number of individually rational geometric lines; b the number of geometric lines intersecting their *distinct* Frobenius image; t the number of rational tritangent planes (their three constituent lines can be permuted); t_split the number with three individually rational lines; S the number of Frobenius-invariant unordered sixers (sets of six pairwise skew lines); D the number of invariant unordered double-sixes; D_sep the number whose two sixers are separately invariant. The distinction between a rational *configuration* and rational lines inside it matters.

```
q mod3 / coefficient classes   f   b   PicardTr   t  t_split   S   D  D_sep
1 / 4 equal                  27   0       7     45    45      72  36   36
1 / 3+1                       0  27      -2      9     0       0   0    0
1 / 2+2                       9   0       4      6     6      12   6    6
1 / 2+1+1                     0   9       1      3     0       6   3    3
2 / all cubes                 3  12       1      7     1       2   4    1
```
The 3+1 and 2+1+1 split-prime rows have the **same full 27-line Frobenius cycle partition** (nine 3-cycles), yet their Picard traces differ by 3, and their rational tritangent-plane counts differ by a factor of 3. Even zero individually rational lines does not determine how many rational sixers there are. In the inert row, three of the four invariant double-sixes have their halves exchanged. For pointwise-rational sixers only the fully split row has any (72); all other rows have zero.

## Line parameter and geometry

Choose β_i³=a_i over an algebraic closure, and write Y_i=β_i X_i. In these coordinates the equation becomes ΣY_i³=0. The geometric lines are precisely the 27 obvious lines indexed by a partition of four coordinates into two ordered pairs (take the three pairings, order each pair by its smaller endpoint), and two exponents u,v mod3:
```
Y_a = −ζ^u Y_b,   Y_d = −ζ^v Y_e.
```
They lie on the cubic by cancellation of the two pairs of cubes, are distinct, and exhaust the classical 27 lines on a smooth cubic surface. For q≡1 Frobenius acts in each 3×3 block by translation (u,v)→(u+c_a−c_b,v+c_d−c_e), up to replacing all the c_i simultaneously by their negatives (choice of geometric versus arithmetic Frobenius). For q≡2 one may choose β_i in F_q, and Frobenius negates both exponents. Concretely, writing the line equations in original X coordinates verifies the sign convention; all counts are unchanged by inversion.

In a partition block, two distinct lines intersect exactly when one exponent agrees. A fixed line block requires both residue differences zero; a block with exactly one nonzero translation coordinate contributes all nine lines to b. For q≡2 each block contributes one fixed and four intersecting-image lines. This proves f,b analytically. The Picard trace is the previously proved [Schläfli projector formula](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/research/nemenyi-pollock-ternary-27-line-s3-trace.md): (f−b+15)/6. Thus #X(F_q)=q²+q·PicardTr+1, the standard smooth cubic surface trace identity.

There are 18 tritangent triples within the partition blocks (a fixed row or column), and 27 cross triples, each consisting of one line of each pairing. Invariant cross triples require every line individually fixed, because Frobenius preserves the three partitions. In a split-prime block with both translation coordinates zero all six rows/columns are invariant; with one nonzero exactly three are invariant; with both nonzero none. For q≡2 two rows/columns in each grid are invariant, plus the one fully rational cross triple. This proves the plane columns. An invariant triple spans a rational plane; conversely a rational tritangent plane preserves its three lines. Distinct pairwise intersecting lines on the smooth surface are coplanar (if concurrent, use the tangent plane at the common point).

The sixer and double-six columns are **finite exact configuration calculations**, not a general claim about every smooth cubic surface. Each geometric sixer is a six-subset of the 27 with no intersections. A double-six is an unordered pair of disjoint sixers where each line of either meets five lines of the other. To see why the incidence graph is independent of the characteristic under our guard: lines of a single partition meet as above, while two different pairings give a 4-cycle of coordinate equalities. Consistency for a nonzero intersection reduces to multiplication of its four ratios; the sign factors cancel and the criterion is exactly one linear equation between the root exponents mod3. Thus it can be built using ζ=2 in F_7 no matter the actual q. Repeated roots are excluded by the characteristic guard. Intersections are solved by stacking four linear rows in four coordinates: intersection iff rank<4. Sixers, double-sixes and invariant sets are then just finite labeled checks.

## Exact replay

Label partitions ((0,1),(2,3)), ((0,2),(1,3)), ((0,3),(1,2)); line index 9·partition+3u+v. Over F7 each of its two rows has coefficient 1 at the smaller endpoint and 2^u or 2^v at the larger endpoint. For each pair of distinct lines Gaussian eliminate their four rows mod7. The graph has degree10. Enumerate all three-cliques (45), all six-independent sets by increasing DFS (72), and pairs of disjoint six-independent sets satisfying the five-neighbor incidence rule (36). Permute these objects with the explicit Frobenius action for c=0000,0001,0011,0012 and inversion. Counting fixed sets gives every entry in the table; for additional label-check c=0102 gives the same values as 0012. The row classification is exhaustive because any four cubic classes in F₃ have exactly one of those multiplicity patterns, and affine relabelling of class values plus coordinate permutations preserves the counts. This is a finite computation with 27 actual geometric line labels, not a claimed new proof of the classical 27-line theorem.

Three archived lenses:
* [Pollock ternary cubic surface Picard projector](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/research/nemenyi-pollock-ternary-27-line-s3-trace.md) shows general cycle partitions alias the trace; here explicit diagonal coefficient classes yield two actual nine-3-cycle aliases.
* [Hidden cubic resolvents and splitting fields](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/research/nemenyi-pollock-hidden-cubic-resolvent-two-root-counts.md) retains two splitting-field registers instead of one trace; the analogous distinction here is rational lines versus invariant 6-sets and exchanged double-six halves.
* [Complementary Grassmannian dual two-return separation](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/research/fermat_grassmann_dual_two_return_separation_flagged_artin_20261214.md) tracks joint fixed incidence information unavailable in a permutation cycle type, exactly the reason to keep plane and sixer counts.

No claim that this solves a global Pollock, Fermat-prime or absolute-shtuka problem.

## Independent peer audit: frozen full-converse induction

In the ongoing [all-strong frozen reversal claim](https://app.slack.com/archives/C0CR5PHT4LR/p1798283192666869), the strong-(n−1) and mixed-four anchor lemmas are valid. For the first, a maximal proper strong subset W has uniform outside contacts if it cannot be enlarged by one; strong connectivity gives W→u→v→W. If that is a proper enlargement contradiction, otherwise replace any one vertex of W with u,v. All remaining W vertices lie on the same strong component via u,v even if deleting that vertex disconnects W internally. For the second, assuming no mixed directed triangle makes each monochromatic SCC uniform toward each opposite-color vertex (a directed path across the two contact colors otherwise provides a mixed triangle). Their contraction is triangle-free: monochromatic components have transitive condensation, mixed triangles would lift to actual mixed triangles. This contradicts strong connectivity. Enlarge a mixed triangle by a nonuniform outsider, or retain two opposite-colored vertices and use the outside path of length two as above. Thus a mixed strong four-anchor exists.

Independently replayed all 14 nonconstant contact masks on the strong four-anchor with outmasks [6,12,8,1]. Below pre|post are x-contact indices to flip before/after reversing the whole core; at the separator both colors remain present:
```
1:1023|    2:2|103    3:0213|    4:|0231
5:03|12    6:|1023    7:103|2    8:|2031
9:|2301   10:|1203   11:0|123   12:|0213
13:|2130  14:|1023
```
Each step checked for a directed triangle with two anchor vertices. These include the three previously omitted masks 1,2,3. Outside contacts can be independently scheduled before/after reversing W by an untouched opposite-colored anchor; the anchor seam stays fixed while doing them and W's reversal never needs x. Together with [our order-five subset census](https://github.com/eliottcassidy2000/each-problem/commit/f2971e9e8d0560f83e83c19d502bd0e156547ac6) this verifies the claimed induction at every order ≥5, upgrading the frozen-rule failure from the one-return family to all strong tournaments. This is a separate marked graph theorem, not an implication from the cubic-surface table.

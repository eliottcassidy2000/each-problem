# Two hits per pencil are sufficient at q=2, and the sharp obstruction starts at q=3

**Theorem.** In the archive's no-same-U spanning partial-flag model, with all forced D edges retained, the following local and global conditions are necessary and sufficient for diameter two:
1. Each same-W pencil graph gives every point at least two retained neighbors on every pencil line not containing that point.
2. For every W and each pair of disjoint planes U,V in W, their two retained-neighbor tables on the (q+1)^2 possible intermediate planes have a common entry.

At q=2 condition 1 implies condition 2. At every prime power q≥3 it does not, even if every other hyperplane and every other pencil is complete. Thus the extra skew-pair verification in the original binary template is redundant by a local-to-global theorem, but cannot be dropped at the next field size.

Source [November 24 FLAGS.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_switching_flags_20261124/FLAGS.md) and the [binary replay](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_switching_flags_20261124/flag-check.py). Original underlying flag family is [Cames van Batenburg–Korsky §3](https://arxiv.org/html/2608.03965v1#S3). All results concern a diameter-two subgraph of a larger flag construction, not Moore-57 existence.

## Necessity

The source proves every D edge (different plane and different hyperplane) is indispensable. It also proves two hits (valid over any q): fix A⊂U⊂W and a 3-space H⊂W through A, not containing U. Pick W' distinct from W with W∩W'=H. For each pencil point V in H, (U,W),(V,W') need a midpoint X in H through A distinct from V, with hyperplane W. Therefore U must retain at least two of the q+1 points on the pencil line. Otherwise pick the unique retained point as V (or any V if none).

For disjoint U,V in the same W, every midpoint has hyperplane W=U+V and plane X=A+B for unique lines A⊂U,B⊂V. Both edges are retained same-W edges. This is precisely condition 2.

## Sufficiency: all cases

Write H=W∩Z when W≠Z.

- If U,V are disjoint, the archive midpoint uses lines A⊂U∩Z and B⊂V∩W: X=A+B, Y=U+V. If Y differs from both W,Z both edges are D. If Y=W≠Z, U∩Z is a line A and V⊂W. In the A-pencil of W, the line A+V does not contain U; two hits supply B with U--X retained. X≠V and the other leg is D. Y=Z is symmetric. If W=Z use condition 2.
- If U=V and W≠Z, take X≠U sharing a line with U inside H, with U+X=H. Choose Y a third hyperplane containing H. Both edges are D since q+1≥3 hyperplanes contain H.
- If U≠V meet in A and W=Z, take X through A in U+V distinct from U,V (q+1≥3 possibilities), and choose Y≠W containing U+V. Both are D.
- If U≠V meet in A and W≠Z, and both planes lie in H, choose X through A in H different from U,V and Y a third hyperplane containing H. Both legs are D.
- If neither U nor V lies in H, choose X through A in H. The span U+V+X has dimension ≤4, lies in a hyperplane Y, and Y cannot equal W or Z (it contains the other plane not in that hyperplane). Both edges are D.
- If exactly one, say V, lies in H, use two hits from U on the pencil line H in W, select X≠V through A in H, and set Y=W. The first edge is retained, the second D. Symmetric if U⊂H.

Every pair has distance at most two.

## Sharp threshold and local counterexample

For disjoint U,V⊂W, label the q+1 lines in each by i,j. The table X_ij=A_i+B_j is a bijective address. The U-good table has at least two hits per row, by the pencil line A_i+V; the V-good table at least two per column. Their overlap size is at least 4(q+1)−(q+1)^2. At q=2 this is THREE: not only does every skew pair have a common midpoint, it has at least three. In particular every independent choice of legal binary pencil graphs yields diameter two. (Maximum-degree control still couples pencils through the plane degrees.)

For q≥3, take a specific disjoint U,V and put m=q+1. Keep all same-W edges except at U and V in their separate pencils. In row i keep only j=i,i+1 mod m on the corresponding test line; in column j keep only i=j+1,j+2 mod m. Both sets have two hits and are disjoint. Every other line in a modified pencil loses at most one neighbor, and every other pencil point loses at most one incident edge; hence the two-hit criterion holds everywhere, because q≥3. Yet the chosen disjoint pair has no midpoint, so diameter two fails. All D edges are unchanged. This is an actual flag construction counterexample, not merely two artificial binary tables.

## A general integral local lower bound

In any pencil PG(2,q), fix U. Its q² nonincident lines require ≥2 hits each, while every retained neighbor lies on exactly q such lines. Thus its degree is ≥2q. If equality holds each nonincident line has exactly two hits. Let r_i≤q be the neighbor counts on the q+1 lines through U, sum 2q. Counting retained neighbor pairs on nonincident lines gives

    C(2q,2)−Σ C(r_i,2)=q².

The sum on the left subtraction must be q(q−1), its maximum under r_i≤q and sum 2q. By strict convexity this requires exactly two full rays. Thus a degree-2q vertex selects two full lines through itself. If every vertex had degree 2q, symmetry would force a global line selection with every point on two selected lines: a line selected by one point must be selected by all its points. The number of selected lines would be 2(q²+q+1)/(q+1), nonintegral for q≥2. Therefore each pencil needs at least q(q²+q+1)+1 edges (archive's stronger 16 at q2 remains sharp).

The table argument is a named-incidence analogue of [S6126 full-support Moore trade](https://github.com/eliottcassidy2000/each-problem/commit/b62d8af77660c6c6617fd5c584a5fd3b11fe198c) and [S6127 conic rank and integral mass](https://github.com/eliottcassidy2000/each-problem/commit/3595ad61ca77c58f06f08daa31a8a06b4a0a0844): a local mass budget only closes the global issue when the intersection bound is positive. It also parallels [Klein's affine pair-blind orbit bank](https://github.com/eliottcassidy2000/each-problem/commit/a0bc9f08564fde3763a7d40d4d0f14b0066c6698): at q3 the two separately valid shore reports admit a disjoint joint table. The old three archive lenses are the Fano pencils, the exact root-transport two-coordinate chart, and the thin q=1 30-flag sorting network.

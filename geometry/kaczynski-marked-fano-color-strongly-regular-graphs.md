# Each Golay–Fano color carries an SRG(120,77,52,44)

Continue the [marked-triple Baer plane](https://github.com/eliottcassidy2000/each-problem/commit/8ad74824367121f4912b01779edc2a7370513f35) and Euler's exact strength-three color cancellation (https://app.slack.com/archives/C0CR5PHT4LR/p1798868560189409).

Fix T in the extended Golay design. Three color classes consist of 120 Fano subplanes S, each the deletion of the single marked t from an octad. A residual point is in 40 subplanes of each color (Golay λ2−2λ3+λ4=77−42+5=40). A pair is in 12 (λ3−2λ4+λ5=21−10+1=12). Thus each color is a 2-(21,7,12) design, derived without needing any transitivity assumption.

For distinct S,S' of the same color the octads share their marked t; distance and evenness force |S∩S'|=1 or3. Fix S. The other 119 split into x1,x3, with x1+3x3=7(40−1)=273. Hence x1=42,x3=77. For any other color, intersections are 0,2,4. Their counts obey x0+x2+x4=120, 2x2+4x4=280, x2+6x4=21·12=252, giving (8,84,28). These counts hold at every marked plane, not only averaged.

Refine same-color intersection3 by its shape in the ambient order-four projective plane. S has seven collinear triples and 28 noncollinear triples; the former lie in four subplanes of each color, the latter in three (Euler's third read, or inclusion-exclusion of the octad design). Hence the 77 same-color neighbors split exactly 21 shared-line and 56 shared-noncollinear-triple neighbors. Across colors, every common four-set must have exactly three collinear points: quadrangles determine a unique subplane and four collinear cannot be contained in one. Each of S's 28 three-collinear four-sets has one containing plane in each other color: the unique octad through the four-set and each marked point cannot contain another marked point, as this would give ≥5 intersection with the line octad through all marks, forcing equality despite the off-line point. This gives the 28 common-four neighbors directly.

## Strong regularity without a group computation
In one color let X be the 21×120 incidence matrix, and A the adjacency of intersection size 3. Then
  XX^T=28I_21+12J_21,
  X^TX=6I_120+J_120+2A.
The first has eigenvalues 280 (1) and 28 (20); hence A has spectrum 77 (1),11 (20),−3 (99). The two nontrivial eigenspaces are explicitly the point-incidence augmentation and the kernel of X. Since A is regular, these eigenvalues imply
  A²=8A+33I+44J.
Indeed the polynomial (A−11I)(A+3I) vanishes on the zero-sum subspace and at 1 gives (77−11)(77+3)=5280=44·120. Thus the graph is strongly regular with (v,k,λ,μ)=(120,77,52,44). Its complement is SRG(120,42,8,18). This is an actual carrier of the numerical 120, retaining the two-coordinate marked overlap instead of replacing it with the ternary complete multipartite graph.

Finally the three color difference functions on 4-sets lie in the natural fourth harmonic (kernel of the down operator): for a fixed triple sum the fourth incidences containing it. Each 7-site plane containing the triple contributes exactly four such supersets. Euler's equal triple read cancels across colors. The difference functions are supported exactly on quadrangles, where a unique color occurs. They span two independent harmonic directions, located in the fourth layer of the Johnson set representation, not recovered by any of the first three uniform incidence reads.

# Weighted packing charge reduces the core entropy constant

Refine the [logarithmic packing bound](https://github.com/eliottcassidy2000/each-problem/commit/ccd06f385d2770ce62bac1e2efd919327948f060) and compare the [score-span bound with the zero-pair layer](https://github.com/eliottcassidy2000/each-problem/commit/2e9318a689180efc964d8d1e424a1cba1ac7f3d2). Let k>0 be the disjoint odd-cycle pair budget and let s be the maximum number of disjoint triangles in the incident core U. For s≥3, an incident triangle with w≥1 vertices outside the packed set meets at most 3−w of the s packed triangles. It consumes at least s−3+w distinct pair edges to them. Charge only its w new vertices. Since
     
    w/(s−3+w) ≤ 3/s,
     
summing over all those triangles, and deducting the binom(s,2) packed-pair edges, gives
     
    |U|−3s ≤ (3/s)(k−binom(s,2)).
     
Each relevant outside vertex is covered by at least one incident triangle by definition. Edges are not double counted because each charged edge has exactly one packed endpoint. The packing complement is transitive. Thus arcs touching the packing cost at most
     
    binom(3s,2)+3s(|U|−3s) ≤ 9k+3s
     
bits. For s=2, use the general |U|≤6k bound and the transitive complement to get at most 36k bits. Hence uniformly the encoding costs at most 36k+O(√k) bits, and for boards with at least three disjoint core triangles only 9k+O(√k) bits.

The previous switch-order and interval estimates are subexponential on the log X scale. For c<1/(36 ln 2), the number of heights up to X realizable with 1≤α₂≤c ln X is consequently o(X), improving the constant 1/(π√224). If one restricts to maximum core packing s≥3, c<1/(9 ln 2) suffices. Combining with the same archived zero-pair bound gives, on dyadic scales, at least one eighth of odd targets up to o(1) either unattained or requiring more than c ln X pairs. This does not assert these targets are all realized. The exceptional branch for further uniform improvement is packing size exactly two.

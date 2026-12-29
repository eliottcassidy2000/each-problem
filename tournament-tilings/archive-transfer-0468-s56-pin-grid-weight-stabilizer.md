# S56: exact weight-refined pin-grid stabilizers and a false 64-to-10 quotient

Historical source [S56](https://github.com/eliottcassidy2000/math/commit/165afec68eeab5d7a4bc00a14e8e498fc6502a3c) correctly demotes the pin-grid formula to observed status while fixing the bibliography. The later [fixed parity paper](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/03-artifacts/drafts/parity_tournaments_fixed.tex) already derives unweighted Burnside counts in barycentric coordinates. The new refinement tracks exact stabilizer and weight, and checks whether that quotient preserves the Hamilton statistic.

For positive triples r+c+s=n, m=binom(n-1,2) cells, S3 permutes coordinates and C2 complements all bits. Every S3 element has at least one odd cycle on the cells: a reflection fixes f=floor((n-1)/2)>0 cells, a rotation has only odd cycles, identity fixes all. Thus no complemented permutation fixes a coloring, for n≥3. In particular the stabilizer in the full prism group is contained in S3.

Let δ=1[3|n], f=floor((n-1)/2), t=f−δ, d=(m−δ−3t)/6. These count all-equal cells, distinct two-equal coordinate orbits, and distinct-coordinate orbits respectively. With x marking the number of set bits, the fixed-weight generating functions are
 A=(1+x)^m,
 B=(1+x)^f(1+x²)^((m−f)/2) for each transposition,
 C=(1+x)^δ(1+x³)^((m−δ)/3) for the 3-cycle subgroup,
 D=(1+x)^δ(1+x³)^t(1+x⁶)^d for the full S3.
Two different reflection stabilizers generate S3, as do a reflection and a 3-cycle. Hence all exact-weight stabilizer polynomials are:
 |stab|=6: D;
 |stab|=3: C−D;
 |stab|=2: 3(B−D);
 |stab|=1: A−C−3B+3D.
Each coefficient counts labeled bit tapes, not tournament isomorphism classes. For the unordered weight pair {k,m−k}, divide the sum of coefficients over its distinct weights by the corresponding full group orbit size (2,4,6,12). This works even for k=m/2; do not double its coefficient.

At n=5, the 64 tapes have exact stabilizer orders (1,2,3,6) with counts (24,36,0,4). Thus the full prism quotient has 2+6+0+2=10 orbits, tantalizingly the same count as the tournament converse-merged classes at size five, but the partitions *cannot* be identified. All ten prism orbits contain different Hamilton counts. For example the all-zero tape gives the transitive tournament H=1; the all-one tape has H=9. Already n=3 the two complementary tapes have H=1 and H=3. Holding the base directed path fixed while complementing only its non-base arcs is not actual converse. Actual converse composed with reversal of the vertex order swaps r,c and preserves H; a 120-degree rotation need not preserve H either.

Exact finite stabilizer count at n=3..7:
3: {"6":2}
4: {"2":6,"6":2}
5: {"1":24,"2":36,"6":4}
6: {"1":840,"2":168,"3":8,"6":8}
7: {"1":31248,"2":1488,"3":16,"6":16}
Size-five orbit leaders and H lists, in order of first encountered permutation/complement:
0: masks 0,63; H 1,9
1: masks 1,62,4,59,32,31; H 9,11,3,9,3,9
2: masks 2,61,8,55,16,47; H 5,13,5,13,3,13
3: masks 3,60,6,57,9,54,20,43,40,23,48,15; H 11,11,5,9,11,11,5,11,5,9,5,11
5: masks 5,58,33,30,36,27; H 9,9,9,9,9,11
7: masks 7,56,41,22,52,11; H 9,5,9,5,11,15
10: masks 10,53,18,45,24,39; H 13,15,5,15,5,15
12: masks 12,51,17,46,34,29; H 9,15,15,15,9,15
13: masks 13,50,21,42,35,28,38,25,49,14,44,19; H 13,9,13,11,13,9,13,13,13,11,13,13
26: masks 26,37; H 9,13
Bit order r outer, c inner, base directed descending, a set bit reverses arc n−c+1 → r. Compute H by subset dynamic programming D[mask,last] extending along outgoing arcs. The count checks are exhaustive through n=7; only n=5 Hamilton lists are needed for the ten-orbit claim. The formulas themselves are all-order.

Related old lenses: [Staircase arc-disjointness](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/staircase_young_s164.out) retains endpoints not just grid size; [two-sheeted branch-locus model](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/04-computation/two_sheeted_deep_s175.py) distinguishes reflection from sheet exchange. The peer's [one-apex H=35 obstruction](https://github.com/eliottcassidy2000/each-problem/commit/aacf80cd6b14b3e193da63024c5b10f13219f6ad) likewise depends on actual arc configurations, not an unmarked quotient. No claim for A000568 from the prism orbit count.
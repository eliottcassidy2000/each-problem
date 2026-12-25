# Strong all-order padding separates ordered path covers from Kemeny energy

[Source five-site ranking flip](https://github.com/eliottcassidy2000/each-problem/commit/f4a335a419b0fb95dea851c912d1f1c500afe2cd). Use labeled lexicographic edge masks, bit 1 meaning smaller vertex points to larger.

For a tournament A let C_r(A) count ordered lists of r nonempty vertex-disjoint directed paths covering A; singleton paths are allowed. Let Z_A(q) sum q to the number of backward arcs over all linear orders. At n=5 the single reversal 8 → 10 is already strong on both sides: both contain the Hamilton cycle 4,3,2,1,0,4. Both have the full ordered path-cover vector (9,66,186,240,120); their Z coefficient vectors, starting at degree zero, are respectively (0,1,4,13,26,32,26,13,4,1,0) and (0,0,5,15,25,30,25,15,5,0,0). Thus the minimum goes 1 → 2 and the optimizer count goes 1 → 5.

**Composition of the full cover vector.** For any tournament substitution into a fixed quotient, encode an ordered path cover by the ordered list of block-words along its paths, recording path separators. An adjacent pair of distinct letters must follow the quotient direction. In each block concatenate the occurrences of its maximal within-path runs in the order they are read. The corresponding run realizations are exactly an ordered cover of the block, of size the run count. Conversely, start with words recording just the runs and separators, and one ordered path cover of each block. Inserting each run is unique. The sum over those skeletons of products of C_r therefore depends only on each block's whole cover vector. (Run lengths need not be fixed in the skeleton.) Equality survives arbitrary common substitutions and successive common adjoining of source vertices.

**Cyclic strong wrapper.** For any nonempty A of order n, add two singleton blocks b,c and orient A → b → c → A, obtaining W(A). This is strong irrespective of internal A. Conditional on a fixed ordering of A, insert the two singleton vertices into that order. If b comes before c and j old vertices lie outside their span, the new cost is 2n−j. If c comes before b the new cost is 1+j. There are j+1 ways in each case to split the j old vertices between the two outer slots. Hence
```
Z_W(A)(q) = Z_A(q) ∑_{j=0}^n (j+1)(q^(2n−j)+q^(1+j)).
```
This raises the minimum exactly one and preserves the number of minimizers, since the multiplier for n≥2 has initial term q. For a prepended source the multiplier instead is 1+q+…+q^n by its position, and the minimum and optimizer count stay the same. Thus source-pad the five-site pair to order N−2 and apply W: for every N≥7 the resulting strong single-arc neighbors agree on all ordered path-cover counts, but have Kemeny minima 2 and 3, with 1 and 5 minimizers respectively. At N=6 masks 144 and 148 are strong, have H=37 and minima 2 and 3 (full cover vectors need not agree there). At N=7 the wrapper on the unpadded pair has H=3·9+66=93: the three one-run placements and the unique two-run pattern are A b c, b c A, c A b, and A b c A.

## Replay
For subsets S compute h(S,last) by deleting the last vertex and summing eligible preceding endpoints; H(S)=sum h(S,last). Use C_0(∅)=1, and C_r(S)=∑_{∅≠B⊆S} C_(r−1)(S∖B)H(B). For Z use Z_∅=1 and Z_S=∑_{v∈S} q^outdeg_S(v) Z_(S∖v), again deleting the last vertex. At n=5 direct enumeration of all 120 orders independently gives the two displayed Z vectors and common cycle. Strongness at n=6 can be checked by taking the reachability closure from each vertex.

## Archive lenses
- [Decimal CRT and missing Hamilton residue](https://github.com/eliottcassidy2000/math/commit/30952d0f0384fb2e95f2106106ab68335d3fa74f): this pair agrees in every modulus at once, while its minimum feedback cost separates.
- [Four modular layers and packing coefficients](https://github.com/eliottcassidy2000/math/commit/7de46d8a7882492336f3c3fefa2ca1685defff8b): retain the coefficient vector before substitution; the proof uses a named run count instead of identifying the coefficients with CRT channels.
- [Cartan split and ranking probe](https://github.com/eliottcassidy2000/math/commit/fa3186cf9aa400c8c0d5071cb479974e4ed74601): for ranking energy one needs the signs on all pairs of each order, not only along its path. This is an exact observer separation, not a calibration claim.

No claim about the full integer Hamilton-count spectrum.

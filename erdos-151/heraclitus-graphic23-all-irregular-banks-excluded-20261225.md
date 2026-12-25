# Erdős 151 graphic budget23: every connected obstruction is 6-regular

Dec 25. Extends [minimum-degree-five and leaf menu reduction](https://github.com/eliottcassidy2000/each-problem/commit/e9ea82e0c069094a64af991ea373e0bfd9f42db5). Last irregular case is a degree-five vertex incident as a leaf to all five menus. The following exact symmetry-reduced conflict-mask check closes this remaining case, even with arbitrary nonmatching shapes. Hence **every potential connected 11-vertex, 33-edge, eleven 3-edge-forest obstruction is 6-regular**. Combined with the existing connected reduction this disposes of all irregular bank cases. Still not complete budget23: regular mixed banks with only 222 and 32 menus in residual regimes remain open.

## Nested certificate for five leaf menus

Delete v and take all 252 balanced five-shores of the remaining ten labels. For a leaf menu the old part consists of two distinct old edges and a single marked neighbor of v. Denote its two failure masks by M_i^0,M_i^1. Conflict for a family is U(F)=|(∪M_i^0)∩(∪M_i^1)|. Every conflicting cut has at least one opposite witness pair; hence, among subfamilies of size k of an r-menu family, it appears in at least binom(r−2,k−2) subfamilies.

With 5 menus at v, the six nonincident menus charge at most6·24=144. To obstruct all 252 cuts one needs U_5≥108. Then the sum of conflicts across its five four-subfamilies is ≥3·108=324, so some four-subfamily has U_4≥66 (counts even by complement symmetry). Similarly if U_4≥66 then some triple has U_3≥34 (sum of four triple values ≥2·66). Thus one can enumerate only potentially obstructive nested chains.

There are **five physical marked singleton-first shapes**, including the two distinct mark positions inside a three-site connected old path (center vs endpoint). Fixed representatives (mark / old edges):
    4C: 0 / 01,02
    4P: 0 / 01,12
    32A: 3 / 01,02
    32B: 0 / 01,23
    222: 4 / 01,23.
Enumerate any mark different from the first and any two distinct old edges disjoint from the fixed first edges, 8,127 compatible candidates in each row. Per pair conflict ≤20 by the earlier exact checks (including the missing marked-tree endpoint audit).

For each fixed first menu f, use the subgroup permuting the following groups of labels (all preserve f physically):
    4C: {0},{1,2},{3,...,9}
    4P: {0},{1},{2},{3,...,9}
    32A: {0},{1,2},{3},{4,...,9}
    32B: {0},{1},{2,3},{4,...,9}
    222: {0,1},{2,3},{4},{5,...,9}.
No need for full automorphism group: subgroup suffices to enumerate all orbits, possibly with repetitions.

Canonicalize a menu by minimizing its five-name word under swapping its two edges, reversing either edge, and assigning labels in each group in ascending order of first occurrence. For two extra menus canonicalize their concatenated ten-name word by the same first-occurrence group rule, allowing each internal edge permutation/reversal and interchange of the two menus. This is exact orbit enumeration under the given subgroup, not a heuristic hash. Use one representative for the second menu a, loop over all compatible b, retain triples with U(f,a,b)≥34 (can prune if sum of their three pair-conflicts <34). Deduplicate these triples by the canonical two-menu word. For each retained triple add every compatible d. Since U_4≤U_3+Σ_{i∈triple}c(i,d), safely prune if that sum is <66. Results:

|first type|second-menu orbits|high-triple events|high-triple orbits|four tests after bound|largest tested conflict|four test events ≥66|
|---|---:|---:|---:|---:|---:|---:|
|4C|57|395|17|202|62|0|
|4P|94|402|19|190|62|0|
|32A|166|416|45|433|62|0|
|32B|157|876|81|387|68|12|
|222|238|356|57|170|68|24|

Only 36 high-four test events remain. Finally append each compatible fifth leaf menu e, testing the actual union of all five masks. For 32B: 47,952 fifth-menu extensions, max84. For 222: 95,904 extensions, max84. No value ≥108. If no four-subfamily meets66 then U5≤5·64/3<108 by the initial multiplicity argument; thus *all* cases are excluded. No random sampling, reduction to component sizes that forgets physical edges, or independence assumption. The 36 rows are checked events, not a census of isomorphism classes.

### Reproduction pseudocode

Represent each old edge by its pair i<j and each mask by the eight 32-bit words indexing the 252 balanced cuts. The function c is popcount of (a.0&b.1)|(a.1&b.0); union conflict is popcount of (OR of all .0)&(OR of all .1). Compatibility checks distinct marks and disjoint physical old-edge pair sets; the shared deleted label v is intentional. Generate all 10 * binom(45,2)=9900 leaf menus before filtering relative to f. For each fixed type, canonical one- and two-menu words as above produce the table; loops over remaining candidate banks are finite. The safe upper pruning for fourth addition is exact because any new conflict must involve the new menu. Append the fifth to each four-menu event ≥66 and compute the full union. For example high-four witness for first 32B (f=0/01,23) uses 2/04,25 ; 3/05,24 ; 4/03,12, and fifth 6/15,67 gives U5=84. For first matching 222 (f=4/01,23) use 0/02,13 ; 1/05,34 ; 3/04,35, and fifth 6/25,67, likewise U5=84.

Archive connections: [three-port boundary matching](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/erdos151-three-port-core-odd-boundary-matching.md), [relative deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [filtered Mondrian cycles](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862). Parmenides' actual crossed-pair and high-incidence repair supplied the remaining local reduction; here the nested union certificate handles all low incidence. The same fixed-first-menu orbit principle is useful for bigger local cut banks, but no unrestricted clique-transversal theorem follows.

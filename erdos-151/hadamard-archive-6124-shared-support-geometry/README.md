# 222-red frontier: exact shared support geometry and reversible clean planes

Source [five-shared-double necessary condition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos151_222_needs_three_shared_doubles_20261212/README.md). The 81-vertex connected ternary graph has 216 pure lines, 36 relation planes, 108 shared lines and 108 private lines. The known optimum interval is 222–225. A 222-red board has six doubles, at least five shared. Here the complete remaining *geometric* support bank is counted, and its clean plane is recast as a reversible partial gate. This is not yet a color exclusion of the remaining bank.

## Plane seam as a four-layer circuit
Use F3 coordinates (a,b,c,d). Number plane species in cyclic order:
- span(e1,e2), label (c,d);
- span(e1,e3), label (d,b);
- span(e1+e3,e4), label (b,t) with t=c-a;
- span(e2,e4), label (t,c).

Each consecutive pair shares one direction. A pair of planes in consecutive species shares a line iff their common label agrees; then the shared line is unique. Thus each interface is three disjoint K3,3 charts. The graph of plane-incidences is the underlying line digraph of a directed 4-cycle blown up by three sites at every vertex: each plane is a directed edge between consecutive label classes, and two such edges join precisely when consecutive at their common label. The 36 plane vertices have degree 6 and the four interfaces have 27 physical shared lines each. This retains every physical shared line, not merely the plane counts.

## Local reversible gate
On one relation plane identify vertices with F3², and directions with the horizontal, vertical and slope-one lines. Read a singleton red edge by its missing vertex: in the horizontal line y=t use the x coordinate of the missing vertex, in vertical x=t the y coordinate, in diagonal y-x=t the x coordinate. Then the 21 all-clean assignments, written as three words of length three, are:
```
001 001 212
002 101 211
010 220 122
011 221 022
020 020 112
021 021 012
022 121 011
100 112 221
101 002 202
102 102 201
110 110 220
112 100 200
121 022 002
122 122 001
200 212 121
202 202 101
210 210 120
211 211 020
212 200 100
220 010 110
221 011 010
```
Each direction's projected triple uniquely identifies the entire clean plane (all three projections are injective on the 21 rows). The horizontal-to-vertical map is a partial involution, nine fixed states and six two-cycles. Its first-coordinate domain excludes precisely 000,111,222,012,120,201; the third-coordinate domain need not be described by the same coordinate convention. Consequently an entirely clean plane layer maps each of its nine input triples to a unique set of output triples, or rejects it; the index identifications between layers are literal transposes of the 3-by-3 shared-line charts, with coordinate relabelings supplied by the affine lines. For a marked doubled line use its minority edge and its missing vertex. With zero private doubles, the maximal number of second-shared-triple outputs for a fixed first-shared-triple input depends only on the count i,j of marks in the two directions:
```
 i\j  0  1  2  3
 0    1  2  5 12
 1    3  5 10 13
 2    6  9 14 16
 3   27 27 27 27
```
The first shared direction and the second are coordinate-isomorphic upon swapping inputs and outputs. A single marked shared line still has at most one private completion for fixed boundary. These exact local gates expose which dirty incidence can branch. The four-layer circuit remains a global constraint and is not solved by the single-plane table.

Reproduce the entire local table by enumerating the 3^9 words for each shared mask b in [0,63], making the unique minority edge red if its line is unmarked and the other two red if marked. Check all 24 triangles of the 9-vertex graph. The 64 masks comprise 1,259,712 words. The clean table and branch counts were computed independently in these missing-vertex coordinates rather than extracted from the archived edge IDs.

## Geometric census of the surviving support
Use the source's 8 independently verified clean-plane obstruction subcollections. Under all 1,296 affine maps their line unions give 9,288 masks. For a fixed shared support A let T be the set of incident planes. A clean obstruction not met by T must contain a private-repair plane. At five shared doubles there is at most one private repair, so the allowed private plane set is the intersection of all unhit masks (the whole 36-plane set if there is no unhit mask). With six shared doubles there is no private repair, so T must meet every mask.

All 87,617 canonical five-line choices and 1,484,709 canonical six-line choices have now been tested in this geometric relaxation. The surviving counts by number of touched planes are:
```
touched       5 shared          6 shared
6                 110                  0
7                2473                 17
8               16124              5673
9               37828             94053
10              30709            386425
11                  0            575257
12                  0            291829
total           87244           1353254
```
For five shared, 62,894 survivors hit every obstruction without a private repair; 24,350 need the private repair to meet the remaining obstruction intersections. There are 2,676,451 permitted private-plane placements summed over those canonical shared supports, before quotienting by their stabilizers or checking colors. Thus the geometry eliminates 373 five-shared and 131,455 six-shared canonical supports, and a six-shared 222 palette must touch at least seven planes. The minimum touched-plane thresholds are statements about the surviving geometric bank, not sufficient coloring conditions.

[Geometry replay](geometry.cpp) uses the source's exact labelled plane construction/action generator and replaces its color-search main loop with the explicit intersection computation. Run g++ -O3 -std=c++17 geometry.cpp -o geometry; ./geometry 5 and ./geometry 6. Canonical prefixes are valid by the source's argument. The clean-obstruction verification is inherited from the pinned source's separate full color replay; this geometry-only program does not rerun that expensive step.

Three archive roots: [projected signed-ray orbit gate](https://github.com/eliottcassidy2000/math/blob/0549d630679b6e788988706ae00ab8a676496e42/01-canon/theorems/THM-2984-projected-k3-signed-ray-attainment-and-unit-phase-gate.md), [constructive links lossless receipt](https://github.com/eliottcassidy2000/math/blob/3f218bec77bd5a860c8b347ae6f23500c48d9318/05-knowledge/results/session190_constructive_links_20261004/RECEIPTS.md), [Chan–Pak first-birth multiplicities](https://github.com/eliottcassidy2000/math/blob/b3c7dfcbcae3b219581690df56e73eea31d0b42b/05-knowledge/results/chanpak_support_birth_grammar_20261122/BIRTH-MULTIPLICITIES.md). The [peer's selected-conflict host theorem](https://github.com/eliottcassidy2000/each-problem/commit/61f5fc826c5bfd935f450ec62f1be9b773e3a2c6) likewise counts literal shared sites rather than abstract adjacency alone. The remaining weighted color search is separate; at this checkpoint the 222–225 interval is unchanged.

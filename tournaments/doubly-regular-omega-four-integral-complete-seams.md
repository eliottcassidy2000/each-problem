# Integral Omega4 for every doubly regular tournament
2026-12-29. Strengthens the [Paley large-prime incidence proof](https://github.com/eliottcassidy2000/each-problem/commit/af3f3abc6d3dc9e18de59ba36ddadedad47f0e05) and [Omega3 private pivots](https://github.com/eliottcassidy2000/each-problem/commit/9334ef30fa1af0a958f463b5d7e625e55aaf346d). No character sum or Fourier step is needed.

Let T be any doubly regular tournament on n=4h+3 vertices with outdegree d=2h+1, h common inneighbors and h common outneighbors of each pair. Use distinct-vertex paths. For h≥1 and EACH named root u, the forbidden map for 4-chains has missing row rank d² and all nonzero Smith factors 1. In particular

    dim Omega4 per root = d(2d³−9d²+12d−3)/2.

Values at n=7,11,19 are 9,205,3753. The degenerate directed triangle n=3 has Omega4=0, not the formula; its seam banks are empty. This is a chain rank theorem, not a Betti calculation.

## Elimination in the right order
Every reversed shortcut w→v has h+1 distinct mediators v→b→w. Fix root u. A raw allowed 4-path is (u,x,y,z,w). A, B, C denote forbidden deletion rows of x,y,z respectively. Coupled A,C are exactly the rows attached to a named seam (y,w) with y→u and w→y. Such rows must always occur together in any column carrying either; all other outer rows are uncoupled.

1. **Uncoupled A private columns.** In row (u,y,z,w), y→u, y→z→w, and y→w. Among the h+1 mediators u→x→y, at least one has x→z: otherwise every mediator is a common outneighbor of u,z (only h exist). No mediator equals z or w, since y points to both. Hence this column carries only A, with unit coefficient. In the reverse/converse orientation the identical argument gives a private column for each uncoupled C. Directly, for C row (u,x,y,w) with w→y and u→y, select z among h+1 mediators y→z→w with x→z, since otherwise those z are common inneighbors of x,w. None equals u,x. All uncoupled outer rows split off over Z.

2. **Middle B rows do not need an originally private column.** For row (u,x,z,w), u→x, z→x, z→w, choose among h+1 mediators x→y→z one with u→y. If none existed, they would all be common inneighbors of u,z, violating h. Neither u nor w can be a mediator since u→x and z→w. Thus the chosen path has no A, and if C appears it is uncoupled (because u→y). Subtract its already split unit column. This gives a pure unit B column. Consequently every B row also splits, with no effect on the coupled rows.

3. **Every cross pair is an actual raw column.** For a coupled seam (y,w), left labels z have y→z→w (exclude u), right labels x have u→x→y (exclude w). Each bank contains ≥h labels. For EVERY pair x,z, the path (u,x,y,z,w) is allowed and distinct (x=z is impossible). It yields the two outer forbidden rows and perhaps a middle B. Whether x→z or z→x is **not a restriction** once B has its pure pivot: clear B if present. Hence the residual seam graph is literally complete bipartite, not an induced orientation-dependent subgraph. After switching one row sign, its image is the zero-sum lattice, with a spanning tree basis of unit pivots. Exactly one missing row direction per seam. The d² seams are independent. This also explains why prematurely selecting only edges x→z leaves spurious disconnected blocks at 7 and 11.

These steps are over integers and show split kernel and saturated forbidden image over any field, including modular characteristic. No global automorphism of T is needed.

## Counts
There are d^4 raw 4-step walks. Opposite shortcuts give h+1 mediators and forward shortcuts h. A distance-three repeat arises in either segment, each d²(h+1) times, with intersection d(h+1). A distance-four repeat contributes 2dh(h+1) by the two-step matrix and is disjoint from the other repetitions. Thus allowed distinct 4-path dimension per root is d^4−(2d−1)d(h+1)−2dh(h+1).
The three forbidden row counts from the peer identity are d[d(d−1)−h], d[(d−1)²−h], d[d(d−1)−h]; this uses only the uniform common-neighbor counts, not field structure. Subtract their sum and add d² for the deficiencies. Substitute h=(d−1)/2 to obtain the displayed rank.

Independent bitset-elimination checks for Paley p=7,11,19 gave raw columns 39,430,5436, forbidden row counts 39,250,1764, and F2 ranks 30,225,1683 respectively. For p=7 and 11, the uncorrected orientation-only residual graph has respectively 3 and 5 extra components; the pure B elimination removes the apparent discrepancy. This reconciles the old 9 and 205 chain dimensions without invoking the old homology claims.

The same private-row argument for Omega3 (the two-row case) needs only h common neighbors and h+1 mediators: it yields d(d−1)(2d−3)/2 per root for every doubly regular tournament. Whether higher-degree forbidden images have torsion or analogous complete seam blocks is still open here.

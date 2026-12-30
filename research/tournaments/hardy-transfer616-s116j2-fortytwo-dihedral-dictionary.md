# Transfer 616 / S116j2: 42 has a rotation-equivariant dictionary, but reflection splits it

Source: the actual [S116j2 script and output](https://github.com/eliottcassidy2000/math/commit/470875b38f2e062f6637823cde5831ed358dbbd4) compares 42 as 2·3·7, the fifth Catalan number, the count of ordered distinct pairs on seven sites, and the middle of twin primes 41,43. It explicitly corrects its original arc-count error: a tournament on seven vertices has only 21 actual arcs. Also C_5 counts noncrossing partitions on FIVE sites, not six. We investigate the actual common symmetry between the two 42-element sets.

Let X be triangulations of a labeled regular heptagon; |X|=C_5=42. Let Y be directed pairs of distinct heptagon vertices; |Y|=7·6=42. Both carry the natural dihedral action. The equality C_(n−2)=n(n−1) holds only for n=7 among n≥3: check n=3,…,8 directly, then the Catalan step ratio (4n−6)/n strictly exceeds the pronic step ratio (n+1)/(n−1) for n≥4.

## A canonical six-state rotation dictionary

The dual tree of each triangulation has five triangle vertices. Every tree of odd size has a unique centroid, characterized by components of its deletion of size at most two. Thus the central triangle cuts the heptagon into three sectors with numbers of outside triangles, up to cyclic ordering, either (0,2,2) or (1,1,2). The corresponding boundary arc lengths are (1,3,3) and (2,2,3).

In (1,3,3), name the starting vertex r of the unique length-one side in clockwise order. The other two sectors are quadrilaterals, each with two choices of diagonal, giving four named states (b1,b2) in clockwise sector order. In (2,2,3), name r at the clockwise start of the unique length-three side. Its quadrilateral gives two states b; the other sectors are triangles. Each of these six states and any r uniquely reconstructs the triangulation. This follows because r and the ordered arc lengths fix the centroid triangle, and the named diagonal(s) fix the remaining sectors. Rotation acts by r→r+1 while preserving the six-state word.

Map the four binary-pair states to offsets 1,2,3,4 and the two one-bit states to offsets 5,6 in any fixed chosen ordering. Then X→Y via (r,word)↦(r,r+offset) is a literal C7-equivariant bijection. Both sets are six free rotation orbits and the bijection preserves the marked root. It is not a map of the natural reflection action.

## Exact dihedral obstruction

For an odd regular (2m+1)-gon, fix a reflection through a vertex and the opposite edge. A reflection-invariant triangulation has a reflection-invariant triangle incident to that opposite edge; its third vertex must be the unique fixed vertex. This triangle divides the remaining two sides into mirror polygons with m+1 vertices each. Choosing a triangulation of one side determines the other. Thus each reflection fixes exactly C_(m−1) triangulations. For the heptagon this is C_2=2. No reflection fixes an ordered distinct pair because it fixes only one vertex. Consequently a dihedral-equivariant bijection X↔Y is impossible.

More precisely, on the six rotation orbits of X, reflection fixes two and swaps the other four in two pairs. To see this, each self-reflection rotation orbit has exactly one point fixed by any particular reflection, since the action on a free odd-order orbit takes the form i→c−i. Every swapped orbit pair is free under the full dihedral group. On Y reflection swaps the six directed gaps in three pairs and fixes no orbit. Hence X comprises two 7-element orbits with reflection stabilizer and two free 14-element orbits; Y comprises three free 14-element orbits. A maximum partial matching equivariant under the entire dihedral action has exactly 28 elements, achieved by matching the two free orbits. The remaining 14 triangulations cannot be matched equivariantly to the remaining 14 ordered pairs even though their cardinalities agree.

Exact replay: enumerated all 42 triangulations by the rooted Catalan recursion, all rotations/reflections, and the dual-tree centroid. Four rotation orbits had arc lengths (1,3,3), two had (2,2,3), and the first type contained precisely the two reflection-fixed rotation orbits.

Three archive bridges: the 64-tiling marked chart and converse quotient, the 3→5 self-dual versus paired-dual transition, and the Gaussian primitive orientation cube from C059. These are literal symmetry comparisons; the equality 42 supplies a rotational codec, not an isomorphism of full symmetry or a proof about forbidden Hamilton counts.

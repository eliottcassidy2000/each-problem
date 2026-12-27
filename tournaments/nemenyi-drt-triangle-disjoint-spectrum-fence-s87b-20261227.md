# Doubly regular triangle-disjoint graph all-order non-SRG fence

Source [S87b](https://github.com/eliottcassidy2000/math/commit/2f9891d02244a6a2637abb495cb81380862d0a65). The Paley7 cocktail party assertion is for the triangle-only conflict graph. Here is its precise all-order scope, without assuming an equally small full odd-cycle graph.

Let T be doubly regular of order n=4k+3, k≥1, with outdegree (n−1)/2 and common out-neighbor count k. Every directed arc lies in k+1=(n+1)/4 directed triangles: its head has (n−1)/2 out-neighbors, of which k are also out-neighbors of its tail. Therefore every vertex lies in v=(n²−1)/8 directed triangles, and the total is C=n(n²−1)/24. Every unordered pair occurs in l=(n+1)/4 triangles.

For any vertex set U, |U|=s, inclusion-exclusion over the triangle's three vertices gives exactly

    c3(T−U)=C−s v+binom(s,2) l−c3(T[U]).

Consequently the triangle disjointness graph D(T) has one vertex for each directed triangle, with adjacency iff disjoint, regular degree

    d=C−3v+3l−1=(n³−9n²+17n+3)/24.

At n7 this is1, so D(T)=7 disjoint edges and its complement the cocktail party graph CP(7). At n11 d=18, n23 d=325: the cocktail party description cannot persist. This calculation applies to *every* DRT, not only Paley.

## Failure of strong regularity at every larger DRT order

Take triangles sharing two vertices; such a pair exists as each arc belongs to l≥2 triangles. Their four-vertex union has exactly two triangles (there cannot be a third in a four-site tournament). Their number of common neighbors in D is the triangle count of the complement of the union, equal to F(4)−2 where F(s)=C−s v+binom(s,2)l.

Choose another pair sharing exactly one vertex, which exists because at a specified triangle vertex there are v triangles, and at most 2l−1 touch either of its other vertices. Their five-vertex union has at least two triangles, and common-neighbor count ≤F(5)−2. Hence the first kind exceeds the second by at least

    F(4)−F(5)=v−4l=(n+1)(n−9)/8,

strictly positive for n≥11. Both are **nonadjacent** pairs of D. Therefore D is not strongly regular at any DRT n≥11 (nor its conflict complement). This is a structural explanation of the archive's QR11 failure; no n23 search or speculative generalization needed. The total of triangle-disjoint pairs is Cd/2; it is not the full alpha2 once disjoint longer odd cycles can fit.

More generally any set of marked triangles has common disjoint-neighbor count determined by the size and *internal triangle count* of its union, not just its size. This complements the peer's [score-preserving posterior residual](https://github.com/eliottcassidy2000/each-problem/commit/1b411b42afc97fe2a51d89a57784d638d4f97065): regular low moments do not identify the named internal interaction. No new global cycle-count extremum is claimed.
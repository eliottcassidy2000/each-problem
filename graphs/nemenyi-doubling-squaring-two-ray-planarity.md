# All finite doubling-squaring two-ray graphs are planar

Chronological replay opus:2026-10-26:S61, [archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/legality_language_goldbach_free_perfect_companions_20261026.md) and [close-out](https://github.com/eliottcassidy2000/math/commit/f9dda402f3083dd2840998e15231902958c1f5c4). Its open obligation (d) asks whether the two-ray graph, with doubling and squaring edges, is planar for every N; the finite evidence ran to 3000. This settles that precise graph question by explicit embeddings.

## Theorem

Let G_N be the undirected simple graph on positive integers <=N, with edges x--2x and x--x² whenever both endpoints are present and distinct. Then G_N is planar for every N. In fact its infinite version on all positive integers is a disjoint union of components admitting planar embeddings. This is not an assertion about adding aliquot, square-sum, or Collatz edges.

### Components with odd part greater than one

Every n not a pure power of two has a unique decomposition

    n=2^a r^(c*2^k),   a,k>=0, c odd positive,

where r>1 is odd and is not a perfect power. To obtain it, take the gcd of the prime exponents of the odd part, remove this exponent to define r, then factor that exponent as odd c times a power of two. Both r and c are invariant under doubling and squaring. On a fixed (r,c), the two operations are exactly

    (a,k) -> (a+1,k),   (a,k) -> (2a,k+1).

All these vertices are connected: move horizontally to a=0 and then use the vertical spine through (0,k). Thus these are precisely the nonpure components of the infinite graph.

Embed (a,k) at Euclidean point (a/2^k,k). Draw horizontal edges as horizontal segments and square edges as vertical segments. Horizontal edges between adjacent vertices at one level have disjoint interiors. Vertical edges each stay within one consecutive-level strip, and their x-coordinates are distinct for that strip. The top and bottom endpoints align with actual vertices because a doubles. Hence no edge crosses any other except at a shared endpoint. This is a planar embedding, and restriction works for EVERY N, not merely a rectangular truncation. The coordinates implement an exact compensating half-scale for the squaring step, retaining the dyadic location instead of using the raw power index.

### Pure powers of two: the apparent fold

Write n=2^a with a>=0. The edges become a--a+1 and a--2a. Ignore the square-loop at a=0. Split a>=1 into layers

    2^j <= a < 2^(j+1), j>=0.

Place each a on the circle of radius j+1 at angle 2*pi*(a-2^j)/2^j. Doubling connects a to 2a on the next circle at the same angle, so draw it radially. Edges a--a+1 within each layer are the consecutive increasing-angle arcs; none crosses the radial line interiors except at their shared endpoints. What remains is one interlayer path edge from a=2^(j+1)-1 to a+1=2^(j+1). Draw it within the annular sector between the last inner vertex's radial ray and angle 2*pi (identified with the ray at zero); this open sector contains no doubling radial segments emanating from that inner circle. Its outer endpoint is the first vertex of the next layer, and its inner endpoint the last vertex of the old layer, so a simple interior arc exists and crosses no other edges. Such interlayer arcs live in disjoint open annuli. At j=0 the path interlayer edge and doubling edge coincide and only one simple edge is required. Finally place a=0 at the origin and draw a--a+1 to the sole vertex on the first circle.

This is a planar drawing of the pure component too. Each component can be scaled into its own disjoint disk or, for finite N, drawn separately in disjoint plane regions. The infinite case is interpreted as noncrossing embeddings componentwise (the planar embedding statement for every finite restriction does not depend on any infinite local-finiteness convention). This proves planarity.

## The graphs are not uniformly tree-like

The nonpure component with fixed r=3,c=1 contains subdivisions of arbitrarily large rectangular grid graphs. Choose levels k=0,...,h and integer x-coordinates j=0,...,w. At level k pick a=j*2^k. Connect consecutive j values by the horizontal path on that level; connect each fixed j between consecutive k by its square edge. The chosen paths are internally disjoint, and their verticals join only designated grid vertices. Taking N sufficiently large contains the entire subdivision. Thus arbitrary finite grid minors occur; in particular the graph family is not outerplanar and has unbounded treewidth (standard grid-minor facts; the actual subdivisions are explicitly constructed).

This separates the two-ray graph from the aliquot pseudoforest and the first K3,3 subdivisions in the archive's mixed arithmetic graphs. It merges the old 1/2-scale dyadic seam, the unique primitive perfect-power address and the circular layer embedding of the modular-table clock. The square-step verticals are exact order-preserving attachments; arbitrary extra arithmetic edges do not have this property. In particular no planarity statement about aliquot-plus-doubling or square-sum graphs follows.

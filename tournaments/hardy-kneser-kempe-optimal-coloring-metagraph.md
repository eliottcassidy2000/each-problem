# A000568 as the optimal Kneser-coloring reconfiguration quotient

Continuation of S79: https://github.com/eliottcassidy2000/each-problem/commit/6dd8d7e55272223bc9c464345654cf168e31e8bc. We classify both single recolorings and Kempe swaps, on KG(n,2), n≥5, using the proved triangle plus n−3 star decomposition.

An optimal named coloring has a three-site residual triangle R, one triangle color, and a bijection between other colors and physical centers. A center-to-center edge takes its owner's color; these edges encode a tournament. Single recolorings mean changing the color of exactly one KG vertex (one K_n edge), and requiring the resulting coloring to remain optimal.

## The physical single-recoloring graph

A single recoloring never changes the triangle color/class. If it loses an edge, its new size is two, impossible for an optimal coloring (all classes have size ≥3). If it gains an edge, the three original triangle edges remain, and no fourth edge intersects all three. A star losing at most one edge retains at least two edges with its original unique center. A star gaining an edge also retains its center. Thus every recoloring keeps all physical centers and colors fixed. It changes only the ownership of an edge between two centers, and any such change is valid.

Consequently the named proper-coloring reconfiguration graph at the minimum color number is a disjoint union of binom(n,3)(n−2)! hypercubes of dimension binom(n−3,2). Under the natural joint action of site permutations and color permutations its quotient is *precisely* the tournament arc-flip metagraph (retain loops/multiplicities according to the chosen quotient convention). If simple graphs are desired, delete loops and merge duplicate edges in both descriptions. No new adjacency survives the quotient. The isomorphism sends an actual single-vertex recoloring to the corresponding arc reversal; not just a bijection of nodes.

## Kempe swaps do not enlarge the simple quotient graph

A Kempe component is a connected component of the subgraph induced by two chosen colors. A Kempe swap exchanges these two colors on one component. The new coloring is always proper.

Take two star colors centered at i,j. The edge ij is one isolated component: every other edge in either color meets it. The other six edges from i,j to the three residual sites induce K3,3 minus a matching, hence one connected 6-cycle. Every further non-ij edge of either chosen star is adjacent to at least two of the opposite star's three residual contacts. Thus all non-ij edges form a single second component. Swapping the singleton ij is the ordinary tournament flip. Swapping the big component differs from it by globally permuting the two colors, so produces the same quotient edge.

Take the triangle color and a star centered at i. The three triangle edges and the three i-to-R contacts induce three disjoint matching edges, pairing i-r with the triangle edge R\{r}. If the star has even one extra edge to another center, it is disjoint from all three triangle edges and joins all components. Every other extra edge also attaches. The whole two-color subgraph is connected, and its Kempe swap merely exchanges color names.

If the star has no extra edge, i is a sink in the center tournament. There are exactly three K2 components. Swap the component pairing i-r with R\{r}, where R={r,s,t}. The old star color becomes the triangle on {i,s,t}, and the old triangle color becomes the star centered at r (edges r-s,r-t,r-i). All other stars owned their edges to i (sink) as well as to every site of R. After the swap they still own the edges to the new residual triangle, and the new center r is a sink with exactly the old incident orientation. The center tournament is unchanged up to replacement i↦r. The same applies to any of the three components; swapping two is equivalent to swapping the remaining one and globally exchanging the colors. So these moves are quotient loops, never new adjacency.

These cases exhaust all optimal-color pairs. Thus quotienting the whole Kempe-reconfiguration graph gives the same simple tournament metagraph, although the physical named Kempe graph may join different residual-triangle/center registers.

## Scope and archive links
- https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0 metagraph adjacency, now with a literal graph-coloring model.
- https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95 zero-loss flip census, Kempe switches at a sink become quotient loops.
- https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6 orbit coverings, physical cubes are disconnected by single recolorings before quotienting.
The peer Riemann map-graph counterexample https://github.com/eliottcassidy2000/each-problem/commit/ef896233f79229b960aeb62af00787fe918fd05d makes clear the carrier is Kneser coloring reconfiguration, not a claimed planar map graph. No Chan–Pak or other unrestricted conjecture solved.

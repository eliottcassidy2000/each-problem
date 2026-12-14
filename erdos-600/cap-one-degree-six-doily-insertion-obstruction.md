# Degree six is rigid for the first Erdős #600 insertion obstruction

For a simple graph let the page count of an edge be its number of triangles. A cap-one graph here has exactly one page on every edge. Call an insertion successful if it adds one edge and the new graph has between one and two pages on every edge.

**Theorem.** Among cap-one graphs of maximum degree at most six, the ones with no successful insertion are exactly disjoint unions of isolates, triangles, and copies of the 15-vertex doily KG(6,2). Every such graph on at least four vertices, and therefore every cap-one graph of maximum degree at most six on at least four vertices, can be improved at the same order to cap two. This is a degree restriction on the input graphs, not a bound for unrestricted extremizers in [Erdős #600](https://www.erdosproblems.com/600).

## Exact rooted defect identity

Suppose there is no successful insertion. In a cap-one graph a nonedge with one or two common neighbors could be inserted: each old edge gains at most one page. Thus any nonedge with a common neighbor has at least three. At a vertex v of degree d≥4, its link is a perfect matching of d/2 edges, since the page count of vu is the degree of u in that link. Any two neighbors from distinct pairs have no common neighbor in the link and demand at least two additional common neighbors outside the closed neighborhood of v. Every exterior vertex x has t_x contacts in the link, at most one per pair (otherwise a link edge gains a second page).

Write E_v for the sum, over all unordered cross-pair neighbor pairs of v, of their codegree minus three. Counting exterior contacts twice gives
```
Σ_x binom(t_x,2) = d(d−2)+E_v,
Σ_x t_x = Σ_{u∈N(v)} (deg(u)−2).
(d−2)/4 · Σ_{u∈N(v)}(deg(u)−6)
    = E_v + (1/2) Σ_x t_x(d/2−t_x).
```
Both terms on the right are nonnegative. This identity applies without the maximum-degree assumption. At maximum degree six it forces every neighbor of every vertex of degree at least four to have degree six, and propagation forces its whole component to be six-regular. Other connected components are triangles or isolates.

## Reconstructing a six-regular component

Fix v. The vanishing defect implies every exterior vertex adjacent to the link has exactly three contacts, one per matching pair, with every two-coordinate pattern occurring exactly twice; there are eight such vertices. Encode each as a three-bit word using the marked link pairs. Its three edges to link vertices need three distinct page vertices in this same exterior set: any page vertex is adjacent to the corresponding link vertex, cannot be in the link, and cannot close two of the three edges because that would give the exterior edge two pages. This accounts for all six neighbors of every such exterior vertex. Hence the component closes at 1+6+8=15 vertices.

Let n(w) denote the multiplicity of a contact word. The pair marginals imply by the Boolean Fourier expansion
```
n(w)=1+c·(−1)^(w₁+w₂+w₃),  c∈{−1,0,1}.
```
Every exterior edge closes exactly one link triangle, so its words have Hamming distance two. If c=0, each word has exactly three such partners and all must be adjacent, producing two K4s and extra pages on the exterior edges. Thus c=±1. For the four doubled words of the surviving parity, each word agrees with each other word in a different single coordinate. Each exterior vertex needs one partner in each other doubled group, so these edges are perfect matchings forming a two-sheet lift of K4. No base triangle lifts to a triangle because every exterior edge already has a page in the link. Relabel the two sheets at three groups so that the three matchings out of the fourth group all cross. Triangle exclusion then forces the other matchings to cross too. This specifies the component uniquely up to swapping link coordinates and labels. KG(6,2) is a connected example: an edge has one common neighbor and a nonedge has three, by counting pairs in the complement of the union. Hence it is the unique six-regular component allowed.

## Same-order improvements

Use a single insertion if possible. For a doily component, use the [published three-deletion/four-insertion repair](https://github.com/eliottcassidy2000/each-problem/blob/53518ceec7e7bff5684b64ca3d7ab8b9ad8ceef9/erdos-600/doily-three-deletion-cyclic-repair.md): delete 12–34, 12–56, 34–56 and add 12–13, 12–14, 13–34, 15–56. The exact replay verifies 26 one-page and 20 two-page edges; only existence is needed here. With at least two triangle components replace two by K_{2,2,2}; with one triangle and an isolate replace them by K4. If there are only isolates, add a triangle.

Thus any cap-one extremizer that could witness equality of unrestricted optima at cap one and cap two must have a vertex of degree at least eight (all cap-one degrees are even), no nonedge of codegree one or two, and satisfy the displayed defect identity at every vertex of degree at least four. This does not rule out high-degree extremizers.

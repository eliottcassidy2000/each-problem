# Erdős 151: the graphic rank-three cycle budget rises to 22

This uses the new [maximum-deficiency and sharp abstract rank-three threshold 20](https://github.com/eliottcassidy2000/each-problem/commit/eef8c3c7d0c377b9aaf5f2a2e94e10be9aa67222) but exploits the actual graph edge bank to eliminate the first two abstract obstruction budgets. It is a conditional menu theorem, not the unrestricted conjecture.

**Theorem.** Let G be a finite simple graph whose edges are partitioned into named three-edge forests F_i. If its cycle rank (edges minus vertices plus components, isolated vertices immaterial) is ≤22 then there is a vertex cut meeting every F_i. More generally if each block is an edge-disjoint forest with at least three edges, retain three per block; deleting others cannot increase cycle rank, hence the same conclusion. For the established [single-share clique ownership bank](https://github.com/eliottcassidy2000/each-problem/commit/d9dbb84f2ebccf2f7ac139597e6d5a479522c207), this gives a serving cut and triangle-free pruning under its actual disjoint-edge forest-menu hypotheses. A block map with edge reuse or arbitrary nongraphic linear constraints is not claimed to satisfy this improvement. The abstract bound 20 is sharp at h=21; the graphic bound 22 is not known sharp.

## 1. A deficient cluster can be realized as a physical subgraph

Take W to be the binary cut space on the chosen edges, kernel of its cycle equations. Projections onto each forest are full. As in maximum-deficiency proof, the image E_i of the coordinate dual of F_i in W* has dimension three. If no all-nonzero cut exists, choose a block subset J of maximum positive deficiency s−t, where s=|J| and t=dim S for S=Σ_(i∈J)E_i. The remaining blocks have independent representatives modulo S, so any local functional on S nonzero on each J bank would extend to a cut serving all blocks. Therefore the local bank itself must obstruct every functional.

The essential graphic fact is that t is exactly the ordinary incidence rank of the graph G_J consisting of the disjoint edges of these s forests: t=|V_J|−#components. Indeed the restriction of the full vertex-cut space to these edges is exactly the cut space of G_J; any local color assignment extends arbitrarily to the remaining physical vertices. Thus a cut serving the J blocks is precisely a suitable local functional.

The inherited budget bound says 22≥3s−t≥2s+1, so s≤10. The critical cover classification says s≥9. At s=9 the binary codim-three critical cover forces t=6, with nine spread planes of rank three. But a simple graph of incidence rank six has at most binom(7,2)=21 edges, while nine disjoint three-edge forests have 27! This is impossible. (For rank r, convexity of u(u+1)/2 gives the complete-graph bound summed over component ranks.) Thus the only remaining possibility is s=10 and 8≤t≤9, from 30−t≤22 and deficiency.

## 2. Classify possible component sizes from the physical edge budget

G_J has exactly 30 edges, total incidence rank 8 or 9, all components with edges. A connected component of rank k has k+1 vertices and at most k(k+1)/2 edges.

* At t=8, G_J must be connected: a disconnected rank-eight graph has at most binom(8,2)+1=29 edges. It has nine vertices.
* At t=9, connected means ten vertices. If disconnected, largest component rank must be ≥7: with ranks ≤6, sum at most binom(7,2)+binom(4,2)=27 (convexity and total rank nine). The only rank partitions are 8+1, 7+2, 7+1+1. They have respectively a nine-vertex component and an isolated edge, an eight-vertex component and a three-vertex connected component, or an eight-vertex component and two isolated edges.

This exhausts the actual graph shape; no enumeration of arbitrary linear spans is needed.

## 3. Balanced cut beats every possible obstruction of this size

On a connected component with n vertices choose a uniform subset of floor(n/2) vertices as one shore. The event that a specified forest is entirely noncrossing means each of its components is monochromatic. For a three-edge forest its nontrivial component size list is (4), (3,2), or (2,2,2). Its bad-event count is the coefficient of x^floor(n/2) in ∏(1+x^component_size)(1+x)^(n−number_of_used_vertices). The exact counts are

| n | total cuts | (4) | (3,2) | (2,2,2) | maximum probability |
|---:|---:|---:|---:|---:|---:|
|8|70|2|6|6|6/70|
|9|126|6|11|12|12/126=2/21|
|10|252|12|22|24|24/252=2/21|

For a connected rank8 or9 graph, ten events have union bound ≤20/21<1. If rank partition 8+1, cut the isolated edge, automatically serving its block; all unserved menus lie in the nine-vertex component, where the same probability bound applies. For rank partition 7+1+1, cut both isolated edges; the remaining menus in the eight-vertex component give union bound ≤10·6/70<1.

For rank partition 7+2, cut the three-vertex component to cross every edge of a path, or two edges of a triangle, so at most one noncrossing small-component edge remains. Since menu edges are disjoint, at most ONE menu can remain unserved while using that edge. If its other two edges are in the large component, they form a two-edge forest of type (3) or (2,2). Their bad-event counts on a balanced eight-vertex cut are respectively 10 and14 out of70. If it has a small-component crossing edge it is already served. All other unserved menus lie entirely in the large component and have bad probability at most 6/70. Thus the total probability any menu fails is at most (9·6+14)/70=68/70<1. This gives a local serving cut on every possible G_J. The maximum-deficiency quotient then extends it to the remaining menus, contradiction.

Exact replay of the balanced capacity table (only 11 coefficient checks):
```js
function binom(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
function count(n,C){let k=Math.floor(n/2),s=0;for(let a=0;a<1<<C.length;a++){
 let w=0;for(let i=0;i<C.length;i++)if(a>>i&1)w+=C[i];s+=binom(n-C.reduce((u,v)=>u+v,0),k-w)
}return s}
for(let n of [8,9,10])console.log(n,binom(n,Math.floor(n/2)),[[4],[3,2],[2,2,2]].map(C=>count(n,C)));
console.log([[3],[2,2]].map(C=>count(8,C)));
```

At h=23 the next possible core has eleven donors, rank ten, 33 disjoint selected edges. The simple union bound at a balanced 11-vertex cut can exceed one (matching-three count 46/462). A joint-event bound using actual overlap, or a different choice of shore size, is the next concrete gate. No assertion that an arbitrary maximal-clique system supplies the necessary disjoint three-edge menus.

# Erdős #151 through order 39 by two local tests

This is an independent route at the first order after the [clique-seam proof through 35](https://github.com/eliottcassidy2000/math/blob/eea8b2ff168762aed5ab702a9f730eff285485e8/05-knowledge/results/hadamard_erdos151_clique_seam_matching_through35_20261212.md). It matches the [existing public through-39 claim](https://github.com/veljjanoski/erdos151), not a size record or a solution to the unrestricted conjecture. The small link step below is exhaustively checked with the standalone script at the end.

Write β(G) for the greatest size of a vertex set containing no nontrivial maximal clique, and H(n) for the minimum independence number of an n-vertex triangle-free graph. At order 36 the target is H(36)=9 by R(3,9)=36 and Exoo's [R(3,10) ≥ 40](https://doi.org/10.1137/0402043). A safe set in an induced graph remains safe in its ambient graph: an ambient maximal clique wholly in the induced graph is maximal there. Also β is additive across components, and H is subadditive by disjoint union of triangle-free minimizers. Thus a hypothetical counterexample at order 36 is connected, by the result through 35. Its maximum degree is at most eight because the entire open neighborhood of any vertex is safe.

## Clique number four or higher

In any proper maximum clique C, replace one vertex with an outside vertex, dropping a neighbor of the outside vertex in C if there is one. This set of size |C| is safe: cliques omitting the outsider extend by the removed vertex, and any nontrivial clique using the outsider also extends by that vertex when there are crossing edges. Thus a counterexample has clique number at most eight.

For clique size w from five through eight, omit one corner. The vertices outside C with no neighbor among its w−1 retained corners number at least 36−w−(w−1)(9−w), giving 15, 15, 17 and 21, respectively. By the smaller-order result, these reservoirs supply safe sets of size at least 5, 4, 3 and 2, respectively. Their unions with the retained corners are safe and reach nine.

Now let the clique number be four. In every four-clique, the union of the outside neighbor sets of any three corners must have size at least 15. Otherwise the other 32−14=18 or more exterior vertices would give a safe six-set by H(18)=6, adjoining the three corners. Each outside neighbor set has at most five elements. Hence all four have size five and are pairwise disjoint. In particular **no two K₄s can share an edge**: an outside vertex of the second K₄ would meet two corners of the first. A triangle in the five-vertex outside link of a corner v gives another K₄ through v. Two such link triangles cannot share a vertex, since that would give two K₄s sharing an edge at v. On five vertices, therefore, the link has at most one triangle.

Remove four-cliques successively until the induced remainder is K₄-free. Every connected component of the remainder is colorable with no monochromatic triangle. Indeed, by [Bikov, Theorem 8.2](https://arxiv.org/pdf/1604.03716#page=19), a minimal (3,3)-Ramsey subgraph in a K₄-free graph has minimum degree at least eight. A Ramsey component here would therefore be 8-regular in the remainder and could have no edge to the removed vertices in G, contrary to connectedness of G and the nonempty removal. (The empty remainder is harmless.)

Restore the removed cliques in reverse order. Triangles with exactly one restored corner are handled by extending over its outside link, a graph with at most five vertices and at most one triangle, using the checked local lemma below. The corner links have disjoint vertex sets, so there are no triangles with exactly two restored corners. The edges inside the clique can be colored independently without a monochromatic triangle. From the completed coloring take the red edges and all edges lying in no triangle. This graph is triangle-free and hits every nontrivial maximal clique in an edge, proving the required safe-set bound.

## Clique number at most three

If G has a coloring with no monochromatic triangle, use the same certificate. Otherwise a minimal Ramsey subgraph has minimum degree eight by Bikov. Since G is connected and has maximum degree eight, that subgraph is G itself. Consequently G is 8-regular and each edge has triangle support (otherwise dropping an edge outside all triangles preserves the Ramsey property).

Fix v. The graph on its eight neighbors has no isolated vertices and at least four edges. Therefore there are at most 8·7−2·4=48 edges from its neighborhood to the 27 nonneighbors outside v. Some nonneighbor w shares at most one neighbor with v. The nine-set N(v)∪{w} is safe: cliques inside N(v) extend by v; a clique through w in this set has at most two vertices; any such edge already belongs to a triangle in G, so is not maximal.

This proves the order-36 case. The target is nine throughout orders 36–39, so any induced 36-set proves the same bound at the remaining three orders.

## Standalone finite link check

A missing edge has state 0, the two colors have states 1 and 2. A spoke assignment is a five-bit word giving color minus one. Enumerate all ternary choices for the ten pairs (padding a smaller link by isolates), reject graphs with more than one triangle and precolorings already containing a monochromatic triangle, and try each spoke word. Result: {tested: 13645, failed: 0}. The replay works without the stronger, independently obtained classification of all [five-vertex link obstructions](https://github.com/eliottcassidy2000/each-problem/commit/4c32b7dca299bcafe2333dcfeccca56370aa5403).

```js
const pairs=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push([i,j]);
const tris=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)
  tris.push([[i,j],[i,k],[j,k]].map(([a,b])=>pairs.findIndex(([u,v])=>a===u&&b===v)));
let tested=0, failed=0;
for(let s=0;s<3**10;s++){
  let n=s;
  const a=pairs.map(()=>{const r=n%3;n=Math.floor(n/3);return r;});
  const present=tris.filter(t=>t.every(e=>a[e]!==0));
  if(present.length>1 || present.some(t=>t.every(e=>a[e]===a[t[0]])))continue;
  tested++;
  let ok=false;
  for(let m=0;m<32&&!ok;m++){
    ok=pairs.every(([i,j],e)=>!a[e]||((m>>i)&1)!==a[e]-1||((m>>j)&1)!==a[e]-1);
  }
  if(!ok)failed++;
}
if(failed!==0)throw Error("Five-vertex link obstruction");
console.log({tested,failed});
```

# Two-erasure binary central banks: the exact Kneser host and the marked 3–4–5 forest

Inputs: [Nemenyi's binary coloring cost](https://github.com/eliottcassidy2000/each-problem/commit/026278fb0cdc52c781055b9353000399a5c61bd2), [October spectral Pythagorean triple](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/graph_pythagorean_20261018_synthesis.md), [December Petersen/frieze](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/petersen_frieze_345_20261206/README.md), [actual repaired first-12 square-sum transport](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/henriksson-square-sum-345-node-to-edge-transport.md). Hadamard's node-to-edge comparison in the research thread uses ordinary 3-color banks. Here we retain the stricter observer of arbitrary row erasures.

## 1. Exact host under two erased rows

For a non-isolated interaction graph vertex, assign a binary column of length k. An edge sees its two columns over its named prime. Requiring independence after *any* t erased rows (over any prime) is exactly weight>=t+1 for each column and Hamming distance>=t+1 on each edge, since distinct nonzero binary columns over a field cannot be proportional. Thus the physical compatibility graph has those words as vertices and legal distances as edges.

For t=2 and k=5 this host is exactly KG(6,2) plus an isolated vertex. Complement the support of a column, giving a subset of [5] of size at most 2. Map a two-subset to itself, a singleton {i} to {i,6}, and the empty subset to the isolate. For two pairs, distance>=3 is precisely disjointness; for a pair and singleton this is precisely the singleton not being in the pair; two singletons are never adjacent. The added sixth label makes their pairs intersect. The induced host on weight-three columns is Petersen=KG(5,2), the disjoint-pair graph of the archived complete K5. The weight-four columns are the extra five marked pairs, not a scalar duplicate. The active host has 15 vertices, is 6-regular, and each edge has exactly one common neighbor (the remaining pair). There are 15 triangles, or 90 ordered triangle reads.

Its chromatic number is exactly four. Upper bound: color Petersen with three colors and all singleton complements with a fourth. Lower bound: any independent family of pairs in K5 consists of a star or triangle; its size is at most four. In a 3-coloring of the 10 pairs, every class has at least two members (otherwise at most 1+4+4=9). A nonempty class of at least two distinct pairs can lie in at most one named star. To color singleton i, some Petersen color class must be wholly contained in star(i), since singleton i is adjacent to every pair not containing i. Three classes cannot serve all five singletons. This proves chi=4 with no invocation of the general Kneser coloring theorem.

At width <=4 the two-erasure host is edgeless. At width 6 the three binary generators 111000,100110,010101 span a dimension-three binary code whose nonzero words have weight>=3. The seven nonzero words form a legal clique. Thus the exact two-erasure row cost is 5 for any graph with an edge and chi<=4, and 6 when 5<=chi<=7. Under one erasure the optimum for any graph with edges is precisely 1+ceil(log2(chi+1)): an even nonzero code gives 2^(k-1)-1 colors, and pairing the words along one hypercube coordinate yields a proper coloring of the host by that many colors (the pair 0,e1 has neither weight>=2).

## 2. Pythagorean triple, and vertex-to-edge cost

In the original graph triple, chi(K5)=5, chi(K3,3)=2, chi(Petersen)=3. Edge-chromatic values are 5,3,4 respectively (K5 and K3,3 by elementary matching capacities/schedule; Petersen is the standard snark and Vizing gives four). Ordinary row counts (vertex,edge) are (3,3), (2,2), (2,3). With one erased row these increase each by one. With two erased rows the exact pairs become (6,6), (5,5), (5,5). Thus the Petersen vertex/edge distinction disappears from the coarse *minimum two-erasure width*, but survives the actual color-bank counts. This is a new marked observable; the archived spectral 3,4,5 identity uses different operators and is unchanged.

## 3. Three old square-sum components, two exact sibling charges

The named first twelve square-sum vertices split into paths of orders 5,4,3:
10--6--3--1--8; 12--4--5--11; 2--7--9.
Remove old gates 13,14,15. At 17 attach at 8, at 18 attach at 7, and transfer the initial 9--16 attachment to 5--20--16 via the verified marked subdivision. Suppressing 20 yields the derived edge 5--16, not a literal square-sum edge. Root the three forests at 17,16,18 respectively and send each old vertex to its parent edge. The resulting line graphs are a path of order 5, a paw (triangle with one pendant vertex), and a triangle. This preserves the old 5,4,3 size profile.

The active 5-bit two-erasure host H=KG(6,2) gives path counts 15*6^(k-1). A triangle has 90 ordered colors, a paw has 90*6=540. Consequently the ratio of actual edge-bank count to old node-bank count is exactly (540/(15*6^3))*(90/(15*6^2))=1/36, whereas the ordinary three-color ratio was 1/4. Each of the two internal attachments adds one sibling constraint; the endpoint-rooted component is lossless. Thus the identical ordered edge and vertex counts conceal a strictly larger robust completion penalty.

## 4. Degree-two Moore cycles, Collatz trees, and labeled tournament flips

On any finite rooted binary tree, adjoin a marked dummy root leaf. The parent-edge bijection from its n original vertices introduces exactly the sibling-clique constraints at vertices with two children. For n>=2 the node bank count into H is 15*6^(n-1); whenever two children are present, the first has 6 choices adjacent to the parent color, but the second has just the unique pair disjoint from both. Hence the edge-bank count is precisely the node count times 6^(-b), where b is the number of two-child nodes. This holds for finite physical inverse Collatz trees (after cutting the trivial cycle and retaining actual branches). The count records actual branching, but neither the coverage of all positive integers nor the existence of arithmetic convergence follows. The dummy-root mark cannot be discarded for the bijection.

For a simple cycle of length ell>=3, the same host count is tr(A_H^ell)=6^ell+5*(-3)^ell+9. Derive the spectrum directly from the pair-label decomposition: on constants eigenvalue 6; on sum-zero label contrast x, the entry x_i+x_j has eigenvalue -3; on the 9-dimensional orthogonal complement the adjacency is +1 (or use the strongly regular parameters of KG(6,2)). Thus the odd-cycle degree-two Moore family has an exact sign correction at every length, even though every cycle has the same minimum robust width. This is a literal infinite odd-cycle observer, not an arithmetic isomorphism to Collatz.

For the labeled tournament single-arc flip cube, there are two classes by parity of the orientation-bit string. This is a bipartite graph and hence needs five rows for a two-erasure bank. However swapping two adjacent labels in a transitive tournament flips one arc while leaving H=1. The parity observer cannot descend through relabeling or the scalar Chan–Pak Hamilton-count read. The graph transport preserves marked adjacency only; it proves no missing-H or spectrum statement.

## Replay and limitations

Enumerate all 32 words, keep popcount>=3, and join if xor popcount>=3. The 16 vertices have degrees (6 repeated 15 times,0), 90 ordered triangles and chromatic number 4 by literal backtracking. These supply the numeric factors above. The edge label capacity assumes a geometric-word bank when applied to Long's residual character criterion; it does not produce those geometric words or prove Long's conjecture.

```js
const pop=x=>x.toString(2).replaceAll("0","").length;
const V=Array.from({length:32},(_,x)=>x).filter(x=>pop(x)>=3);
const E=(x,y)=>pop(x^y)>=3;
let tri=0;for(let x of V)for(let y of V)for(let z of V)if(E(x,y)&&E(y,z)&&E(z,x))tri++;
if(V.length!==16||tri!==90||V.filter(x=>V.filter(y=>E(x,y)).length===6).length!==15)throw Error("host");
function can(k){const C=new Map;function go(i){if(i===V.length)return true;let x=V[i];let used=new Set([...C].filter(([y])=>E(x,y)).map(([y,c])=>c));for(let c=0;c<k;c++)if(!used.has(c)){C.set(x,c);if(go(i+1))return true;C.delete(x)}return false}return go(0)}
if(can(3)||!can(4))throw Error("chromatic");
```

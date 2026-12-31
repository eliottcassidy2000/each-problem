# Alternating-group graph as a regular continuation cover: exact quotient spectrum and geometry (oracle S683b)

[Actual archive commit](https://github.com/eliottcassidy2000/math/commit/2b3bb28c1f3f2c85df6e6f70fc8564c6675082c5) and [source output](https://github.com/eliottcassidy2000/math/blob/2b3bb28c1f3f2c85df6e6f70fc8564c6675082c5/05-knowledge/results/alternating_group_graph_unification_s683b.out). The archive computed an isomorphism AG4 with the cuboctahedron. Here is a structural all-order replacement; the quotient and cover are importantly different chromatic objects.

## Explicit regular quotient
Let AG_n=Cay(A_n, {(0 1 i)^±:2≤i<n}), with right-generator edges. Let D_n have the n(n−1) ordered pairs (a,b), a≠b, as vertices, with undirected edges between (a,b) and either (b,c) or (c,a), c distinct from a,b. For n≥4 the map g↦(g(0),g(1)) is surjective (two leftover positions permit parity adjustment). Each right generator gives exactly one of the 2(n−2) neighbors of this pair, hence the projection is a graph covering of degree (n−2)!/2. The right action of the group fixing 0,1 (isomorphic to A_{n−2}) preserves adjacency by conjugating the generator set, and acts simply transitively on the fibers. The cover is connected: the generators generate A_n, since conjugating by another generator gives arbitrary (0 i j), whose products generate all 3-cycles. Any deck automorphism fixing one vertex fixes all neighbors by the local bijection, and hence the entire connected graph. The deck group is therefore exactly A_{n−2}.

At n=4 the cover is an isomorphism. Regard (a,b) as a directed tetrahedron edge. Each of the eight coherently oriented triangular faces (two orientations for each of four faces) contains three arcs; each arc lies in two such oriented faces. Two distinct faces sharing a directed arc have opposite signs relative to their induced boundary orientation on an oriented tetrahedron. The dual adjacency on the eight oriented faces is the crown graph K4,4 minus a matching: opposite-sign distinct faces share one arc, same face or same sign share none. This is the cube, realized by the two parity shores in {±1}³. The twelve arcs are exactly its edges, and two arcs are adjacent in D4 iff they share one oriented face. Thus D4=AG4 is the line graph of the cube. Its vertices are cube edge midpoints (±1,±1,0) and permutations, scaled by 1/sqrt(2); line-graph adjacency is exactly unit distance. This gives the desired cuboctahedron isomorphism without a black-box graph-isomorphism test.

## Exact quotient spectrum at every n≥3
Write rowSum and colSum for the sums over ordered pairs with specified first or second label. The adjacency operator is
`Af(a,b)=rowSum(b)+colSum(a)−2f(b,a)`.
On symmetric constants the eigenvalue is 2(n−2). On symmetric f=g(a)+g(b), Σg=0, rowSum=(n−2)g and eigenvalue n−4 with multiplicity n−1. On the remaining symmetric zero-row space the operator is −2 times identity; its dimension is n(n−3)/2 (the symmetric row map has full rank n when n≥3). On antisymmetric f=g(a)−g(b), Σg=0, rowSum=n g, colSum=−n g, so eigenvalue −(n−2), multiplicity n−1. The remaining antisymmetric zero-row space has dimension (n−1)(n−2)/2 and eigenvalue +2. These subspaces span, proving the exact spectrum including multiplicities. At n4 this is {4,2³,0³,−2⁵}, as in the archive. At n3 D3 consists of two triangles, and the cover statement is excluded.

## Independent sets and growing chromatic quotient
A set of pairwise nonadjacent arcs can have both an incoming and outgoing arc at vertex a only when they go to the same neighbor b (otherwise a forbidden continuation). This yields an isolated bidirectional two-cycle with no other incident arc. All remaining active vertices are pure sources or sinks. For j bidirectional isolated pairs, the arc count is bounded by
`2j+floor((n−2j)²/4)`.
The maximum over j is attained at an endpoint by convexity on this integer sequence and equals floor(n²/4) for n≥3. The bound is achieved by a balanced one-way cut. For n≥5 equality forces j=0 and a complete balanced one-way cut, so the maximum independent-set count is binom(n,n/2) at even n and 2 binom(n,(n−1)/2) at odd n. Consequently χ(D_n)≥4 for n≥5, despite the known 3-coloring of some nontrivial AG_n covers.

More strongly χ(D_n)=log₂ n+O(log log n). A k-coloring yields each tail a an outgoing color set S_a. If two arcs a→b and b→a do not share a color, any color of a→b cannot occur in S_b, since then a forbidden two-step continuation arises. The reverse direction gives the opposite difference, hence S_a,S_b are incomparable. Therefore comparable signatures force a bidirectional exceptional pair; its color cannot occur on any other incident arc. Every vertex has at most k exceptional neighbors. On any maximal chain of subsets of [k], all vertices whose signatures belong to that chain form an exceptional clique, so at most k+1 such vertices. Average over uniformly random maximal chains: each signature S occurs with probability 1/binom(k,|S|), giving n≤(k+1)binom(k,floor(k/2)). Conversely n≤binom(k,floor(k/2)) allows distinct middle-layer sets S_a; assign color of a→b in S_a minus S_b. Consecutive arcs use different colors because the first arc's color is absent from S_b. The logarithmic claim follows from elementary central binomial estimates. This is a quotient lower bound, not an AG_n lower bound.

For reference exact χ(D3..D7)=3,3,4,4,5: the structural lower bounds plus antichain coloring settle n≤6. The n7 four-color nonexistence was checked by exact DSATUR branching (4,222 recursive calls with color symmetry), while k5 middle subsets suffice. n8 likewise has χ=5 (7,494 four-color calls; also monotonic inclusion of D7). This code is a reproducible finite check, not a general formula:
```js
function dsatur(n,k){
 let V=[];for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b)V.push([a,b]);
 let E=V.map(([a,b])=>V.map(([c,d],i)=>((b===c&&d!==a)||(d===a&&c!==b))?i:-1).filter(i=>i>=0));
 let col=new Int8Array(V.length).fill(-1),calls=0;
 function rec(done,max){
  calls++;if(done===V.length)return true;
  let i=-1,best=-1,deg=-1,mask=0;
  for(let j=0;j<V.length;j++)if(col[j]<0){
   let z=0,d=0;for(let v of E[j]){if(col[v]>=0)z|=1<<col[v];else d++}
   let s=z.toString(2).replace(/0/g,"").length;
   if(s>best||(s===best&&d>deg)){i=j;best=s;deg=d;mask=z}
  }
  for(let c=0;c<=Math.min(k-1,max+1);c++)if(!(mask>>c&1)){
   col[i]=c;if(rec(done+1,Math.max(max,c)))return true;col[i]=-1;
  }
  return false;
 }
 return [rec(0,-1),calls];
}
if(dsatur(7,4)[0]||dsatur(8,4)[0])throw Error("unexpected 4-color");
```

## Integral topology of generator triangles
For n≥4 every D_n edge, two distinct arcs in continuation, lies in exactly one triangle, obtained by closing that directed three-cycle. Every AG_n triangle projects to a triangle by local injectivity and must be a generator triangle (the unique lift of the cycle uses successive powers of a single generator and closes). Thus every edge belongs to exactly one triangular 2-cell. Collapse each triangle along one of its free edges, giving a deformation retract onto a connected graph. Writing V for number of vertices, E=V(n−2), F=E/3, the integral H1 is free of rank
`1+V(2n−7)/3`, 
with higher homology zero. For D4 rank 5, the cube cycle count; D5 rank 21, its cover AG5 rank 61. The covering extends over the filled triangles; degree and Euler characteristic agree. This is concrete triangle-complex topology, not arbitrary tournament path homology.

Three archive lenses: [marked boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [noncommuting gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [Petersen/Farey pair boundary register](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611). The [Fermat finite permutation covers](https://github.com/eliottcassidy2000/each-problem/commit/5f941f142736ed823abe99e895556099c76ac7f5) make an analogous distinction between data read on a quotient and the named cover; here even the chromatic number can change. This result does not prove unrestricted chromatic-plane claims, AG_n coloring for all n, or tournament H_i conjectures.

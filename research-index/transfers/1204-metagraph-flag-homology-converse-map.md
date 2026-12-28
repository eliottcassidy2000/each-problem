# Transfer 1204 — integral flag homology of the flip metagraph and converse surjectivity

Source [Opus S210](https://github.com/eliottcassidy2000/math/commit/99d1bc5fdddca92fd86bac2cc07ca4855d97e9d5) calls G5 a genus-zero spherical triangulation. The single-arc flip graph does have 12 vertices and 30 edges, but its graph and its flag complex must not be identified with an icosahedron. Riemann's recent map-graph obstruction [proof](https://github.com/eliottcassidy2000/each-problem/commit/778593044ba4ca73a05e5002f9aa68a8b127b5af) already excludes planarity by a K3,3 subgraph. We now compute integral homology of the entire clique (flag) complex at orders through seven, and prove an all-order statement for the folding map.

## Theorem: folding is surjective on H1, integrally

Let X_n be the flag complex on the simple graph of unlabeled tournaments on n vertices, with distinct classes joined iff some single arc reversal joins them. Let Y_n be the analogous graph flag complex after identifying converses. These are not the cubical orbit complex, the adjacent-size deletion complex, or the GLMY path complex. The graph orbit map is simplicial, allowing collapsed edges.

Every graph walk in Y_n lifts one edge at a time from any chosen lift of its starting vertex: if an edge downstairs is represented by x→y, apply the identity or converse to align x with the current lift. A closed walk based at the transitive class lifts to a closed walk, because that class is fixed under converse. Both graphs are connected (single-bit flips connect the labeled cube). The edge-path loop generators therefore map surjectively, and quotienting by triangle relations preserves this conclusion. In fact π1(X_n)→π1(Y_n) is surjective. Consequently H1(X_n;Z)→H1(Y_n;Z) is onto, in every order. No assertion about higher homology or free group structure is implied.

## Exact integral census

Each row below gives the f-vector (nonempty simplex counts), unreduced Betti numbers, boundary ranks and unit-pivot replay diagnostics. All remaining matrices are zero, so every nonzero Smith factor is 1. In particular no torsion occurs in these orders.

```json
[
 {
  "n": 5,
  "fold": false,
  "f": [
   12,
   30,
   21,
   4
  ],
  "betti": [
   1,
   2,
   0,
   0
  ],
  "ranks": [
   11,
   17,
   4
  ],
  "remainder": [
   0,
   0,
   0
  ],
  "max": [
   1,
   1,
   1
  ]
 },
 {
  "n": 5,
  "fold": true,
  "f": [
   10,
   21,
   12,
   2
  ],
  "betti": [
   1,
   2,
   0,
   0
  ],
  "ranks": [
   9,
   10,
   2
  ],
  "remainder": [
   0,
   0,
   0
  ],
  "max": [
   1,
   1,
   1
  ]
 },
 {
  "n": 6,
  "fold": false,
  "f": [
   56,
   290,
   248,
   27
  ],
  "betti": [
   1,
   37,
   23,
   0
  ],
  "ranks": [
   55,
   198,
   27
  ],
  "remainder": [
   0,
   0,
   0
  ],
  "max": [
   1,
   2,
   1
  ]
 },
 {
  "n": 6,
  "fold": true,
  "f": [
   34,
   143,
   139,
   38,
   1
  ],
  "betti": [
   1,
   15,
   7,
   0,
   0
  ],
  "ranks": [
   33,
   95,
   37,
   1
  ],
  "remainder": [
   0,
   0,
   0,
   0
  ],
  "max": [
   1,
   2,
   1,
   1
  ]
 },
 {
  "n": 7,
  "fold": false,
  "f": [
   456,
   4086,
   1986,
   114
  ],
  "betti": [
   1,
   1821,
   62,
   0
  ],
  "ranks": [
   455,
   1810,
   114
  ],
  "remainder": [
   0,
   0,
   0
  ],
  "max": [
   1,
   2,
   1
  ]
 },
 {
  "n": 7,
  "fold": true,
  "f": [
   272,
   2123,
   1159,
   83
  ],
  "betti": [
   1,
   815,
   39,
   0
  ],
  "ranks": [
   271,
   1037,
   83
  ],
  "remainder": [
   0,
   0,
   0
  ],
  "max": [
   1,
   2,
   1
  ]
 }
]
```

At n=3,4 both complexes dismantle to one vertex. At n=5 neither complex is homologically spherical: both have H1=Z² and H2=0. Thus the converse fold induces an integral isomorphism on H1 by the theorem. At n=6 the H1 kernel is Z^22, and at n=7 it is Z^1006; images are primitive because they are the whole target. The second Betti ranks at six are 23→7, at seven 62→39; this records ranks only, not the map. Euler characteristic at order five unmerged is 12−30+21−4=−1 rather than 2. The 21 triangles include faces of four tetrahedra; treating all triangles as a sphere's faces is invalid.

## Replay

Enumerate all possible arc masks with lexicographic upper-arc index (i,j), i<j. Act by each vertex permutation, permuting edge positions and complementing an edge bit iff endpoints reverse order. Mark every mask in the orbit of the least unassigned representative with the same class number. For Y additionally mark its full bit complement. One-arc XOR neighbors of each rep give its exact quotient adjacency (discard loops). Counts agree with the known class bank at n=3–7. Enumerate cliques by increasing vertex order, recursively retaining common neighbors. For each k-site clique column use boundary coefficients (−1)^i on the clique obtained by removing its ith vertex. The following complete unit-pivot Smith replay accepts the clique list F indexed by cardinality; F[1] is the vertex list. Column subtraction clears the pivot row, and pivot-column deletion discards an isolated unit summand (the other entries of that column may be cleared by row operations which do not affect other columns). If a nonzero residual lacks unit pivots, do not claim torsion-free.

```js
function unitSmith(F){
 let out=[];
 for(let k=2;k<F.length;k++){
  let ix=new Map(F[k-1].map((s,i)=>[s.join(),i]));
  let cols=F[k].map(s=>new Map(s.map((_,j)=>[
    ix.get(s.filter((_,i)=>i!==j).join()),j%2?-1:1])));
  let rows=F[k-1].map(()=>new Set);
  cols.forEach((c,i)=>{for(let r of c.keys())rows[r].add(i)});
  let rank=0,max=1;
  while(true){
   let r=-1,c=-1,best=Infinity;
   for(let i=0;i<rows.length;i++)if(rows[i].size&&rows[i].size<best){
    for(let j of rows[i])if(Math.abs(cols[j].get(i))===1){r=i;c=j;best=rows[i].size;break}
    if(best===1)break;
   }
   if(c<0)break;
   let pc=cols[c],pv=pc.get(r);
   for(let j of Array.from(rows[r]))if(j!==c){
    let q=cols[j],s=q.get(r)/pv;
    for(let[i,v]of pc){let val=(q.get(i)??0)-s*v;
     if(val){q.set(i,val);rows[i].add(j);max=Math.max(max,Math.abs(val))}
     else{q.delete(i);rows[i].delete(j)}
    }
   }
   for(let i of pc.keys())rows[i].delete(c);
   pc.clear();rank++;
  }
  out.push({rank,remainder:cols.reduce((a,c)=>a+c.size,0),max});
 }
 return out;
}
```

As a separate check we appended images of all source fundamental graph cycles (relative to a BFS spanning tree) to target triangle boundary columns. Unit-pivot ranks at n5,6,7 were 12,110,1852, respectively, so the additional ranks 2,15,815 agree with the surjectivity theorem integrally.

## Cross-index

- [S97 Platonic f-vector analogy](https://github.com/eliottcassidy2000/math/commit/be56329bf5f0c40d58d9f26bc278c69c8ad0d95c): V,E agree, but integral flag homology separates the actual topological carriers.
- [S313 root-system/chromatic synthesis](https://github.com/eliottcassidy2000/math/commit/cfd3a7df117c178ddc9b3e2651ef8c7d887fdc6a): a graph is not automatically a Coxeter complex; clique incidence needs its own computation.
- [Signed adjacent-size converse homology](https://github.com/eliottcassidy2000/math/commit/e103339711d38dc9246272ac8680251a26fdc1c6) has a genuine characteristic-two effect; the *fixed-order flag complexes* here have integral free low-order homology and an all-characteristic H1 onto map. These are distinct chain models.

The next open test is whether the integral H2 map is also onto in these banks, and whether some larger order has torsion. This is not an all-order topological classification.

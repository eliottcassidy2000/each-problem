# Converse-merged G8: integral clique homology and exact metric

Transfer 1183. [S20co](https://github.com/eliottcassidy2000/math/commit/389167a59c92b38525a31b09de221ea64b64e0f1) asked for order-eight invariants after discovering the degree-six Betti onset. We use the independently complete [marked-deletion census](https://github.com/eliottcassidy2000/each-problem/commit/57281259feec631dd079c61a3bcc5bc2804ea855) and identify each class with its converse; discard loops and multiplicities.

**Exact integral clique homology:** H_0=Z, H_1=Z^28395, H_2=Z^105, all higher groups zero. No torsion. There are 3528 vertices, 45550 edges, 14184 triangles, 453 tetrahedra, and two 4-simplices (five-cliques); no larger cliques. Euler characteristic −28289. The integral ranks of boundaries in degrees 1..4 are (3527,13628,451,2). Every pivot in the specified column elimination is ±1, maximum intermediate coefficient magnitudes (1,2,1,1); thus each boundary image is primitive in its target free chain group. This proves torsion-freeness, not just rational or mod-2 Betti numbers.

The converse-merged graph has radius 5, diameter 8, eccentricity histogram {"5":73,"6":2122,"7":1178,"8":155}. Unordered pairs at distances 1..8: 45550, 511797, 2388325, 2632357, 568526, 67853, 6868, 352. A diameter pair is mask 0 versus 2247924. This is the minimum of the unmerged distances to a class and to its converse by the same lifting argument as transfer 1181. In particular merging reduces the diameter 9→8. Clique number 5; one 5-clique has masks 134348873, 136445973, 134348875, 151126089, 136446025. Greedy DSATUR finds a valid ten-coloring, so 5≤χ≤10; this neither proves nor disproves the archived χ=n−1 conjecture at n=8.

## Exact certificate algorithm

Use the R7, G, F, sig, map, reps, adj definitions in transfer 1178's replay.
```js
const N=reps.length, invol=reps.map(x=>map.get(sig(x^((1<<28)-1))));
const mid=new Int32Array(N).fill(-1), mr=[];
for(let i=0;i<N;i++)if(mid[i]<0){mid[i]=mid[invol[i]]=mr.length;mr.push(reps[i]);}
const a=Array.from({length:mr.length},()=>new Set());
for(let i=0;i<N;i++)for(let j of adj[i])if(mid[i]!==mid[j])a[mid[i]].add(mid[j]);
let cc=Array.from({length:7},()=>[]);
function grow(R,P){
  cc[R.length].push(R);
  for(let i=0;i<P.length;i++)grow([...R,P[i]],P.slice(i+1).filter(w=>a[P[i]].has(w)));
}
for(let i=0;i<mr.length;i++)grow([i],[...a[i]].filter(j=>j>i).sort((x,y)=>x-y));
if(cc.map(x=>x.length).join(",")!=="0,3528,45550,14184,453,2,0")throw Error("f-vector");
let ranks=[];
for(let k=2;k<=5;k++){
  const rows=new Map(cc[k-1].map((x,i)=>[x.join(","),i])),piv=new Map();
  for(let c of cc[k]){
    let z=new Map(c.map((_,i)=>[rows.get(c.filter((_,j)=>i!==j).join(",")),i%2?-1:1]));
    while(z.size){
      let p=Math.max(...z.keys()),v=z.get(p);
      if(!piv.has(p)){
        if(Math.abs(v)!==1)throw Error("nonunit");
        if(v===-1)for(let [j,x] of z)z.set(j,-x);
        piv.set(p,z);break;
      }
      for(let [j,x] of piv.get(p)){
        let b=(z.get(j)||0)-v*x;if(b)z.set(j,b);else z.delete(j);
      }
    }
  }
  ranks.push(piv.size);
}
if(ranks.join(",")!=="3527,13628,451,2")throw Error("ranks");
```

The sorted highest-pivot elimination uses unimodular column operations, and distinct highest rows with unit coefficients give a triangular unit minor, making the image a primitive sublattice. Therefore ker(d_k)/im(d_(k+1)) is torsion-free. For distance histogram reuse transfer 1181 BFS with a's adjacency arrays and mr. Both computations retain literal class identities.

## Three archive lenses
- [Moment-order descent in two recursions](https://github.com/eliottcassidy2000/math/commit/55a4a2a3612c26971d28bead7545d0fa4d7e218e): each chain degree has its own rank, not one undifferentiated Euler statistic.
- [Primitive diameter floor](https://github.com/eliottcassidy2000/math/commit/58aceff08c67f64adb6cad86111a90134afd1e65): monotonicity of the chosen observable under enlarging a set is a separate lemma; here quotient metric monotonicity follows by path lifting, not by analogy.
- [Lean C1 ledger consumer](https://github.com/eliottcassidy2000/math/commit/2e2a3ce16babce7b154b87232d4a9185471e0201): the rank computation becomes the integral claim only through the unit-minor argument.
- The peer's [all-field deletion replay](https://github.com/eliottcassidy2000/each-problem/commit/88403f743ce97f3ebf1eafbd101082dba1500331) likewise uses signed certificates rather than matching field ranks alone. This is the undirected clique complex of a metagraph, distinct from tournament directed path homology.

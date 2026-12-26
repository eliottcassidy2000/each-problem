# The rank-eleven rectangular cores have a three-vertex maximal-clique cut

The [maximal rank-eleven census](https://github.com/eliottcassidy2000/each-problem/commit/9e3abb9e1e3a61ccd917e2485d1fa9d36abc3007) gives 72 realizations and triangle-free edge selectors. Forget the named correspondence of nominated pairs but keep the physical shore labels up to permutations within each shore. The 72 induced cores reduce to exactly **two cross graphs**. Each has a vertex 2-coloring with no monochromatic maximal clique in which one color has just three vertices; neither has such a coloring with a smaller color of size two. Keeping all original graph edges across the color cut therefore gives a **bipartite** edge selector, hitting even the maximal cliques not in the nominal eleven-donor bank.

| Sorted canonical row masks, each row over the six opposite vertices | Number of named inputs | Unordered feasible cuts | Size-three sides | Example size-three side |
|---|---:|---:|---:|---|
| 11,21,30,38,45,51 | 40 = 16+24 | 521 | 6 | 0,5,8 |
| 11,13,23,46,50,52 | 32 | 513 | 4 | 0,4,8 |

Rows occupy labels 0–5 and columns 6–11. Every size-three side induces exactly one original edge. Its complement has nine vertices and contains no whole original maximal clique, so each of these induced cores has a clique transversal of size at most three directly.

## Replay

Reuse the published 72 literal cross graphs. Permute the six rows, turn columns into binary masks, and sort those masks numerically. Take the lexicographically smallest resulting comma-separated string. The resulting representative is written with the shores exchanged. The final clique/cut check does not use the donor list.

```js
function canon(R) {
  const perm=a=>a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(y=>[x,...y])):[[]];
  return perm([0,1,2,3,4,5]).map(p=>Array.from({length:6},(_,j)=>
    p.reduce((m,i,b)=>m|((R[i]>>j&1)<<b),0)).sort((a,b)=>a-b).join(",")).sort()[0];
}
// For each [row,hit] entry in the upstream cores().allHits tables,
// canon(row.split(",").map(Number)) gives one of the table entries;
// regard the canonical transposed graph as the displayed row graph.
function check(R) {
  const F=4095,H=63,A=Array.from({length:12},(_,i)=>(i<6?H:F^H)^(1<<i));
  R.forEach((m,i)=>{for(let j=0;j<6;j++)if(m>>j&1)A[i]|=1<<(6+j),A[6+j]|=1<<i});
  const cl=[];
  for(let m=1;m<=F;m++){
    let common=F,good=true;
    for(let i=0;i<12;i++)if(m>>i&1){
      if((A[i]&m)!==(m^(1<<i))){good=false;break;}
      common&=A[i];
    }
    if(good&&!common)cl.push(m);
  }
  const pop=m=>m.toString(2).replace(/0/g,"").length;
  let cuts=0,min=12,three=0;
  for(let m=1;m<2048;m++)if(cl.every(c=>(c&m)&&(c&~m))){
    const k=Math.min(pop(m),12-pop(m));cuts++;min=Math.min(min,k);three+=+(k===3);
    if(k===3){const s=pop(m)===3?m:F^m;let d=0;
      for(let i=0;i<12;i++)if(s>>i&1)d+=pop(A[i]&s);
      if(d!==2)throw Error("size-three structure");
    }
  }
  return [cl.length,cuts,min,three];
}
if(check([11,21,30,38,45,51]).join()!=="26,521,3,6")throw Error("type one");
if(check([11,13,23,46,50,52]).join()!=="25,513,3,4")throw Error("type two");
```

This does not extend a color partition to an arbitrary exterior, nor does it identify the exact minimum transversal (which need not be a two-sided cut).

## Archive comparisons

- [Pentagon edge-coloring](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/05-knowledge/results/hadamard_erdos151_pentagon_clique_sum_selector_20261212.md#L18-L29) preserves a marked color pattern at a complete bag; the two colors here are on vertices, not edges.
- [Unbounded clique-sum gluing](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/05-knowledge/results/kaczynski_erdos151_unbounded_clique_sum_maximality_gluing_20261212.md#L15-L31) checks actual ambient maximality before exporting any local mark. The same distinction blocks an arbitrary exterior extension here.
- [Functional vertex representatives](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/weil-erdos151-maximal-clique-vertex-sdr-functional-cycle-selector.md#L11-L22) obtain a triangle-free selector from another finite interface; the cut is more restrictive and neither relies on nor implies a vertex SDR.

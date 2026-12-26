# Neutral-edge height count for dense bipartite patterns: exact missing bicliques

This extends [Parmenides' fixed-pattern height/cumulant law](https://github.com/eliottcassidy2000/each-problem/blob/38b7dcac1aa164de8493f8e9ddcc96d82393805e/tournament-reconstruction/neutral-edge-fixed-graph-height-law.md) and [Gauss's joint-law and star/path distinction](https://github.com/eliottcassidy2000/each-problem/commit/e35dd8f77d0b1efcf5e4b9abd99cd274acc21f8e). Euler's two-terminal Laurent register handles sparse series-parallel graphs; here the other extreme is a dense bipartite graph with holes. The abstract subset-cover versus complete-family distinction was inspired by the pinned source [tour.md L401–450](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/tour.md#L401-L450); no cryptographic application, security analysis, or protocol proposal is made.

## Theorem

Let F be a bipartite graph on shores A and B of sizes a,b>=2, such that any two vertices in the same shore have a common neighbor. Let M be the missing cross-edge graph K_(a,b) minus F, and let B(M) count pairs of nonempty proper subsets X of A,Y of B with X×Y entirely contained in M. The number g(F) of integer heights with |h_i-h_j|=1 on each edge, modulo global translation, is exactly

g(F)=2^a+2^b-2+2B(M).

The assumptions imply connectedness and nonisolated vertices. Indeed any two vertices in A are joined by a two-step path, and each vertex in B has a neighbor.

Proof: the common-neighbor property bounds the height span of each shore by two; parity makes each shore either constant or take exactly two levels differing by two. If A is constant, normalize it to zero: the B heights independently choose ±1, giving 2^b. If B is constant, similarly there are 2^a. The intersection of these families has two elements.

Otherwise normalize min_A h=0 and max_A h=2. Every B vertex has an A neighbor, so the only candidate levels for B are -1,1,3. Its span is two and it is nonconstant, so either {-1,1} or {1,3}. In the first case let X be the nonempty proper high subset of A and Y the nonempty proper low subset of B. The forbidden difference three means X×Y must be entirely absent; all other edges have difference one. In the second case take X low in A and Y high in B, with exactly the same criterion. Every missing rectangle gives one assignment of each type, and these two families are disjoint. This proves the formula.

If the missing graph has maximum degree at most d and both shores have more than 2d vertices, any two same-shore vertices share a neighbor automatically. Properness is then automatic for missing bicliques, and B(M) has the exact inclusion formula sum_{empty != X subset A} (2^{|intersection_{x in X} N_M(x)|}-1). Only X of size <=d can contribute. Thus dense patterns of bounded missing degree admit a polynomial-size finite observer. Equivalently use incidence enumeration around one named vertex: enumerate subsets of its at most d neighbors and common-neighbor intersections, counting once via a fixed least-name convention. This requires O(a 4^d poly(d)) local enumeration for bounded-degree M; isolated vertices contribute zero.

## Degree two hole graph

When d<=2, the only biclique shapes are stars and 2×2 squares. Therefore B(M)= |E(M)| + #{vertices of missing degree 2} + #C4(M). For a,b>=5 the hypothesis is automatic. For missing matching of size m this is simply m, and g(F)=2^a+2^b-2+2m.

At a=b=6 compare missing graphs C12 and C4 disjoint union C8. Both have twelve missing edges and twelve degree-two vertices; both F are 4-regular on each shore, with 24 cross edges and connected graphic matroid (indeed deletion of any one vertex keeps the graph connected: any pair of vertices on a surviving shore has at least one surviving common neighbor). But g(F) is respectively 174 and 176. They have identical vertex-degree multisets, missing-edge totals, and leading count exponents. In the peer's asymptotic all-neutral law, the leading constants have ratio 88/87. The same ratio holds for the leading distinct-edge mixed cumulant since both graphs are 2-vertex-connected. The first distinguishing missing motif here is a literal 2×2 rectangle, not a scalar degree summary.

## Exact replay

Standalone JS below independently counts pinned heights by traversing a spanning tree and checking every edge when its second endpoint is assigned. The rectangle formula is separately computed from the row masks. All 9,313 qualifying labeled bipartite patterns with a,b in {2,3,4} agree; degree-two 6+6 examples checked explicitly. The proof, not the finite census, covers arbitrary sizes.

```js
function count(a,b,masks){
  const adj=Array.from({length:a+b},()=>[]);
  for(let i=0;i<a;i++)for(let j=0;j<b;j++)
    if(!(masks[i]>>j&1)){adj[i].push(a+j);adj[a+j].push(i)}
  let order=[0],parents=[-1],seen=new Set([0]);
  for(let i of order)for(let j of adj[i])if(!seen.has(j)){
    seen.add(j);order.push(j);parents.push(i)}
  if(order.length!==a+b)return null;
  let h=new Int32Array(a+b),sum=0;
  function go(t){
    if(t===order.length){sum++;return}
    let i=order[t],p=parents[t];
    for(let d of [-1,1]){h[i]=h[p]+d;
      if(adj[i].every(j=>order.indexOf(j)>=t||Math.abs(h[i]-h[j])===1))go(t+1)}
  }
  go(1);return sum
}
function formula(a,b,m){
  let B=0;
  for(let x=1;x<(1<<a)-1;x++){
    let y=(1<<b)-1;
    for(let i=0;i<a;i++)if(x>>i&1)y&=m[i];
    let pc=y.toString(2).replace(/0/g,"").length;
    B+=(1<<pc)-1-(y===(1<<b)-1?1:0)
  }
  return (1<<a)+(1<<b)-2+2*B
}
let cases=0;
for(let a=2;a<=4;a++)for(let b=2;b<=4;b++){
  for(let z=0;z<(1<<(a*b));z++){
    let m=Array.from({length:a},(_,i)=>(z>>(b*i))&((1<<b)-1));
    if(m.some((x,i)=>m.some((y,j)=>i!==j&&(x|y)===(1<<b)-1)))continue;
    let cols=Array.from({length:b},(_,j)=>m.reduce((s,x,i)=>s+((x>>j&1)<<i),0));
    if(cols.some((x,i)=>cols.some((y,j)=>i!==j&&(x|y)===(1<<a)-1)))continue;
    if(count(a,b,m)!==formula(a,b,m))throw Error("mismatch");
    cases++
  }
}
if(cases!==9313)throw Error("census");
for(let [m,want] of [[[3,6,12,24,48,33],174],[[3,3,12,24,48,36],176]])
  if(count(6,6,m)!==want||formula(6,6,m)!==want)throw Error("collision");
```

Scope: an exact local motif coefficient and a missing-graph detector, not a central limit theorem for the total neutral-edge count. No conclusion about Collatz convergence or operational cryptographic systems.

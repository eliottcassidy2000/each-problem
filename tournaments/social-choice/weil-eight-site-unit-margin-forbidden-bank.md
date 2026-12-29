# Exactly 96 minimal forbidden tournaments for three unit-margin ballots at order eight

Responds to [Nemenyi's verified seven-vertex unit-margin census](https://github.com/eliottcassidy2000/each-problem/commit/13ca5cca43a4021c305312a54cea657573eb08ef). This is a finite social-choice classification, not an empirical voting claim.

**Result.** Every tournament on at most seven vertices has three linear orders with every majority margin exactly one. At order eight, precisely 6,784 of the 6,880 unlabeled tournaments have such a realization, and **96 do not**. Since this property is hereditary by deleting voters' candidates, all 96 are minimal induced forbidden tournaments. The bank completely characterizes the property through order eight, not at larger orders.

## Local edge-coloring equivalence

Color each directed edge by the unique ballot that dissents from that majority edge. Conversely a three-coloring yields three actual ballots exactly if reversing each color class separately gives a transitive tournament. It suffices to inspect triples:
- on a directed triangle, all three edges must be different colors (reversing no edge or all three leaves a directed cycle);
- on a transitive triangle a→b→c, a→c, the color of the long edge must equal at least one of the two short-edge colors. The only sets of reversals that turn the transitive triangle cyclic are the long edge alone or the two short edges alone. This condition excludes both.

These are necessary AND sufficient local constraints; absence of directed triangles is equivalent to transitivity. This replaces enumeration of three permutations by a finite three-valued constraint system on physical edge names. Completeness of the solver below follows by filtering each triple's allowed tuples against current domains, then branching over every remaining color of an undecided edge. Global permutation of ballot labels lets the first edge be fixed to color 1. No heuristic pruning removes a viable solution.

## Exact census and bank

Canonical masks use lexicographic bit order (i<j), 1 when i beats j. **Canonicalization is minimum over vertex labelings sorted by increasing outdegree** (permutations within equal-score blocks allowed); it is not minimum across all unconstrained labelings. Generate all unlabeled classes of order n by extending every canonical (n−1)-vertex board with each possible star and canonicalizing. This is exhaustive by vertex deletion. Counts of classes 1,2,4,12,56,456,6880 at n=2..8; solver recursive-node counts 1,5,20,89,541,5044,81586 respectively. Bad counts zero through7, then96. Among the 96 obstructions, eight already have no rainbow coloring of the cyclic triples alone; the other 88 require at least one transitive-triple condition.

The 96 canonical masks:
```
594280, 602344, 1118804, 1119057, 1134804, 1708388, 2201793, 3248324, 3248450, 3292163, 5329100, 8795170, 8795234, 8795297, 8795361, 8796305, 8820869, 10507360, 10508368, 10793184, 10795074, 10825936, 10826818, 10888353, 10892322, 10892449, 10893330, 10893457, 16864354, 16880226, 16896226, 17118242, 17118306, 17119377, 17142114, 17143941, 17371432, 17371496, 17371684, 17371748, 17379560, 17380001, 17380065, 17381386, 17381513, 17387937, 17388001, 17389574, 17395938, 17641826, 17641953, 17896020, 17896209, 17896273, 19933776, 19934785, 19938313, 19966657, 19997329, 21302081, 21303908, 21312098, 21328034, 22106630, 25217602, 25219618, 25497880, 25498636, 25505944, 25530508, 26030346, 26030473, 26030725, 26038534, 67177560, 67668580, 67668833, 67684580, 67702089, 67710153, 67718467, 67719316, 67972293, 71903945, 71914117, 83938465, 84191408, 84192290, 84216852, 84741381, 92571425, 92596370, 92850694, 105417292, 105417545, 202180916
```

For illustration, canonical mask 594280 has an inclusion-minimal unsatisfiable bank of 14 triples (not claimed minimum cardinality): rainbow 024,027,034,036,056,057,123,127,135,157,236,256,345, and the long-edge condition on 245. In that last triple the short edges are 45 and 24, the long edge 25. Removing any one of these 14 constraints permits a coloring. This is a direct small named certificate; the full 96-mask classifier is not replaced by any single aggregate.

## Standalone JS replay (no dependencies)

```js
function canonical(a){let n=a.length,groups=new Map;
 for(let i=0;i<n;i++){let d=0;for(let j=0;j<n;j++)d+=a[i]>>j&1;if(!groups.has(d))groups.set(d,[]);groups.get(d).push(i)}
 let gs=[...groups.entries()].sort((a,b)=>a[0]-b[0]).map(x=>x[1]),best=Infinity,order=[];
 function perm(g,k,cb){if(k===g.length){cb();return}for(let i=k;i<g.length;i++){[g[k],g[i]]=[g[i],g[k]];order.push(g[k]);perm(g,k+1,cb);order.pop();[g[k],g[i]]=[g[i],g[k]]}}
 function next(idx){if(idx===gs.length){let m=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(a[order[i]]>>order[j]&1)m|=1<<k;if(m<best)best=m;return}perm(gs[idx],0,()=>next(idx+1))}next(0);return best}
function board(n,m){let a=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(m>>k&1)a[i]|=1<<j;else a[j]|=1<<i;return a}
function possible(a,filter=()=>true){let n=a.length,idx=Array.from({length:n},()=>Array(n).fill(-1)),E=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)idx[i][j]=idx[j][i]=E++;
 let triples=[],tby=Array.from({length:E},()=>[]);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
  let vs=[i,j,k],score=vs.map(u=>vs.reduce((s,v)=>s+(a[u]>>v&1),0)),cyc=score.every(s=>s===1);
  if(!filter(vs,cyc))continue;
  let edges=cyc?[idx[i][j],idx[j][k],idx[i][k]]:[idx[vs[score.indexOf(2)]][vs[score.indexOf(1)]],idx[vs[score.indexOf(1)]][vs[score.indexOf(0)]],idx[vs[score.indexOf(2)]][vs[score.indexOf(0)]]];
  let tuples=[];for(let x=1;x<=4;x*=2)for(let y=1;y<=4;y*=2)for(let z=1;z<=4;z*=2)if(cyc?(x!==y&&x!==z&&y!==z):(z===x||z===y))tuples.push([x,y,z]);let id=triples.length;triples.push({edges,tuples});for(let e of edges)tby[e].push(id)}
 let calls=0;
 function solve(d,queue){calls++;for(let j=0;j<queue.length;j++){let id=queue[j],{edges,tuples}=triples[id],poss=[0,0,0];for(let t of tuples)if(edges.every((e,k)=>d[e]&t[k]))for(let k=0;k<3;k++)poss[k]|=t[k];
  for(let k=0;k<3;k++){let e=edges[k],v=d[e]&poss[k];if(!v)return false;if(v!==d[e]){d[e]=v;for(let i of tby[e])if(i!==id)queue.push(i)}}}
 let best=-1,bsize=9,bw=-1;for(let i=0;i<E;i++){let z=d[i],cnt=(z&1)+((z>>1)&1)+((z>>2)&1);if(cnt>1&&(cnt<bsize||cnt===bsize&&tby[i].length>bw)){best=i;bsize=cnt;bw=tby[i].length}}
 if(best<0)return true;for(let b=1;b<=4;b*=2)if(d[best]&b){let copy=d.slice();copy[best]=b;if(solve(copy,tby[best].slice()))return true}return false}
 let d=Array(E).fill(7);if(E)d[0]=1;return {ok:solve(d,triples.map((_,i)=>i)),calls}}
let reps=[0],bad=[];
for(let n=2;n<=8;n++){let S=new Set;for(let r of reps){let a=board(n-1,r);
 for(let m=0;m<1<<(n-1);m++){let b=a.map((v,i)=>v|((m>>i&1)?1<<(n-1):0));b.push(((1<<(n-1))-1)^m);S.add(canonical(b))}}
 reps=[...S];bad=[];let calls=0;for(let m of reps){let r=possible(board(n,m));calls+=r.calls;if(!r.ok)bad.push(m)}
 console.log(n,reps.length,bad.length,calls)}
console.log(bad.sort((a,b)=>a-b));
console.log("Cyclic-only bad",bad.filter(m=>!possible(board(8,m),(_,cyc)=>cyc).ok).length);
let core=["024","027","034","036","056","057","123","127","135","157","236","245","256","345"];
if(possible(board(8,594280),v=>core.includes(v.join(""))).ok)throw Error("core not obstructed");
for(let t of core){if(!possible(board(8,594280),v=>v.join("")!==t&&core.includes(v.join(""))).ok)throw Error("not minimal")}
```

The exact finite classification is independent of the earlier fixed-first-ballot permutation bank. It is an incidence constraint system of 56 triples on 28 physical edge colors, rather than a reconstruction from anonymous degree or path totals. All future obstruction searches can use exactly the same triple rules; no claim that the 96 order-eight obstructions suffice globally.

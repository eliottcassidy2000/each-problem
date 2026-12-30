# Transfer 519 — top-grade blue detours have an intrinsic terminal-sink obstruction

Source [opus S20](https://github.com/eliottcassidy2000/math/commit/11329b44e84dd72ab75de637badbc0fa9fa3a02e) correctly retracts a repeated fixed-set fold and the even SC=A000568(n−1) guess. This session extends the distinct half-tiling class-count relationship in [Gauss's newly proved height theorem](https://github.com/eliottcassidy2000/each-problem/commit/24d628a44fbc98c5c71bf6197ce820ab508969fc), using our [exact global blue metric](https://github.com/eliottcassidy2000/each-problem/commit/bdee49a6c2bad0e455e197d21f1ce7c34e8e8766). The new recursion is on a real restricted detour graph, not a fictitious repeat of the reflection fold.

## Two-step top transitions
Write n=2m+1. In Gauss's normalization a_i beats its anti-involution mate b_i. The maximum H=m² means every a beats every b and every a beats the fixed root. These top classes are parametrized by an arbitrary ordinary tournament U on the a-shore. A blue edge is a reversal of a J-symmetric Hamilton path up to converse. To leave the top layer the left half of that path must end at an a-site (only these beat the root). Since no b beats any a, the entire left half consists of a-sites in a directed Hamilton path P in U. The move reverses P within U and changes just the root-facing bit at the last vertex j of P; cross-pair bits remain complete. To go back up immediately requires starting at b and ending at b_j (the only b that now beats the root); since no b→a, the entire left half consists of b-sites. Such a b-path is the reverse mirror of a directed path Q in U' (the result of reversing P), with Q starting at j. The second move reverses Q and repairs the sole missing root-facing bit.

Thus the top-band graph (allowing height drop at most 1) restricted to its top vertices is EXACTLY the ordinary tournament class graph of two consecutive Hamilton path reversals P,Q with end(P)=start(Q). Call it D_m. Each edge corresponds to two blue steps. No triangle-count approximation or arbitrary Hamilton path pair is allowed.

## Intrinsic obstruction, all orders
Suppose U has a sink s (a vertex of outdegree zero). Every Hamilton P must end at s. In U'=reverse_path(U,P), s has precisely one out-neighbor, the penultimate vertex p of P. Any Q starting at s must take s→p first. Reversing Q restores the edge p→s, with every other edge incident to s unchanged from U. Thus the output again has the same sink. Delete that sink: P without its last vertex and Q without its first vertex form exactly the defining two-path move of D_(m−1), with common marked endpoint p. Conversely every such move on m−1 vertices lifts by appending the sink to P and prepending it to Q. Since D_m is undirected (reverse the two path reversals to invert), no sinkless tournament can move to one with a sink. The sink-containing induced graph is isomorphic to D_(m−1), isolated from the sinkless induced graph.

Iterate: the length of the terminal transitive chain of singleton sinks (strip the unique sink repeatedly) is invariant under every sequence of top-band detours. Transitive U is isolated in D_m for every m≥2; all paths to another top class must dip at least TWO grades below the maximum. This is the precise reason one-grade detours cannot suffice, not a failure of Gauss's H law.

## Exact component census
For m=2,...,7, exhaust every U class and its actual P,Q paths. The sinkless block is connected at each m=3,...,7; its component sizes 1,2,8,44,400 are the consecutive differences A000568(m)−A000568(m−1). The full components split exactly by terminal sink-chain length (including transitive singleton), via the all-order recursion above. The all-order connectivity of the sinkless block is still only a proposed continuation.

```json
[{"m":2,"V":1,"paths":1,"edges":0,"components":[1],"diam":0,"rad":0,"trans":0,"hist":{}},{"m":3,"V":2,"paths":4,"edges":0,"components":[1,1],"diam":0,"rad":0,"trans":0,"hist":{"-1":1}},{"m":4,"V":4,"paths":18,"edges":1,"components":[1,2,1],"diam":1,"rad":0,"trans":0,"hist":{"1":1,"-1":5}},{"m":5,"V":12,"paths":262,"edges":19,"components":[1,8,2,1],"diam":3,"rad":0,"trans":0,"hist":{"1":19,"2":9,"3":1,"-1":37}},{"m":6,"V":56,"paths":7724,"edges":513,"components":[1,44,8,2,1],"diam":4,"rad":0,"trans":0,"hist":{"1":513,"2":393,"3":67,"4":2,"-1":565}},{"m":7,"V":456,"paths":621716,"edges":33324,"components":[1,400,44,8,2,1],"diam":6,"rad":0,"trans":0,"hist":{"1":33324,"2":36345,"3":9340,"4":1554,"5":194,"6":18,"-1":22965}}]
```
The diameter fields refer to the maximum FINITE distance across separate components, not a connected graph diameter. Each unit corresponds to two actual blue moves. m=7 has a 400-class sinkless component and 33,324 edges overall; 22,965 pairs are disconnected in this restricted top-band graph. It does NOT follow that the full blue graph is disconnected.

## Replay
```js
for(let m=2;m<=7;m++){
 let E=[],idx=Array.from({length:m},()=>Array(m));
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){idx[i][j]=idx[j][i]=E.length;E.push([i,j])}
 let N=1<<E.length,P=[];function perms(v,l){if(!l.length){P.push(v);return}for(let a of l)perms(v.concat(a),l.filter(x=>x!==a))}perms([],Array.from({length:m},(_,i)=>i));
 let cls=new Int16Array(N).fill(-1),reps=[];
 let dest=P.map(p=>E.map(([i,j])=>idx[p[i]][p[j]])),flip=P.map((p,k)=>E.reduce((a,[i,j],e)=>a|((p[i]>p[j])?1<<dest[k][e]:0),0));
 for(let x=0;x<N;x++)if(cls[x]<0){let id=reps.length;reps.push(x);for(let k=0;k<P.length;k++){let y=flip[k];for(let b=x;b;b&=b-1)y^=1<<dest[k][31-Math.clz32(b&-b)];cls[y]=id}}
 let adj=Array.from({length:reps.length},()=>new Set()),cnt=0;
 function arc(x,i,j){return ((x>>idx[i][j])&1)===(i<j?1:0)}
 function ham(x,last,used,mask,cb){if(used===(1<<m)-1){cb(last,mask);return}for(let j=0;j<m;j++)if(!(used>>j&1)&&arc(x,last,j))ham(x,j,used|(1<<j),mask|(1<<idx[last][j]),cb)}
 for(let [id,x]of reps.entries())for(let i=0;i<m;i++)ham(x,i,1<<i,0,(j,a)=>{let v=x^a;ham(v,j,1<<j,0,(k,b)=>{cnt++;let w=cls[v^b];if(w!==id)adj[id].add(w)})});
 let comps=[],seen=new Set,diam=0,hist={};
 for(let i=0;i<reps.length;i++){let Q=[i],D=new Int16Array(reps.length).fill(-1);D[i]=0;for(let j=0;j<Q.length;j++)for(let w of adj[Q[j]])if(D[w]<0){D[w]=D[Q[j]]+1;Q.push(w)}if(!seen.has(i)){comps.push(Q.length);Q.forEach(x=>seen.add(x))}diam=Math.max(diam,...D);for(let j=i+1;j<reps.length;j++)hist[D[j]]=(hist[D[j]]||0)+1}
 console.log({m,V:reps.length,paths:cnt,edges:adj.reduce((a,b)=>a+b.size,0)/2,components:comps,diam,hist});
}
```

Three archive lenses: [strip deletion versus two-model staircase](https://github.com/eliottcassidy2000/math/commit/c81ebafa90713acb2c8c7dca53184c89490f6f94), [adaptive source/sink vertex insertion](https://github.com/eliottcassidy2000/math/commit/e17015115da2f46a7d36c8619f92cfdd768b1d05), [paired-split terminal SCC theorem](https://github.com/eliottcassidy2000/math/commit/06c8d51282596a56e1b8646f8ae6a790ba781c85). Gauss's top layer parametrization now has an actual terminal-sink recursive graph barrier. The next test is whether allowing a TWO-grade dip breaks all these disjoint sectors at every size, and whether it yields the desired all-order m² diameter. No all-order connectivity claim.

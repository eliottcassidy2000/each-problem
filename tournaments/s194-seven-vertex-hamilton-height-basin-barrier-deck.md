# S194 transfer: exact Hamilton-height basin and barrier deck on seven vertices

Source: [S194 original exhaustive program and output](https://github.com/eliottcassidy2000/math/commit/3d4e89d4582dec2fad50078a2d93c661b280cced), read both files. Its maximum 189 and 240 labeled maximizers are confirmed. This is a different query from the [peer's strict-sink census](https://github.com/eliottcassidy2000/each-problem/commit/11f03fa5360d81421d14398f10eedbab78b44dd6): all paths to the unique maximum on the **isomorphism quotient**, with maximal minimum H along each path, not just local sinks. It is also separate from random-ensemble Hamilton cyclicity.

Enumerate every 21-bit arc board; by adjacent generator transpositions partition into 456 isomorphism classes. Use one representative for each H via subset-endpoint dynamic programming. The simple undirected flip graph has 4086 edges, excluding loops from flips within the same class. It is correct to compute neighbors from a representative: relabeling maps each flipped edge to one edge of the representative. The unique maximum is Paley, H=189. For each source class v define b(v)=max over paths v→Paley of min H along the path. Compute using the widest-path algorithm initialized at Paley with value 189; relaxation b(v)←max(b(v),min(H(v),b(u))). This is exact by the ordinary maximal-label cut argument. Also BFS backwards along weakly or strictly increasing H, to calculate length-to-optimum on the appropriate directed graph.

## Exhaustive results

| ordinary flip distance | classes | labeled | min H | max H | nondecreasing route | strict route | nondecreasing geodesic | strict geodesic |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|0|1|240|189|189|1|1|1|1|
|1|1|5040|159|159|1|1|1|1|
|2|10|50400|111|159|10|9|10|9|
|3|58|274400|45|171|57|53|56|53|
|4|148|725760|29|157|148|139|145|138|
|5|162|751008|13|175|159|156|159|156|
|6|65|258384|5|111|65|65|65|65|
|7|11|31920|1|15|11|11|11|11|

452 classes have zero required downward barrier (the raw bottleneck definition allows equality). Exactly four require a positive valley: depth 6, 8, 18, 18. Three strict sinks have plateau escape, so the eight strict sinks including optimum must not be confused with the five weak-ascent terminal basins. 435 classes admit some strict route; 452 admit a weak one. In particular the cyclic interval H=175 basin requires a fall of 18, as does a distinct H=171 class, but the two have different ordinary distances (5 and 3). Distance-to-optimality alone is not the escape tariff. This is an exact finite computation, not a classification at arbitrary order.

Raw sinks and their escape certificates (representative is lexicographically least 21-bit mask, bit 1 is i→j for i<j): 
```json
[
  {
    "rep": 4640,
    "H": 123,
    "dist": 5,
    "nondec": 5,
    "strict": -1,
    "barrier": 0
  },
  {
    "rep": 5680,
    "H": 159,
    "dist": 5,
    "nondec": -1,
    "strict": -1,
    "barrier": 8
  },
  {
    "rep": 8992,
    "H": 135,
    "dist": 5,
    "nondec": -1,
    "strict": -1,
    "barrier": 6
  },
  {
    "rep": 9520,
    "H": 159,
    "dist": 2,
    "nondec": 2,
    "strict": -1,
    "barrier": 0
  },
  {
    "rep": 9521,
    "H": 159,
    "dist": 3,
    "nondec": 3,
    "strict": -1,
    "barrier": 0
  },
  {
    "rep": 17976,
    "H": 175,
    "dist": 5,
    "nondec": -1,
    "strict": -1,
    "barrier": 18
  },
  {
    "rep": 22066,
    "H": 171,
    "dist": 3,
    "nondec": -1,
    "strict": -1,
    "barrier": 18
  },
  {
    "rep": 85298,
    "H": 189,
    "dist": 0,
    "nondec": 0,
    "strict": 0,
    "barrier": 0
  }
]
```

## Replay
JavaScript, no dependencies. Exhaustive 2^21 labels with quotient-orbit generation, exact H DP and graph algorithms, integer only.
```js
const n=7,m=21,N=1<<m,E=[],id=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){id[i][j]=id[j][i]=E.length;E.push([i,j])}
const sw=Array.from({length:6},(_,a)=>({flip:1<<id[a][a+1],pairs:Array.from({length:n},(_,u)=>u).filter(u=>u!==a&&u!==a+1).map(u=>[id[a][u],id[a+1][u]])}));
function swap(x,t){let y=x^t.flip;for(let [a,b]of t.pairs)if(((x>>a)^(x>>b))&1)y^=(1<<a)|(1<<b);return y}
let cls=new Int16Array(N);cls.fill(-1);let reps=[],sizes=[];let Q=new Int32Array(5040);for(let x=0;x<N;x++)if(cls[x]<0){let idc=reps.length;reps.push(x);cls[x]=idc;Q[0]=x;let z=1;for(let k=0;k<z;k++)for(let t of sw){let y=swap(Q[k],t);if(cls[y]<0){cls[y]=idc;Q[z++]=y}}sizes.push(z)}
function hp(x){let A=Array(n).fill(0);E.forEach(([i,j],k)=>{if(x>>k&1)A[i]|=1<<j;else A[j]|=1<<i});let dp=new Uint16Array(128*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let mask=1;mask<128;mask++)for(let i=0;i<n;i++)if(dp[mask*n+i]){let b=A[i]&~mask;while(b){let z=b&-b,j=31-Math.clz32(z);dp[(mask|z)*n+j]+=dp[mask*n+i];b^=z}}return dp.slice(127*n).reduce((a,b)=>a+b,0)}
let H=reps.map(hp),best=H.indexOf(Math.max(...H));if(reps.length!==456||H[best]!==189||H.filter(x=>x===189).length!==1||sizes[best]!==240)throw 'census';
const adj=reps.map((x,c)=>[...new Set(E.map((_,i)=>cls[x^(1<<i)]))].filter(j=>j!==c));if(adj.reduce((s,a)=>s+a.length,0)!==8172)throw 'edges';
function bfs(pred){let d=Array(reps.length).fill(-1),q=[best];d[best]=0;for(let i=0;i<q.length;i++)for(let v of adj[q[i]])if(d[v]<0&&pred(v,q[i])){d[v]=d[q[i]]+1;q.push(v)}return d}
let dist=bfs(()=>true),nondec=bfs((v,w)=>H[v]<=H[w]),strict=bfs((v,w)=>H[v]<H[w]);let bott=Array(H.length).fill(-1);bott[best]=H[best];let done=new Set;for(let i=0;i<H.length;i++){let u=-1;for(let j=0;j<H.length;j++)if(!done.has(j)&&(u<0||bott[j]>bott[u]))u=j;if(u<0||bott[u]<0)throw 'disconnect';done.add(u);for(let v of adj[u])bott[v]=Math.max(bott[v],Math.min(bott[u],H[v]))}
let hist=[],barrier={},sinks=[];for(let c=0;c<H.length;c++){let d=dist[c];if(!hist[d])hist[d]={classes:0,labeled:0,max:0,min:Infinity,sum:0,nondec:0,strict:0,shortestND:0,shortestStrict:0};let x=hist[d];x.classes++;x.labeled+=sizes[c];x.max=Math.max(x.max,H[c]);x.min=Math.min(x.min,H[c]);x.sum+=H[c]*sizes[c];x.nondec+=nondec[c]>=0;x.strict+=strict[c]>=0;x.shortestND+=nondec[c]===d;x.shortestStrict+=strict[c]===d;let z=H[c]-bott[c];barrier[z]=(barrier[z]??0)+1;if(adj[c].every(v=>H[v]<=H[c]))sinks.push({rep:reps[c],H:H[c],dist:d,nondec:nondec[c],strict:strict[c],barrier:z});}
return {best:reps[best],hist,barrier,sinks,totalClasses:reps.length,nondec:nondec.filter(x=>x>=0).length,strict:strict.filter(x=>x>=0).length,nondecMax:Math.max(...nondec),strictMax:Math.max(...strict)};
```

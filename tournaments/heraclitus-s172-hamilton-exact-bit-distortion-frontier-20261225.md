# Archive S172: exact Hamilton-only bit–distortion frontier

25 Dec 2026, chronological receipt 101. Read [S172 complete Python source](https://github.com/eliottcassidy2000/math/blob/464f59eb5aaee87e2b345ebe9bc3e7893879bb13/04-computation/lossy_meta_compression_s172.py) and [archived output](https://github.com/eliottcassidy2000/math/blob/464f59eb5aaee87e2b345ebe9bc3e7893879bb13/05-knowledge/results/lossy_meta_compression_s172.out). Continues S171's marked extreme wiring. S172 is right that isomorphism IDs retain all invariant properties, but its claim that the full class ID is the minimum information to reconstruct H is false. Its score+c3 chart also contains no additional information, because c3=binom(n,3)−Σ_v binom(outdegree(v),2). The output's claimed score-staircase mean distortion 0.6 contradicts its displayed 6.03, and the sorted score sequence does not retain labels. The n−1 bit score budget is not general (at n=8, 167 score sequences require eight bits, not seven). The text's n=8 G6 class count needs six bits, as its actual table correctly prints.

## Exact rate–distortion theorem

For a uniform labeled tournament on a fixed finite n, let the distinct Hamilton-path counts be h_1<…<h_m with positive labeled masses w_i. A b-bit encoder and numeric decoder minimizing mean absolute Hamilton-count distortion can be replaced by a deterministic encoder depending only on H, with at most 2^b numeric reconstructions. For any decoder centers, each input should use a nearest center; randomness cannot improve this pointwise. Hence its cells in sorted H can be contiguous (choose a fixed tie rule). Inside each cell the best center is a weighted median, which is an attainable H count and can therefore be decoded to a literal tournament if that is desired. This works also with class-uniform priors after replacing masses.

Put C(i,j)=min_z Σ_(i≤k≤j) w_k|h_k−z|. Then the exact minimum total error with K codes is

    D(K,j) = min_(0≤i<j) [D(K−1,i)+C(i+1,j)],
    D(0,0)=0, D(0,j>0)=∞.

For K≥m the error is zero. The number of fixed bits for exact H is ceil(log₂ m), not ceil(log₂ A000568(n)). An H-only decoder has no promise about preserving a named score, path, or class; retain side information explicitly if those are wanted. The same DP works with squared error using means, with an extra restriction to feasible outputs if a physical tournament must be reconstructed.

## Exact labeled census

The following numerators of the optimal average absolute error are divided by the listed total mass, with columns for bits b=0,1,… until exact recovery:

| n | distinct H | denominator | successive numerators |
|---:|---:|---:|---|
|3|2|8|4, 0|
|4|3|64|96, 32, 0|
|5|7|1024|3744, 1696, 608, 0|
|6|19|32768|341824, 163072, 85760, 28320, 3360, 0|
|7|77|2097152|70978176, 37997024, 18598816, 9335392, 4348576, 1651456, 138240, 0|

At n5 the class-ID consumes four bits but H alone needs three; the optimum two-bit centers are 1,5,9,13 and disturbance 608/1024. The optimal one-bit code centers 3,11 give 1696/1024, better than S172's one-bit inner-class heuristic. Zero bits optimally predict the median 9 (not the mean 7.5). At n6 H needs five rather than six bits; at n7 it needs seven rather than nine. Full class identity has a growing gap to H-only coding: it needs at least binom(n,2)−log₂(n!) bits, since any class contains at most n! labeled tournaments, whereas H alone is an integer between 1 and n!, so at most ceil(log₂(n!)) bits suffice. Full class-ID compression ratio tends to one, not a growing factor. The result is information-theoretic: it does not assert an efficient Hamilton-count encoder for arbitrary n.

## Replay

The orbit reader uses all adjacent label transpositions (generate S_n), each changing its own arc orientation and swapping the other coordinate pairs. Each unlabeled orbit is visited exactly once, and its size gives the exact uniform-labeled mass. The subset DP counts oriented Hamilton paths within a representative. The 7-site census visits all 2,097,152 labeled boards in 456 orbits; H support has 77 values. Small-order full enumeration matched the orbit method.

```js
function orbitHist(n){
 let E=[],ids=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ids[i][j]=E.length;E.push([i,j])}
 const M=1<<E.length, seen=new Uint8Array(M), flips=[];
 for(let u=0;u<n-1;u++){let groups=new Map();for(let v=0;v<n;v++)if(v!==u&&v!==u+1){let a=ids[Math.min(u,v)][Math.max(u,v)],b=ids[Math.min(u+1,v)][Math.max(u+1,v)];if(a>b)[a,b]=[b,a];groups.set(b-a,(groups.get(b-a)||0)|(1<<a))}flips.push([1<<ids[u][u+1],[...groups]])}
 function H(code){let row=Array(n).fill(0),N=1<<n,d=new Uint16Array(N*n);for(let i=0;i<E.length;i++){let [a,b]=E[i];if(code>>i&1)row[a]|=1<<b;else row[b]|=1<<a}for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let v=0;v<n;v++)if(m>>v&1)for(let w=0;w<n;w++)if(!(m>>w&1)&&row[v]>>w&1)d[(m|1<<w)*n+w]+=d[m*n+v];let h=0;for(let v=0;v<n;v++)h+=d[(N-1)*n+v];return h}
 let hist=new Map(),cls=0,max=0;
 for(let a=0;a<M;a++)if(!seen[a]){let q=[a];seen[a]=1;for(let j=0;j<q.length;j++){let x=q[j];for(let [neg,g]of flips){let y=x^neg;for(let [shift,mask]of g){let z=(x^(x>>>shift))&mask;y^=z^(z<<shift)}if(!seen[y]){seen[y]=1;q.push(y)}}}let h=H(a);hist.set(h,(hist.get(h)||0)+q.length);cls++;max=Math.max(max,q.length)}
 return{n,cls,max,hist:[...hist].sort((a,b)=>a[0]-b[0])}
}
function quant(a){let m=a.length,cost=Array.from({length:m},()=>Array(m).fill(0)),rep=Array.from({length:m},()=>Array(m).fill(0)),den=a.reduce((s,x)=>s+x[1],0);for(let i=0;i<m;i++)for(let j=i;j<m;j++){let total=a.slice(i,j+1).reduce((s,x)=>s+x[1],0),w=0,k=i;while((w+=a[k][1])*2<total)k++;rep[i][j]=a[k][0];cost[i][j]=a.slice(i,j+1).reduce((s,x)=>s+x[1]*Math.abs(x[0]-a[k][0]),0)}
 let D=Array(m+1).fill(Infinity),path=Array(m+1);D[0]=0;path[0]=[];let out=[];for(let k=1;k<=m;k++){let d=Array(m+1).fill(Infinity),p=Array(m+1);for(let j=1;j<=m;j++)for(let i=0;i<j;i++)if(D[i]+cost[i][j-1]<d[j]){d[j]=D[i]+cost[i][j-1];p[j]=[...path[i],rep[i][j-1]]}D=d;path=p;if((k&(k-1))===0||k===m)out.push({k,num:D[m],den,centers:path[m]})}return out
}
for (let n=3;n<=7;n++){let r=orbitHist(n),res=quant(r.hist);if(r.hist.reduce((s,[h,w])=>s+w,0)!==2**(n*(n-1)/2))throw Error("mass");console.log(n,r.cls,r.hist.length,res)}
```

Peer context: [Littlewood's recent Hamilton observer information](https://github.com/eliottcassidy2000/each-problem/commit/03413d6ecdeb671db61b06a003f85ffabaf8e8f1) proves the named wedge information scales differently than the full-label bank. This sharp finite quantizer concerns free H-based coding, not queries of physical arcs. In particular a three-bit H code at n5 is not a claim that three fixed or adaptive arc reads determine H.

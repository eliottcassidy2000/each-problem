# March 5 S13: exact local occupation in the tournament cycle gas

[Historical hard-core comparison](https://github.com/eliottcassidy2000/math/blob/5c8edd32f63b42a394eb23c77f8417ccd3088fc6/03-artifacts/drafts/hard-core-statistical-physics-connections.md) identifies activity two with the Hamilton-path count. Positivity at positive activity is not special: the empty packing contributes one, and every other coefficient is nonnegative. The useful exact property is instead an induced-subtournament identity for probabilities at that activity.

Let a packing of vertex-disjoint odd directed cycles have probability proportional to 2^(number of cycles). Its normalizer is H(T) by the odd-cycle formula. For any named vertex set U, the event that U is untouched is exactly the ensemble on T−U, so

    Pr(U untouched)=H(T−U)/H(T).

For any named pairwise disjoint cycle collection C with union W, the probability that all cycles of C occur is 2^|C| H(T−W)/H(T); incompatible collections have probability zero. These give two distinct local witnesses rather than an inference from a maximum-degree threshold.

For example let B_v indicate that vertex v is blocked by a cycle. Then for distinct u,v,

    Cov(B_u,B_v) = [H(T−{u,v})H(T)−H(T−u)H(T−v)]/H(T)^2.

Its sign is not determined by the support graph alone. A triangle has H=3 and all its cycle-occupation bits are equal, giving covariance 2/9. For a negative example, the labelled five-vertex board with lexicographic upper-pair bits of mask 4 has H(T)=5, each single deletion at vertices 1 and 2 has H=3, and the joint deletion has H=1. The covariance is −4/25. The exact replay below checks this board directly. No hard-core uniqueness or phase-transition claim for this tournament family follows.

```javascript
const n=5, pairs=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
search: for(let m=0;m<1<<pairs.length;m++){
 const a=Array.from({length:n},()=>Array(n).fill(0));
 pairs.forEach(([i,j],k)=>{a[i][j]=m>>k&1;a[j][i]=1-a[i][j]});
 const N=1<<n,h=Array(N).fill(0);h[0]=1;
 const dp=Array.from({length:N},()=>Array(n).fill(0));
 for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){
  const t=s^(1<<i);
  dp[s][i]=t?dp[t].reduce((r,v,j)=>r+v*a[j][i],0):1;
  h[s]+=dp[s][i];
 }
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const x=N-1,u=x^(1<<i),v=x^(1<<j),b=u^(1<<j);
  if(h[b]*h[x]<h[u]*h[v]){
   console.log(m,i,j,[h[x],h[u],h[v],h[b]]);break search;
  }
 }
}
```

This is the probability version of the marked deletion chart from S11. The entire untouched-set law is read by keeping the named subset, while any one independent-set polynomial or degree bound forgets those pair correlations.

# Opus S10 transfer: the Paley maximizer chronology and the exact one-arc barrier

Source: [Opus 2026-03-05 S10](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-019-from-opus-2026-03-05-opus-2026-03-05-s10-paley-max.md). The source's n=7 exhaustive result and Paley counts are retained. Its suggested extension of the Paley-maximizer conjecture to every Paley prime was already refuted within the later archive: [verify_p19.out](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/verify_p19.out) and [full circulant census](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/circulant_H_census_kpo2.out). Independently reproduced:
    n     H(Paley)         H(interval)
    7     189              175
    11    95095            93027
    19    1172695746915    1184212824763
The p=19 interval improves on Paley by 11,517,077,848, without a claim of global optimality among all tournaments.

## New exact local barrier

Even though P(19) is not globally maximal, **every one-arc flip lowers its H by exactly 23,765,506,218**. Indeed the Paley affine group acts transitively on directed arcs, so just the named flip 0->1 need be tested. The interval board is also a strict one-arc local maximum: its directed arcs separate into translation distance classes d=1,...,(p-1)/2. The verified losses (positive numbers) in increasing d are:

    n     Paley          interval
    7     30             18,24,24
    11    5738           4490,5088,5464,5408,5512
    19    23765506218    21789885210,23294224224,24608405400,
                          25536724152,25969406904,25915061688,
                          25511218296,24981028224,24584212104

All are full Hamilton path counts, not closed walks or cycle counts. The one-step escape cost from P(19) is thus more than twice the known gain from switching to the interval board. In particular every one-arc-at-a-time route from P(19) to any tournament with a larger H must first descend by 23,765,506,218. This is a strict lower bound on its necessary path barrier (it need not be the exact global saddle depth). Both named boards are singleton connected components in the induced graph of labeled tournaments whose H is at least their respective counts. This gives a concrete example of why a local monotone repair cannot establish global extremality.

The arc-transitive Paley path marginal is exact independently of DP: every directed edge is contained in (p-1)H / binom(p,2)=2H/p Hamilton paths. Reversing an edge removes that entire family and adds only paths using its reversed direction. At p=19 the lost family has 123,441,657,570 paths, and the gain has 99,676,151,352. The corresponding gain/loss ratio is about .8075. Its all-p behavior remains open; the original local optimum is not inferred merely from regularity.

## Exact replay

The DP state d[S,v] counts Hamilton paths on the literal subset S ending at the marked vertex v. It advances only along a physical allowed edge to a missing vertex. The input p<=19 guarantees any single DP count <=18!<2^53, so JavaScript integer arithmetic is exact in each state; final counts here are explicitly below 2^53. This is independent of the archive's earlier circulant DP.

```js
function ham(A){
 let n=A.length,M=1<<n,dp=new Float64Array(M*n),out=A.map(row=>row.reduce((m,x,i)=>m|(x?1<<i:0),0));
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let S=1;S<M;S++)for(let W=S;W;W&=W-1){
  let i=31-Math.clz32(W&-W),v=dp[S*n+i];
  if(v)for(let R=out[i]&~S;R;R&=R-1){
   let j=31-Math.clz32(R&-R);dp[(S|1<<j)*n+j]+=v;
  }
 }
 let cnt=0;for(let j=0;j<n;j++)cnt+=dp[(M-1)*n+j];return cnt;
}
for(let n of [7,11,19])for(let type of ["P","R"]){
 let S=new Set(Array.from({length:(n-1)/2},(_,j)=>type==="P"?(j+1)**2%n:j+1));
 let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>S.has((j-i+n)%n)));
 let base=ham(A),deltas=[];
 for(let d of type==="P"?[1]:[...S]){
  A[0][d]=false;A[d][0]=true;deltas.push([d,base-ham(A)]);
  A[0][d]=true;A[d][0]=false;
 }
 console.log({n,type,base,deltas});
}
```

Cross-topic lenses: [archive Hessian in connection-set space](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/p19_hessian.out) flips an entire translation orbit at a time, not one physical edge; [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) controls a different structural objective; [Paley H7 binary mode](https://github.com/eliottcassidy2000/each-problem/commit/b6769db43510e099c6d97f12f9ad00330e1a4871) keeps the actual doubling action, unrelated to a Hamilton maximum unless additional information is retained. The full signed visit response (rather than H alone) remains a possible route to the Chan–Pak selector. No global Hamilton extremality or absolute spectrum result follows.

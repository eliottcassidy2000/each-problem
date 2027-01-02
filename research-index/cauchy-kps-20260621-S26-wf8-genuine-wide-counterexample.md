# KPS S26-wf8: the genuine-wide near-cap dichotomy fails at span 18

**Source and scope.** Actual [Thread A/C source commit](https://github.com/eliottcassidy2000/math/commit/698c302d8121bde39335de153fda2994dd94df2e) and [regime output](https://github.com/eliottcassidy2000/math/blob/698c302d8121bde39335de153fda2994dd94df2e/05-knowledge/results/lrc14_threadA_regime_dichotomy_kpswf8.out) read. The archive proposes every wide E with p0>Q(k-1) becomes bounded after discarding one point and dividing out the gcd, and treats this as verified for k=10..12. It is false at k=12. This is an obstruction to the proposed reduction, *not* a violation of the actual sector cap or Lonely Runner.

As in S25, p0(E) is the mass in t in [0,1) for which floor(7{et}), e in E, covers all seven sectors. The maximum decorrelated one-outsider plateau Q(k-1) over anchored B subset [0,14] is max(h0+h1/7), as computed exactly in [the preceding S25 result](https://github.com/eliottcassidy2000/each-problem/commit/53ef27de1d4434bd6f7cb282d2218cbdfcaa4b36). In order k=8..12 these are 289/1470, 621/1715, 1229/2744, 65599/123480, 14873/24696; their decimals agree with the source's thresholds.

## Exact obstruction

Take
```
E = (0,2,4,6,8,9,10,11,12,14,16,18).
```
Direct full-board rational breakpoint integration gives p0=238949/388080. The difference from the source threshold Q(11)=14873/24696 is positive 36613/2716560. For each of the twelve deletions, the surviving consecutive-difference gcd is 1: there is a pair of neighboring surviving integers (8,9), (9,10), (10,11), or (11,12). If an extreme is deleted the remaining span is 16, otherwise 18. Therefore every deleted board has primitive span>14. E is genuinely wide in the actual source definition, not merely a "three far" board. It has p0 far below the cap 6/7.

## Minimal diameter and finite bank

Exhaust all integer anchored boards of size 8..12, span 15..20, both extremes included. For each delete each point, compute the gcd of surviving differences and retain precisely those that are still of primitive span>14 after every deletion. This gives 584221 genuine-wide boards. Evaluate p0 by exact phase-cell grid and subset OR, and compare to Q by BigInt cross multiplication.

|span|genuinely wide boards|k=8..11 above their Q|k=12 above Q(11)|
|---:|---:|---:|---:|
|15|0|0|0|
|16|6721|0|0|
|17|29337|0|0|
|18|75533|0|4|
|19|161798|0|0|
|20|310832|0|3|

Thus 18 is the first possible span at which this implication fails for any k=8..12; this is an exact finite statement rather than a claim for spans above 20. A span at most 14 is not wide, and at span 15 deleting an extreme leaves at most 14 before even reducing the gcd. At span 18 the maximizing genuine-wide k=12 board is the displayed obstruction. At span 20 one maximizer is (0,2,4,6,7,8,10,11,12,14,18,20), p0=117647/194040.

## Replay

Plain JS, all grid operations exact integers below 2^53, BigInt for final cross multiplication.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const D=7*Array.from({length:20},(_,i)=>i+1).reduce(lcm,1),R=D/7;
const Qs=[3471468,6393816,7908615,9380657,10634195],Qden=7*2522520;
let total=0,above=0;
for(let n=15;n<=20;n++){
 const S=1<<(n-1),pop=new Uint8Array(S),u=new Uint8Array(S),ok=new Uint8Array(S),v=new Float64Array(S),cuts=new Set([0,D]);let num=0;
 for(let a=1;a<S;a++){
  pop[a]=pop[a>>1]+(a&1);let k=pop[a]+2;if(k<8||k>12)continue;
  const E=[0];for(let e=1;e<n;e++)if(a>>(e-1)&1)E.push(e);E.push(n);
  let good=true;
  for(let i=0;i<E.length&&good;i++){
    const F=E.filter((_,j)=>i!==j),d=F.slice(1).reduce((z,x)=>gcd(z,x-F[0]),0);
    if((F.at(-1)-F[0])/d<=14)good=false;
  }
  if(good){ok[a]=1;num++}
 }
 for(let e=1;e<=n;e++)for(let j=1;j<7*e;j++)cuts.add(j*D/(7*e));
 let X=[...cuts].sort((a,b)=>a-b);
 for(let i=0;i+1<X.length;i++){
  let m=X[i]+X[i+1],M=Array.from({length:n+1},(_,e)=>1<<Math.floor(((e*m)%(2*D))/(2*R))),w=X[i+1]-X[i];
  u[0]=1|M[n];
  for(let a=1;a<S;a++){
    let b=a&-a;u[a]=u[a^b]|M[1+Math.log2(b)];
    if(ok[a]&&u[a]===127)v[a]+=w;
  }
 }
 let stats={};
 for(let a=0;a<S;a++)if(ok[a]){
  let k=pop[a]+2,s=stats[k]??={best:0,above:0,a:0};
  if(v[a]>s.best){s.best=v[a];s.a=a}
  if(BigInt(v[a])*BigInt(Qden)>BigInt(Qs[k-8])*BigInt(D)){s.above++;above++}
 }
 for(let s of Object.values(stats)){
  let d=gcd(s.best,D);s.p=s.best/d;s.q=D/d;
  s.E=[0,...Array.from({length:n-1},(_,i)=>i+1).filter(e=>s.a>>(e-1)&1),n];
  delete s.a;delete s.best;
 }
 total+=num;console.log({n,num,stats});
}
if(total!==584221||above!==7)throw Error("census");
```

Independent direct BigInt grid on the displayed E, without subset OR, reproduced 238949/388080. The source's near-cap implication fails already in a tiny genuinely two-perturbation case. Its broader cap conclusion is not disproved; a replacement argument needs a true upper bound on the two-or-more-perturbation family. Our earlier [two-outsider cap proof](https://github.com/eliottcassidy2000/each-problem/commit/107447e0b32bf20f0ab3efb46548ee319f50148c) includes this obstruction.

## Crosswalk

[Fixed short fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) distinguishes any marked deletion from a specific surviving fiber. [Archived single-killer bound](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14117-L14127) closes a one-killer mechanism but explicitly warns of a multi-killer deficit. [Archived observer-cut orbit payload](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45701-L45711) retains boundary incidence, not a chosen representative; here the deletion gcd and span are tested for every deleted mark. [Archived coherent-mode correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6891-L6901) distinguishes exact resonant cross terms from a diagonal-only approximation. The near-cap threshold is a coarse plateau and does not control two coherent outsiders. No new proof of LRC(14) is claimed.

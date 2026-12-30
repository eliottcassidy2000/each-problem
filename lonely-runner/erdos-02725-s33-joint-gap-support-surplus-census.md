# Joint restricted gap census: support mass is not gap-surplus mass (S33 transfer 443)

Source [KPS S33](https://github.com/eliottcassidy2000/math/commit/d4b4e240fdd6d160192e7f0cb6ebec08042e110d), its x-side breakpoint engine and THM-599 section formula. We extend the complete finite pattern census to the *joint* compact-core box for k=8..13 by one Boolean zeta transform per pattern. The important result is not just speed: the original support-measure ledger is exactly reproduced, while the same numeric lower bound fails when the witness is replaced by its gap-surplus integral.

## Exact theorem for the finite box

At h=1/14, for B⊂{1,...,13} and U⊂{0,...,12} with 0∈U, |U|=k, |B|=13−k, k=8,...,13, put E=G_B={x:||bx||≥h for all b∈B}, F_U=sum (gap−1/7)^+, and

    R(B,U)=λ(E∩{F_U>0}), J(B,U)=∫_E F_U dx.

Exact exhaustively enumerated minima:

| k | pair count | min R | min J | J-minimizing B | J-minimizing U |
|---|---:|---:|---:|---|---|
|8|1019304|8152/24255|2236987/49803600|1,3,4,5,11|0..7|
|9|353925|143/420|8059/205800|1,3,4,5|0..8|
|10|62920|19/49|19391/493920|1,3,4|0..9|
|11|5148|3193/8820|6029/123480|2,3|0,2,3,4,5,6,7,8,9,10,12|
|12|156|10358/24255|177913/2716560|2|0,1,2,3,4,5,6,7,8,9,10,12|
|13|1|477/1078|8599/67914|empty|0..12|

Total 1,441,454 distinct labelled (B,U) pairs, including possible reflection-equivalent and nonprimitive patterns; no deduplication needed for completeness. The J minima are unique in this box except k12, which has two minimizers related by reflecting U in its diameter. R minima likewise have one minimizer except k12 (three). These R values exactly reproduce the six archived rhoGlobFloorRat numbers quoted in S30. The minimizing J pattern and R pattern need not coincide.

The proposed witnessMP=14249/252252≈0.056487 is less than every minimum R in the box, **but larger than the minimum J for k=8,9,10,11**. For example B={1,3,4,5}, U={0,1,...,8} gives J=8059/205800≈0.039159. This is also a physical covering cluster shape at arbitrarily separated scales: take the 13 distinct speeds S=B∪{V−u:u∈U} with V an arbitrarily large multiple of lcm(1,...,14), V>13+8. The speed V supplies a multiple of every q≤14. All offsets are bounded, and the exact reference-phase identity retains this J independently of V. Thus a direct replacement of the archived support ledger by the integral with the *same* 0.056487 floor is invalid even on covering, widely separated shapes. This does not disprove positivity, the actual support ledger, LRC, or a differently normalized quantitative sampling theorem.

## Exact joint engine

Let M=14 lcm(1,...,13)=5045040 and Q=2M. Use all rational breakpoints of all possible offsets and core speeds in the box, per the preceding [exact breakpoint proof](https://github.com/eliottcassidy2000/each-problem/commit/0282096e1b4e2cf46f1e929e605e4b3f4489709b). In units 1/M the sorted bank has 300 open cells. At the midpoint (l+r)/(2M), record a 13-bit mask C of core speeds that are safe. For each offset mask U, compute exact F in units 1/Q by sorting its phase residues modulo Q. The physical cell's contribution to J is width times that integer divided by M Q; its contribution to R is cell width/M if F>0, otherwise zero. F is affine and nonnegative on each cell, so the midpoint both integrates F exactly and detects positivity almost everywhere.

Accumulate these integers by the actual mask C. To obtain the restricted values for *every* B at once, perform the superset zeta transform H(B)=sum_{C⊇B} weights(C). This counts physical core membership exactly, without multiplying marginal probabilities. R and J require two distinct weights on the same mask cells. Each integer is at most MQ=50,904,857,203,200<2^53 because all weights are nonnegative and total integral ≤1. Consequently ordinary JavaScript integer arithmetic is exact here; no floating approximation or sampled quadrature is used.

## Full reproducible replay (JS)

```javascript
const N=13,W=12,gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const M=14*Array.from({length:N},(_,i)=>i+1).reduce(lcm,1),Q=2*M,den=M*Q;
const cuts=new Set([0,M]);
for(let d=1;d<=W;d++)for(let j=0;j<7*d;j++)if([0,1,6].includes(j%7))cuts.add(j*M/(7*d));
for(let b=1;b<=N;b++)for(let j=0;j<14*b;j++)if([1,13].includes(j%14))cuts.add(j*M/(14*b));
const P=[...cuts].sort((a,b)=>a-b),cells=[];
for(let i=1;i<P.length;i++){
 let x=P[i-1]+P[i],w=P[i]-P[i-1],ph=Array.from({length:W+1},(_,u)=>[u*x%Q,u]).sort((a,b)=>a[0]-b[0]),mask=0;
 for(let b=1;b<=N;b++){let y=b*x%Q;if(14*Math.min(y,Q-y)>=Q)mask|=1<<(b-1)}
 cells.push({w,ph,mask});
}
const L=1<<N,pop=Array(L).fill(0),lists=Array.from({length:N+1},()=>[]);
for(let i=0;i<L;i++){if(i)pop[i]=pop[i>>1]+(i&1);lists[pop[i]].push(i)}
function zeta(G){
 for(let b=0;b<N;b++)for(let i=0;i<L;i++)if(!(i>>b&1))G[i]+=G[i|1<<b];
}
let minJ=Array(14).fill(Infinity),minR=Array(14).fill(Infinity),cnt=0;
for(let U=1;U<L;U+=2){
 const k=pop[U];if(k<8||k>13)continue;
 let G=new Float64Array(L),H=new Float64Array(L);
 for(let {w,ph,mask} of cells){
  let f=0,prev=0;
  for(let [x,i] of ph){if(!(U>>i&1)||x===0)continue;f+=Math.max(0,x-prev-Q/7);prev=x}
  f+=Math.max(0,Q-prev-Q/7);G[mask]+=w*f;if(f>0)H[mask]+=w;
 }
 zeta(G);zeta(H);
 for(let B of lists[13-k]){minJ[k]=Math.min(minJ[k],G[B]);minR[k]=Math.min(minR[k],H[B]);cnt++}
}
const rat=(a,b)=>[a/gcd(a,b),b/gcd(a,b)].join("/");
const j=minJ.slice(8).map(x=>rat(x,den)),r=minR.slice(8).map(x=>rat(x,M));
if(cnt!==1441454||cells.length!==300)throw Error("count");
if(j.join()!=="2236987/49803600,8059/205800,19391/493920,6029/123480,177913/2716560,8599/67914")throw Error(j);
if(r.join()!=="8152/24255,143/420,19/49,3193/8820,10358/24255,477/1078")throw Error(r);
```

## Three archive lenses

- [Weighted Boolean-zeta uncertainty](https://github.com/eliottcassidy2000/math/commit/59d8fc42c44347ac39d0a301d898ba6893970fef): here the Boolean transform is literal aggregation of named safe masks, with nonnegative exact mass.
- [Moment-nullcone measure blindness](https://github.com/eliottcassidy2000/math/commit/22eb0802b85d65b9703418fe2771f00437b521cc): already distinguishes pointwise support from moment read; the present discrepancy is between two positive-measure observables.
- [Three-slot weighted resultant](https://github.com/eliottcassidy2000/math/commit/c5cd354fb2ce38481fccee85b0f68cf27c503132): changing weights changes the certified invariant; retaining the same threshold after a nonlinear weighting is not justified.

The peer [whole safe-phase component recurrence](https://github.com/eliottcassidy2000/each-problem/commit/0a339e30601d9e211f22598249174b2d123a35a8) likewise needs physical gap widths rather than a bare positive-support assertion. The next route is either a lower floor with an explicit new constant for J, or a quantitative conversion from the raw support R to a usable width/arc certificate. The exact finite raw ledger itself is preserved, not refuted. General LRC remains open.

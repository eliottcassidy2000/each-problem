# Full seven-register plus low-order binary mixed marks in LRC14

This is a different observer from the peer's [small BOTH-register marked bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798586462690009): retain the full mod-seven register A, the full additive marginal predictor if desired, and price interactions by how many normalized parity coordinates are allowed into a Walsh term. It extends the [exact CRT variance split](https://github.com/eliottcassidy2000/each-problem/commit/607241b759e2be81e5b688d601859709471cd578).

For the normalized 12-coordinate parity gauge, the first-order mixed Walsh terms recover 2609.083888697... units of the 4703.866555824... interaction variance. Second-order terms recover another 1337.590700423..., total **83.902775%** of the interaction. Adding both full marginal predictors and all mixed terms through order two explains **95.042776%** of the total variance.

With full A and only ONE marked parity bit for the interaction correction, the unique best coordinate is 4 (464.393283318... mixed variance). With TWO normalized parity bits the uniquely best pair is {4,8}, giving 915.613664263..., just ahead of {2,4} at 915.330149654.... This optimum is not the same as the peer's observer which marks both CRT sides at the same two sites.

## Exact projection and pair-cell sums

Write P=v mod2, A=v mod7 before gauge normalization, and U for the count contribution of the six unit shifts s=1,3,5,9,11,13. All other shifts give only pure marginal terms. For a nonempty raw parity subset S define g_S(A)=E_P[U(-1)^(sum_{i in S}P_i)|A]. Then E_A g_S=0: for unit s, conditional on any P each coordinate survives with probability 6/7, so E_A U is independent of P. The g_S times their Walsh characters are mutually orthogonal and orthogonal to both full marginal sigma-algebras. If the whole mod-seven register is kept, selecting normalized parity marks J permits exactly the Walsh terms supported in J, and the optimal mixed correction is their sum.

Gauge invariance under v_i->v_i+m i means raw parity terms with an odd number of odd-indexed sites vanish. In normalized coordinates p_i=P_i+(i mod2)P_1, i=2..13, a subset J has the raw character S=J if J contains an even number of odd sites, otherwise S=J union {1}. This explains why normalized two-bit terms can have raw degree three. The mod-seven coefficient is gauge-invariant under the independent mod-seven scalar shift, so it depends only on the normalized full A.

For shifts s,t and cell bins a,b, define L_s(a,r)=ok(a+s r)+ok(a+s(r+7)), H_s(a,r)=ok(a+s r)-ok(a+s(r+7)), r=0..6 and ok avoids 0,13 mod14. For an unmarked coordinate use D=sum_r L_s L_t; for a marked coordinate use C=sum_r H_s H_t. The parity sign (-1)^r in H cancels across the two copies of the coefficient. Hence

    E_A g_S(A)^2 = 6/28^13 sum_(t unit, a,b cells)
                       prod_(i in S) C_i prod_(i not in S) D_i,

where s=1 by simultaneous unit scaling (which fixes binary parity). Every D_i is 20,21 or22: each L is two minus the indicator of a two-element forbidden set, so D=28-4-4+intersection size. Thus the large sum can use only small signed integer histograms indexed by the counts of D=21,22 outside S; evaluate the final powers as BigInts.

Exact normalized totals (denominator 28^13=6502111422497947648):

    order 1 numerator 16964554154952271021056
    order 2 numerator  8697163771847505565632
    best single {4}:   3019536871993895079456
    best pair {4,8}:   5953422064996576605792 (includes both singles)
    next pair {2,4}:   5951578621425072082272

These are absolute explained mixed variances; the pure marginal terms remain separate. In the raw 13-bit chart the combined first and second grades explain only 78.567114% of the interaction, since gauge-odd pairs are reorganized when choosing named normalized marks.

## Exact reproducible JS core

The following code computes the normalized 12+66 raw support masks directly. Each histogram entry is at most the number of pairs times 8, below 2^31. The final integer numerators use BigInt.

```js
const n=14,k=13,D=5045040,cs=new Set([0,D]);
for(let i=1;i<n;i++)for(let a=0;a<=n*i;a++)cs.add(a*D/(n*i));
const xs=[...cs].sort((a,b)=>a-b),B=[];
for(let t=0;t+1<xs.length;t++) B.push(Array.from({length:k},(_,j)=>
 Math.floor(n*((j+1)*(xs[t]+xs[t+1])%(2*D))/(2*D))));
const sets=[];
function add(J){let S=J.slice();if(S.filter(i=>(i+1)%2).length%2)S.unshift(0);sets.push({J,S})}
for(let j=1;j<k;j++)add([j]);
for(let j=1;j<k;j++)for(let l=j+1;l<k;l++)add([j,l]);
let hist=sets.map(()=>new Int32Array(196));const ok=v=>{v%=14;return v!==0&&v!==13};
for(let t of [1,3,5,9,11,13]){
 const AA=Array.from({length:14},()=>Array(14)),CC=Array.from({length:14},()=>Array(14));
 for(let a=0;a<14;a++)for(let b=0;b<14;b++){
   let d=0,c=0;
   for(let r=0;r<7;r++){
     let s0=+ok(a+r),s1=+ok(a+r+7),t0=+ok(b+t*r),t1=+ok(b+t*(r+7));
     d+=(s0+s1)*(t0+t1);c+=(s0-s1)*(t0-t1)
   }
   AA[a][b]=d-20;CC[a][b]=c;
 }
 let ds=new Int8Array(k),cc=new Int8Array(k);
 for(let a of B)for(let b of B){
   let n1=0,n2=0;
   for(let i=0;i<k;i++){let d=AA[a[i]][b[i]];ds[i]=d;n1+=+(d===1);n2+=+(d===2);cc[i]=CC[a[i]][b[i]]}
   for(let z=0;z<sets.length;z++){
     let S=sets[z].S,c=1,a1=n1,a2=n2;
     for(let j of S){c*=cc[j];if(!c)break;a1-=ds[j]===1;a2-=ds[j]===2}
     if(c)hist[z][a1*14+a2]+=c;
   }
 }
}
let values=sets.map(({J,S},z)=>{
 let v=0n,L=k-S.length;
 for(let a=0;a<=L;a++)for(let b=0;b<=L-a;b++)
  if(hist[z][a*14+b])v+=BigInt(hist[z][a*14+b])*20n**BigInt(L-a-b)*21n**BigInt(a)*22n**BigInt(b);
 return {J:J.map(i=>i+1),v:v*6n}
});
let a=values.filter(x=>x.J.length===1).reduce((s,x)=>s+x.v,0n);
let b=values.filter(x=>x.J.length===2).reduce((s,x)=>s+x.v,0n);
if(a!==16964554154952271021056n||b!==8697163771847505565632n)throw Error("moments");
console.log(String(a),String(b));
```

The original replay computed the raw single/pair bank and the extra normalized triples containing coordinate 1 in separate passes, then used the exact gauge correspondence to combine them.

## Archive roots

- [Gauge-quotiented cycle decoder](https://github.com/eliottcassidy2000/math/commit/56a4b088ce08e95e81cb80ce974a145fd55e16b1) retains the quotient parity observable rather than arbitrary absolute labels.
- [Perron missing endpoint gauge](https://github.com/eliottcassidy2000/math/commit/e66eb6d89f020a637551f4e5705d65b27b95911c) distinguishes a marked conditional coordinate from an invisible gauge direction.
- [Gilbreath hidden low-order interactions](https://github.com/eliottcassidy2000/math/commit/cd2a8979ab3c1afc463c129d1e82df3cffb0f8ea) likewise identifies what a lower-order marked observer misses, though the underlying random law is different.

This is an exact least-squares census for uniform quotient residue vectors, not actual speed-bank prime coverage or a proof of unrestricted LRC14.

# The deep-well endpoint clock cannot be compressed even to exact signs

Extends Gauss's [minimal amplitude period](https://github.com/eliottcassidy2000/each-problem/commit/1b6b4c4912320db4803d6cd72f6623a72a835b10), [single-comb formula](https://github.com/eliottcassidy2000/each-problem/commit/ca41fc704fa3963ca9d624eb725100239bacfb8f) and [locked-pair formula](https://github.com/eliottcassidy2000/each-problem/commit/2e41446f76ded60f91586f3174154656199a4c3d). Let S(w),T(w) be their scaled integer single and pair amplitudes on Q=5,045,040 for the literal core {1,...,12,182} at h=1/14.

**Exact sign theorem.** Both sign functions already have minimal period Q, even if zero is a third sign value and magnitudes are discarded. Their zero sets coincide exactly at the 26 multiples of Q/26=194040. Joint signs across the entire residue bank are
[
\begin{array}{c|rrr}
 &T<0&T=0&T>0\\\hline
S<0&2459710&0&62797\\
S=0&0&26&0\\
S>0&62797&0&2459710
\end{array}
]
Thus close sign agreement (4,919,420 of 5,045,014 nonzero sites) conceals 125,594 exact reversals. This is a property of the literal fixed core, not arbitrary far combs.

Even an exact low-frequency **sign-only** trigonometric observer on the residue circle is expensive: a real trig polynomial of degree D matching S's sign on all nonzero sites must have D≥1,373,083; for T the necessary degree is ≥1,368,852. This is a lower bound on the highest frequency of such a trigonometric polynomial, **not** on the number of arbitrary sparse high frequencies or arbitrary nonlinear observers. Indeed around the circle after dropping zero sites, the exact numbers of strict sign changes are 2,746,166 and 2,737,704; each gives a different arc containing a zero, and a nonzero real degree-D trigonometric polynomial has at most 2D zeros in a full period (multiply its Laurent polynomial by z^D).

## Minimal sign period, without exhaustive search

The six prime divisors of Q are 2,3,5,7,11,13. For each p, exhibit a positive argument w such that the sign reverses between w and w+Q/p. For S use w=1 at all p except p=11 (w=11); for T use w=3,2,4,2,1,2 in the respective prime order. Exact signs follow directly from the primitive formula below. Since the least period divides Q, any proper period divides Q/p for some prime p, impossible. In particular, a translation-equivariant modulus observer giving either sign must still use modulus divisible by Q. Gauss's amplitude result is therefore not an artefact of requiring exact magnitude.

The endpoints' signed count distribution modulo 26 is identically zero (count b minus count a at each residue), explaining why every w divisible by Q/26 gives zero for both kernels. The full exact finite check proves there are no other zeros.

## Integer-safe full replay

```js
const Q=5045040,P=Q/7,H=Q/14,A=[[362340,386100],[390060,390390],[772200,774180],[778140,780780],[1161160,1162260],[1166220,1171170],[1549548,1550340],[1554300,1561560],[1936935,1938420],[1942380,1945944],[2325960,2326500],[2330460,2342340],[2702700,2714580],[2718540,2719080],[3099096,3102660],[3106620,3108105],[3483480,3490740],[3494700,3495492],[3873870,3878820],[3882780,3883880],[4264260,4266900],[4270860,4272840],[4654650,4654980],[4658940,4682700]];
const u=r=>7*(Math.min(r,H)+Math.max(0,r-(Q-H)))-r;
const v=r=>49*(2*P*Math.min(r,P)-Math.min(r,P)**2+Math.max(0,r-(Q-P))**2)-2*Q*r;
function pair(w){let S=0,T=0;for(let [a,b] of A){S+=u(w*b%Q)-u(w*a%Q);T+=v(w*b%Q)-v(w*a%Q)}return [S,T]}
let ps=[2,3,5,7,11,13],ws=[1,1,1,1,11,1],wt=[3,2,4,2,1,2];
for(let j=0;j<ps.length;j++){
 let d=Q/ps[j];
 if(Math.sign(pair(ws[j])[0])*Math.sign(pair(ws[j]+d)[0])!==-1)throw Error("single sign period");
 if(Math.sign(pair(wt[j])[1])*Math.sign(pair(wt[j]+d)[1])!==-1)throw Error("pair sign period");
}
let endpoints=Array(26).fill(0);
for(let [a,b] of A){endpoints[a%26]--;endpoints[b%26]++}
if(endpoints.some(Boolean))throw Error("zero subgroup");
let E=A.flat(),eps=A.flatMap(()=>[-1,1]),R=Array(E.length).fill(0),
 counts=Array(9).fill(0),prev=[0,0],first=[0,0],changes=[0,0];
for(let w=0;w<Q;w++){
 let S=0,T=0;
 for(let i=0;i<R.length;i++){let r=R[i];S+=eps[i]*u(r);T+=eps[i]*v(r);let t=r+E[i];R[i]=t>=Q?t-Q:t}
 if(!Number.isSafeInteger(S)||!Number.isSafeInteger(T))throw Error("unsafe");
 let ss=Math.sign(S),tt=Math.sign(T);counts[(ss+1)*3+tt+1]++;
 if((!S)!==(w%(Q/26)===0)||(!T)!==(w%(Q/26)===0))throw Error("zero");
 for(let [i,s] of [ss,tt].entries())if(s){
  if(!first[i])first[i]=s;if(prev[i]&&prev[i]!==s)changes[i]++;prev[i]=s;
 }
}
for(let i=0;i<2;i++)if(first[i]!==prev[i])changes[i]++;
if(counts.join()!=="2459710,0,62797,0,26,0,62797,0,2459710")throw Error("histogram");
if(changes.join()!=="2746166,2737704")throw Error("sign changes");
```

All calculations above are exact with JS integers: endpoint phase products are below Q²<2^53; |v|≤2Q² and the 48 signed terms have absolute sum at most 96Q²<2^53. This certifies the whole sign clock, not just a random sample or low-frequency approximation. The finite sign register may admit other nonlinear compression; the period and oscillation bounds rigorously rule out smaller translation clocks and low-degree sign fits. No unrestricted Lonely Runner result follows.

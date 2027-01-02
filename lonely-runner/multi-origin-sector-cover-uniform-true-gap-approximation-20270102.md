# Transfer 2548 — Multi-origin sector cover approximates the true max-gap event uniformly in height

Source [mac-mini S27](https://github.com/eliottcassidy2000/math/commit/9cedcd7d0650745db49e56bd42a99dd6dba2de66) records the exact k=8 shortfall in the p0-only Bonferroni route: 2243/5880−481/1470=319/5880<14249/252252. Its valid true-gap route needs further analytic nodes. Here an intermediate sector cover register repairs the bounded numerical shortfall and admits a universal width-independent approximation to the true event.

## 1. A finite multi-origin cover

Let q≥2, F an integer offset set of size k≥q. At t∈[0,1], let D be the event that the largest cyclic gap between phases frac(f t) is at most 1/q. For a positive integer r, define D_r as the condition that all q half-open sectors of length 1/q contain a phase, simultaneously at the r origins j/(qr), j=0,...,r−1. D_1 is the original p0 cover event at the zero origin.

Equivalently every half-open window of length 1/q starting on the qr-grid is occupied. In terms of phase-bin labels floor(qr frac(f t)), all cyclic gaps between *occupied integer bins* must be ≤r (ties allowed). This is just the statement that there is no run of r consecutive empty bins.

For arbitrary integer F, we have

D ⊆ D_r ⊆ {maxgap≤1/q+1/(qr)}.

Indeed an empty half-open window of length 1/q requires a strictly longer actual adjacent phase gap (the right endpoint of an exactly matching gap may be excluded, but the left is included, so an empty window of exactly that gap length is impossible). Conversely a gap strictly larger than 1/q+1/(qr) contains an entire qr-grid-started half-open window strictly inside the gap; one can choose the next grid start after its left endpoint. This violates D_r. If r divides s then D_s⊆D_r because all tested starts remain in the refined grid.

Let B be the distinct positive integer differences of F. A point in D_r\D has an actual adjacent oriented gap in (1/q,1/q+1/(qr)]. That is the fractional part of some signed difference times t. For every nonzero integer difference d, frac(dt) is uniform under Lebesgue measure. By the union bound over the signed difference bank,

0≤μ(D_r)−μ(D)≤min(1, 2|B|/(qr))≤min(1,k(k−1)/(qr)).

This is an explicit **height-independent** error, valid for every integer offset set, not just a sampled base or a fixed width. In particular taking dyadically increasing r yields a nested convergence to the true measure with this quantitative error. For q≥2 the bound applies without an endpoint correction (all equalities have measure zero except constant zero phase differences, which cannot create a positive gap).

For any additional measurable witness restriction G_P, the same absolute difference bounds μ(G_P∩D_r)−μ(G_P∩D); this is a uniform approximation, not an assumption of independence.

## 2. Numerical repair of the bounded k=8 shortfall

Exact census of all 3,431 primitive anchored eight-point banks F⊆[0,14] containing 0. Partition time at all j/(7re) with e=1,...,14, and evaluate all sets at exact rational cell midpoints by the occupied-bin gap test. The common integer length grid is 7r·lcm(1,...,14).

| origins r | global cells | largest μ(D_r) | maximizing F | number of ties |
|---|---:|---|---|---:|
|1|448|481/1470|[0,7]|1|
|2|896|577/2940|[0,7]|1|
|3|1344|346/2205|[0,7]|1|
|4|1792|9/70|[0,7]|1|

Here [0,7] denotes all eight consecutive integers. The r=1 result reproduces the archived failing cap. The additional half-sector origin, r=2, alone gives

2243/5880−577/2940−14249/252252=324691/2522520>0.

Thus replacing p0 by the intersection of two explicitly marked sector-cover events repairs the bounded k=8 Bonferroni margin (approximately .128717 rather than −.00224). By inclusion D⊆D_2 this is a certified bounded lower bound on the witness intersection whenever the corresponding G_P cap hypothesis holds. It does not prove a global bound on μ(D_2), and is not an assertion that the original p0 simplification was valid.

## 3. Replay

All cell masses are exact integers; final cap comparisons are BigInt. The 3,431 count excludes the single nonprimitive anchored even AP in the width-14 bank (3432 total). The maximum and AP values match at every tested r.

```js
const replay=()=>{
const gcd=(a,b)=>b?gcd(b,a%b):a,L0=360360; // lcm 1..14
let n=14,k=8,q=7,sets=[];for(let m=0;m<(1<<n);m++){let E=[0];for(let i=0;i<n;i++)if(m>>i&1)E.push(i+1);if(E.length===k&&E.reduce(gcd,0)===1)sets.push(E)}
let result=[];for(let r of [1,2,3,4]){let Q=q*r,L=L0*Q,C=new Set([0,L]);for(let e=1;e<=n;e++)for(let j=0;j<=Q*e;j++)C.add(j*(L/(Q*e)));C=[...C].sort((a,b)=>a-b);let out=new Float64Array(sets.length),bins=new Uint8Array(n+1);
for(let j=1;j<C.length;j++){let s=C[j]+C[j-1],w=C[j]-C[j-1];for(let e=1;e<=n;e++)bins[e]=Math.floor(Q*((e*s)%(2*L))/(2*L));for(let z=0;z<sets.length;z++){let a=sets[z].map(e=>bins[e]).sort((a,b)=>a-b),ok=Q-a.at(-1)<=r;for(let i=1;i<a.length&&ok;i++)ok=a[i]-a[i-1]<=r;if(ok)out[z]+=w}}
let max=Math.max(...out),ix=out.indexOf(max),g=gcd(max,L);let AP=out[sets.findIndex(E=>E.every((e,i)=>e===i))];result.push({r,L,cells:C.length-1,max:[max/g,L/g],AP:[AP/gcd(AP,L),L/gcd(AP,L)],peak:sets[ix],ties:out.filter(x=>x===max).length,passes:out.every(x=>BigInt(x)*5880n*252252n<=BigInt(L)*(2243n*252252n-14249n*5880n))})}return {sets:sets.length,result};
};
console.log(replay());
```

Archive lenses: [S27 exact p0 failure](https://github.com/eliottcassidy2000/math/commit/9cedcd7d0650745db49e56bd42a99dd6dba2de66), [S26 literal GOOD carrier](https://github.com/eliottcassidy2000/math/commit/e37be4b99229c77dd3aa281bfac2988a8f5aeea9), [S22 signed resonance tail](https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184). The [sharp critical-q maxgap theorem](https://github.com/eliottcassidy2000/each-problem/commit/3b1662b96402bf41c00e703fe9202b01b9b2dbf9) gives finer behavior at exactly q phases; the [repaired spreading counterexample](https://github.com/eliottcassidy2000/each-problem/commit/9edbc6d6b831e2e7ff1f3b9deddf8085d92bf42f) explains why an observer hierarchy is preferable to unsupported monotonicity. Remaining obligations include the all-height envelope and actual THM527 glue. No unrestricted LRC theorem or fresh Lean build.

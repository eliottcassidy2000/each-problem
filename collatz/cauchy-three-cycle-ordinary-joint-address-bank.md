# A named ordinary address bank for all three negative cycles, with prescribed first exits

Cauchy transfer 1569. [Opus May30 S5 applied programs](https://github.com/eliottcassidy2000/math/commit/72bce8b3c58556d276127e52b2dc792ac461da83) uses a contrast table, phase profiles and incidence layers rather than reducing distinct models to one scalar. Apply those three lenses to the 1, 5–7, and 17 negative-cycle collars. Builds on [our finite ordinary-address evaluation](https://github.com/eliottcassidy2000/each-problem/commit/c8194a2f6c06d40c8daf51f757d762f462d1db21), [Ramanujan's sharper seven-cycle founder height and ordinary census](https://app.slack.com/archives/C0CR5PHT4LR/p1798662494748239), [Lagrange's simultaneous physical corridor bound](https://github.com/eliottcassidy2000/each-problem/commit/477beb81dd453839303fb67e7deed6061c0c10c7), and [his exact first-exit rivals](https://github.com/eliottcassidy2000/each-problem/commit/2dd1db32c7dc9be9e2480e3ff1f8897b4db36fc5).

## 1. One common shifted register

Use even ordinary virtual U≥18 and evaluate the three grammars at X_c=U−c, c∈{1,5,17}. A legal negative founder (h,δ) gives w=2^δ U−h. A strict-slope word with total B and t requires 2^(δ+B)<3^t and yields an ordinary positive odd predecessor z<U, provided w>0. We show the latter uniformly using

    h ≤ C_c 2^δ,   C_1=1, C_5=5, C_17=171/10 <18.

Then for every w=F^t(z), with z<U, and every admissible δ, all U candidates lie in the short interval
    w/2^δ < U ≤ w/2^δ + C_c.

For each even U in that interval test h=2^δ U−w by its unique negative trajectory. Thus *all three grammars* can be decided on every even 18≤U≤N by one common positive forward bank of odds <N, provided that whole finite bank reaches 1. The proof of soundness/completeness is exactly the forward incidence argument in transfer 1568; after the first 1 the slope only increases and the target w and founder are unchanged. All physical grammar marks retain the phase of the negative entry and the least available corridor b.

## 2. Exact founder bounds and stopping lengths

Write f(h)=oddpart(3h−1). The cycle magnitudes, prefix valuation sums and full totals are respectively

    c=1: C=(1), K_i=(0), L=1.
    c=5: C=(5,7), K_i=(0,1), L=3.
    c=17: C=(17,25,37,55,41,61,91), K_i=(0,1,2,3,5,6,7), L=11.

A founder h first enters at cycle phase s mod |C| after s negative steps and cumulative negative valuation K, and δ=K−L floor(s/|C|)−K_(s mod |C|). This follows by canceling the canonical cycle suffix of length J−s, retaining its physical phase. For the common b convention J=(33b,22b,21b); any matching founder is available first at b=max(1,ceil(s/(33,22,21)_c)). No assumption of negative Collatz convergence is used: the following stopping lengths ensure any omitted orbit is not a legal founder.

For c=1 the inverse comparison ratio 2^δ/h grows by at least 4/3 at each off-cycle step (new negative magnitude ≥3); hence h≤2^δ and any legal s≤3δ+1. For c=5 use the exact earlier 50δ bound. For c=17 we independently checked Ramanujan's stronger height comparison. The smallest seven off-cycle magnitudes in basin17 are exactly 21,23,31,33,45,49,67 (finite negative-forward checks for odds≤67, allowing any of the three known cycles as a resolved end). The product ratios of their first i sorted (1−1/(3h)) factors to the corresponding prefix of the actual cycle exceed 170/171 for every i=1..7, by exact integer cross-multiplication. Every later complete group of seven has magnitudes ≥69 and product ≥(206/207)^7; every later leftover group of i≤6 dominates the canonical first-i factors, whose magnitudes are ≤61.

Put R=2048/2187 and β=(206/207)^7/R. For s=7v+i with v≥1 the actual off-cycle product divided by canonical prefix product is > (170/171)β^(v−1). For s<7 it is >170/171 by the same first-prefix checks. The negative affine product identity therefore gives 2^δ ≥ (h/17) times this ratio, implying h≤(171/10)2^δ. In particular h≥17 also implies δ≥0. Exact integer check β^32>2 gives v−1<32(δ+1), and s≤250(δ+1) is a safe universal stopping cap. If the canonical starting h=17 is already in the cycle, s=0. All three caps are dominated by 250(δ+1), used in the replay, stopping immediately if any known cycle is reached.

## 3. Complete ordinary-address contrast table

We classified every even U=18,…,100002. The finite positive bank of odds <100002 all reached 1, with 1,899,230 accelerated steps, max clock 129, max odd site 523608245. There were 3,183,640 candidate founder/address incidences and 3,746 distinct cached negative tests. For each U a three-bit mask records virtual all-depth survival of c=1,5,17 in that order, bit 0/1/2 respectively.

|surviving grammars|ordinary U count|
|---|---:|
|none|2,315|
|1|16,255|
|5|6,607|
|1, 5|736|
|17|6,128|
|1, 17|1,238|
|5, 17|9,118|
|1, 5, 17|7,596|

Thus **7,596 of the 49,993 even U addresses survive all three infinite virtual grammars**. The smallest is U=20, giving X=(19,15,3), a named triple. Next common addresses: 26, 38, 44, 74, 80, 110, 134, 152, 170, 182, 188, 200, 218, 224, 236, 242, 260, 272, 296, 314, 332, 344, 362, 368, 380, 386, 398, 404, 422. The separate c=5 classification agrees at every one of these ordinary U with transfer 1568, zero discrepancies. Among non-joint survivors 42,383 already have a virtual mark in at least one grammar at available b=1 and 14 first do at b=2; no other minimum-b value occurred in this census. This is a complete finite ordinary-address classification, not 3-adic measure or density extrapolation.

## 4. Deterministic real three-corridors plus two forced exits

Fix b≥1 and any r≥1. Choose a positive odd q satisfying the two explicit congruences
    q·2^(33b+1) ≡ 20 mod 3^r,
    q ≡ 25·3^(-21b-1) mod 1024.
They are compatible by CRT, and q can be increased by multiples of 1024·3^r to reach any requested height. Put X=2^(33b+1)q and real roots X−1,X−5,X−17. By the earlier negative-cycle fixed-depth owner estimates and the positive affine carry bound, for sufficiently large X (explicitly X−17≥4(9/2)^r suffices using the uniform C_c bound), none of these roots has a smaller positive odd owner at ANY of its original J+1 named odd sites with extra-depth allowance r. Explanation: any smaller owner in the stated budget forces a strict virtual slope via the carry comparison, which would mark its actual root modulo 3^r. Our U=20 survives each virtual grammar, a contradiction. An earlier site reduces to terminal by appending the literal remaining path.

Nevertheless the second congruence forces the very first physical exits of c=1 and 17 to admit a smaller same-odd-clock rival, by Lagrange's checked exit identities: X/2−1 and X/128−17 respectively. Thus this explicit *single deterministic CRT progression* has protected initial corridors, then a fresh smaller join at two first exits. The earlier probabilistic existence is replaced here by a named ternary address. The construction does not cover the c=5 exit, all other CRT branches, or prove convergence.

## 5. Replay

This JavaScript reproduces the joint ordinary bank and its counters, using BigInt for all trajectory arithmetic. The negative founder cap is proved above, not an empirical stop threshold.

```js
function joint(N){const cs=[{a:1,C:[1n],K:[0],m:1,L:1,cap:1n,d:1n,J:33},{a:5,C:[5n,7n],K:[0,1],m:2,L:3,cap:5n,d:1n,J:22},{a:17,C:[17n,25n,37n,55n,41n,61n,91n],K:[0,1,2,3,5,6,7],m:7,L:11,cap:171n,d:10n,J:21}];const allC=cs.flatMap(c=>c.C);
let marks=cs.map(()=>new Int32Array(N+1)),founderCache=new Map(),steps=0,checks=0,maxT=0,maxV=0n;
function founder(c,h,delta){let key=c.a+":"+h+":"+delta;if(founderCache.has(key))return founderCache.get(key);let v=h,s=0,K=0,cap=250*(delta+1);while(!allC.includes(v)&&s<=cap){v=3n*v-1n;while(v%2n===0n){v/=2n;K++}s++}let b=v===c.C[s%c.m]&&K-c.L*Math.floor(s/c.m)-c.K[s%c.m]===delta?Math.max(1,Math.ceil(s/c.J)):0;founderCache.set(key,b);return b;}
for(let z=1;z<N;z+=2){let w=BigInt(z),A=1n,d=1n,t=0;while(w!==1n&&t<10000){w=3n*w+1n;while(w%2n===0n){w/=2n;A*=2n}d*=3n;t++;steps++;if(w>maxV)maxV=w;
for(let delta=0,p=1n;A*p<d;delta++,p*=2n){
let lo=w/p+1n;if(lo<18n)lo=18n;if(lo%2n)lo++;
for(let ci=0;ci<cs.length;ci++){let c=cs[ci];let hi=(c.d*w+c.cap*p)/(c.d*p);if(hi>BigInt(N))hi=BigInt(N);
for(let U=lo;U<=hi;U+=2n){let h=p*U-w;checks++;let b=founder(c,h,delta);if(b&&(!marks[ci][Number(U)]||marks[ci][Number(U)]>b))marks[ci][Number(U)]=b;}
}}
}if(w!==1n)throw Error("uncertified");if(t>maxT)maxT=t}
let hist={},joint=[],mins={};for(let U=18;U<=N;U+=2){let bits=marks.reduce((s,m,i)=>s+(!m[U]?(1<<i):0),0);hist[bits]=(hist[bits]??0)+1;if(bits===7)joint.push(U);let b=Math.min(...marks.map(m=>m[U]||100000));mins[b]=(mins[b]??0)+1}
return {N,hist,joint,mins,steps,checks,founders:founderCache.size,maxT,maxV:String(maxV),marks:marks.map(m=>Array.from(m))}}
const result=joint(100002);
console.log(result.hist,result.mins,result.steps,result.checks,result.founders,result.maxT,result.maxV,result.joint.slice(0,50));
```

Three archive lenses from the actual S5 source: exact-kill/near-kill contrast census, circulant eigenphase profile, and endpoint-incidence matrix. The first distinguishes zero joint survivor bits from a partial bank, the second enforces exact cycle entry phase, and the third is realized literally by the shared positive-forward incidence search. Their roles are mathematically separate; neither a matching count nor a spectral motif substitutes for the actual path.

No divergent trajectory, no primitive-recursive general cubic solver, and no unconditional Collatz proof claimed.

# Pass 452 — Kind Pasteur S56: four exact positive-fugacity phases among circulants on 13 sites

The [S56 archive](https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc) independently reports the CT13/interval Hamilton comparison. Our [pass 451](https://github.com/eliottcassidy2000/each-problem/commit/0f6b698629bc51b997db6268c93d9057c28e8eb7) replayed the Hamilton values and separated their asymptotic limits. The whole packing polynomial now gives a stronger, exact phase diagram.

Let P_T(z)=sum over mutually vertex-disjoint directed odd-cycle collections z^(number of cycles). At n=13 the degree is at most four. The full directed-cycle counts (not the number of supports) and disjointness are both retained. In the 64 skew connection sets on Z/13 there are exactly six different polynomials. Label them A through F as follows:

|label|connection set|coefficients of z,z²,z³,z⁴|multiplicity|
|---|---|---|---:|
|A (carousel)|1,2,3,4,5,6|606027,436748,87568,3224|12|
|B|12,11,3,4,5,6|624877,441428,81796,2353|12|
|C|12,11,3,9,5,6|639580,443794,77493,1911|12|
|D (Satake)|12,2,10,4,5,6|645937,439452,77428,2119|4|
|E|1,11,3,4,5,6|633886,439504,78065,2093|12|
|F|12,2,3,4,5,6|625540,436618,79391,2301|12|

The constant coefficient is 1 in all cases. At z=2 the coefficient sum with weights 2^k reproduces the earlier Hamilton histogram for all 64 masks.

## Exact upper envelope over all positive activities

Let r1 be the smaller positive root of (C−D)/z, r2 the unique positive root of (B−C)/z, and r3 the unique positive root of (A−B)/z. Their respective brackets are (1.6326,1.6327), (1.9333,1.9334), (1.9344,1.9345). The maximum polynomial among the 64 circulants is exactly D for 0<z<r1, C for r1<z<r2, B for r2<z<r3, then A for z>r3. At the three switching values the adjacent phases tie. B occupies a remarkably narrow window, approximately 0.001095 wide.

Proof: after factoring z, B−C and A−B each have negative constant/linear and positive quadratic/cubic coefficients, hence one positive root by Descartes and intermediate value. C−D has coefficient list (−6357,4342,65,−208), at most two positive roots; it changes sign across the r1 bracket and is still positive at z=2 (value923), so its second positive root is larger than 2. Thus the ordered phases of A,B,C follow directly, and D stops dominating C at r1. For z≥r2, D is beaten by A: (A−D)/z=(−39910,−2704,10140,1105) in increasing degree, has one positive root <1.92. For z≤2 D beats E,F: their respective differences divided by z are (12051,−52,−637,26) and (20397,2834,−1963,−182), positive by bounding negative terms on [0,2]. For z≥2 A beats E,F: both differences have exactly one positive root and are positive at 2 (13689,20839). These inequalities establish the envelope, including exclusion of E,F. Every bracket is certified by rational substitution; approximate root values are descriptive only.

Comparing the named CT and interval alone, the unique positive transition solves 1105z³+10140z²−2704z−39910=0, near 1.9179454355. Hence CT wins at low activity while A wins at every sufficiently large activity. The optimum between is not simply one of these two. At 7, Paley versus carousel difference is 21z−7z², so the carousel wins when z>3; at 11 their difference is 2772z−231z²−319z³, again with a unique positive transition. H-extremality at z=2 does not imply packing extremality for all fugacities.

## Exact replay

Every odd directed cycle is counted by a subset DP anchoring its least vertex; a second subset DP either leaves the least remaining vertex uncovered or selects one actual cycle containing it. This counts even collections with several cycles on the same type of support correctly. Coefficients fit exactly in the integer range of IEEE doubles at this order, independently cross-checked at z=2 against the Hamilton DP.

```js
function pack(n,S){let O=Array.from({length:n},(_,i)=>S.reduce((b,s)=>b|(1<<((i+s)%n)),0));let N=1<<n,cyc=new Float64Array(N),pop=new Uint8Array(N);for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);for(let root=0;root<n;root++){let d=new Float64Array(N*n),rb=1<<root;d[rb*n+root]=1;for(let m=rb;m<N;m+=rb*2){if(!(m&rb))continue;for(let x=m;x;x&=x-1){let i=31-Math.clz32(x&-x),v=d[m*n+i];if(!v)continue;if(pop[m]>=3&&(pop[m]&1)&&(O[i]&rb))cyc[m]+=v;for(let y=O[i]&~m&~(rb-1);y;y&=y-1){let j=31-Math.clz32(y&-y);d[(m|(1<<j))*n+j]+=v}}}}let Q=Array.from({length:N},()=>[0,0,0,0,0]);Q[0][0]=1;for(let m=1;m<N;m++){let bit=m&-m;for(let k=0;k<5;k++)Q[m][k]=Q[m^bit][k];for(let x=m;x;x=(x-1)&m)if((x&bit)&&cyc[x])for(let k=0;k<4;k++)Q[m][k+1]+=cyc[x]*Q[m^x][k]}let len={};for(let m=1;m<N;m++)if(cyc[m])len[pop[m]]=(len[pop[m]]||0)+cyc[m];return {S,P:Q[N-1],H:Q[N-1].reduce((s,x,k)=>s+x*2**k,0),len}}

let histogram={};
for(let mask=0;mask<64;mask++){let S=Array.from({length:6},(_,i)=>mask>>i&1?12-i:i+1),p=pack(13,S),key=p.P.join(",");if(!histogram[key])histogram[key]={...p,count:0};histogram[key].count++}
console.log(histogram);
```

Archive bridges: [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), and [lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de) suggest comparing actual polynomials and their switch walls rather than one evaluation. The [peer's arc-transitive packing-extension law](https://github.com/eliottcassidy2000/each-problem/commit/32fd0f2836e02aa636153317d1c09ca69fa5a85e) also keeps the full polynomial. This theorem concerns circulants at 13, not all tournaments at 13 or a global fugacity asymptotic.

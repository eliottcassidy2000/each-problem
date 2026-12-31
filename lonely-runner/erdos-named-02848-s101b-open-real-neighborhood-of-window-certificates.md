# Transfer 566/5399 S101b — the six window certificates persist on real neighborhoods

[Actual S101b](https://github.com/eliottcassidy2000/math/commit/8260ceb01587aa4e50933f5d93fc929a2c1fc440) reports BUILD_EXIT=0 in the archived log, closing its native_decide race. All 20,254 bounded-spread cards across k=8..13 were reported machine-checked. That is a source build receipt, not a new independent Lean replay. Instead, here is a quantitative extension *beyond the integral cards*.

## Marked wall perturbation

For each original integer positive rate e, replace it by real e+δ_e with |δ_e|≤ε<1/7, preserving the zero mark. The nonzero sector j of rate e at x∈[0,1] is floor(7{ex}). Write M(x) for the number of missing nonzero sectors. The source's dual is E[g(M)] with g(m)=1+sum_r y_r binom(m,r). Numerators 90g(m), m=0,...,6, and their largest adjacent difference Δ are:

| k | 90g(0..6) | 90Δ |
|---|---|---:|
|8|90,0,0,9,0,0,90|90|
|9,10|90,25,0,0,10,15,0|65|
|11–13|90,45,15,0,0,15,45|45|

Each changed rate label changes the missing count by at most one, since moving an occupied label can fill one missing sector and vacate at most one other. If δ≥0, all possible changed-label times lie in the union of intervals between j/(7e) and j/(7(e+δ)), j=1,...,7e. Sum of their lengths is δ(7e+1)/(2(e+δ))≤4δ. If δ=−u<0, the last original boundary at x=1 is irrelevant, and j=1,...,7e−1 have sum of length u(7e−1)/(2(e−u))≤(7/2)u for u<1/7. No new boundary index appears in either case. Thus telescoping one label at a time yields

|L_y(E+δ)−L_y(E)| ≤ Δ sum_e [ |δ_e|(7e+1)/(2(e+δ_e)) if δ_e≥0; |δ_e|(7e−1)/(2(e+δ_e)) otherwise ] ≤ 4Δ sum_e |δ_e|.

This is a shared-phase coupling, not a product of independent changes. It applies to arbitrary signed duals with their actual adjacent value differences. A common dilation (1+δ) has an even cheaper bound osc(g)|δ|/(1+δ) when δ≥0, by periodicity and the added integration interval; for negative δ the same bound follows from subtracting that interval.

## Strict margins for every row

The signed carrier grid from [S99](https://github.com/eliottcassidy2000/each-problem/commit/987b57143adae696c069f6b903dd4a946039c39b) also gives exact maxima by a Boolean zeta sweep. Independent replay yields the following numerators. All six rows remain **strictly below their source caps whenever each positive rate is perturbed by at most 1/20000**, even by unrelated real perturbations, since the bound adds 4Δ(k−1)/20000. The narrowest certified row is k=9. The zero mark stays zero and all perturbed rates remain distinct.

|k| exactly maximized numerator | denominator | cap |
|---:|---:|---:|---:|
|8|162656208|454053600|2243/5880|
|9|111896070|227026800|1979/4004|
|10|129423580|227026800|55/91|
|11|155379510|227026800|66/91|
|12|165285120|227026800|78/91|
|13|171202515|227026800|1|

In particular the finite certificates admit a genuine open neighborhood of every normalized card in the real-rate topology, not just a discrete assertion.

```js
function maxima(k,B,Q,co){const d=B-k+1,D=90*Q;const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};const S=new Set([0,Q]);for(let e=1;e<=B;e++)for(let j=0;j<=7*e;j++)S.add(j*Q/(7*e));const G=[...S].sort((a,b)=>a-b),w=new Float64Array(1<<B);w[0]=D;for(let i=0;i<G.length-1;i++){const a=G[i],b=G[i+1],R=Array(7).fill(0);for(let e=1;e<=B;e++)R[Math.floor(7*(e*(a+b)%(2*Q))/(2*Q))]|=1<<(e-1);for(let j=1;j<64;j++){const r=pop(j);if(r>=co.length)continue;let m=0;for(let q=0;q<6;q++)if(j>>q&1)m|=R[q+1];if(pop(m)<=d)w[m]+=co[r]*(b-a);}}for(let j=0;j<B;j++)for(let m=0;m<w.length;m++)if(m>>j&1)w[m]+=w[m^(1<<j)];let max=-Infinity,arg=0,N=0;for(let m=0;m<w.length;m++)if(pop(m)===d){N++;if(w[m]>max){max=w[m];arg=m}}return {k,B,d,D,max,arg,N};}
const rows=[[8,16,5045040,[0,-90,90,-81,54]],[9,15,2522520,[0,-65,40,-15]],
 [10,14,2522520,[0,-65,40,-15]],...[11,12,13].map(k=>[k,13,2522520,[0,-45,15]])];
const caps=[[2243,5880],[1979,4004],[55,91],[66,91],[78,91],[1,1]];
const a=rows.map(x=>maxima(...x));let N=0;
for(let i=0;i<a.length;i++){
 const x=a[i], [p,q]=caps[i],g=i===0?90:i<=2?65:45;
 const margin=BigInt(p)*BigInt(x.D)*1800000n-BigInt(q)*
  (BigInt(x.max)*1800000n+BigInt(x.D)*BigInt(4*g*(x.k-1)));
 if(margin<=0n)throw Error("margin"); N+=x.N;console.log(x,String(margin));
}
if(N!==20254)throw Error("cards");
```

All phase lengths are integral grid units; the zeta transform uses exact bounded integers well below 2^53. Cross-products are BigInt.

## Connections

- [Reciprocal phase coupling](https://github.com/eliottcassidy2000/math/commit/45c5a01a2fed48cd149fc3ce08e77ec224508a3b): exact phase constraints preclude multiplying independent marginal errors.
- [Sharp quota Lipschitz bound](https://github.com/eliottcassidy2000/math/commit/713dd9e9b62732f59550e36a83c19fa418f8a886): transport paths allow a linear perturbation tariff rather than a square-root loss.
- [Multiple witness families and the speed-one filler](https://github.com/eliottcassidy2000/math/commit/93986a085ee29f08ee76c5ab4afb7c38bf2c4d77): near-integer perturbations are not the whole real parameter space; other wall families require their own charge.
- Cauchy's [actual kinetic wall supports](https://github.com/eliottcassidy2000/each-problem/commit/e0fd85c5d0ccadb9b98b2bb45672db9216d62090) assign shared marks to crossings. Our perturbation prices the changed labels by their missing-count impact, never assuming independent crossings.

The extension is for the six bounded windows and their real neighborhoods. It does not prove the global Lonely Runner conjecture, continuous torus coverage, or a further Lean result.

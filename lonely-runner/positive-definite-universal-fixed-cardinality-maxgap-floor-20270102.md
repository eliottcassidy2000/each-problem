# Transfer 2553 — Genuine height-independent max-gap lower bound via torus autocorrelation

Source [mac-mini S32](https://github.com/eliottcassidy2000/math/commit/6595d3bff5b5d0c0517e9603ca40e5b4ee7a621a) reports a proposed universal Farey floor 3/π² and a sampled proof structure. Its proof obligations remain: fixed denominators b<7 alone give only finitely many collars, whose widths can shrink as 1/W, so a Mertens asymptotic for growing denominator banks does not establish that particular constant. We supply an unconditional, admittedly weaker, height-independent floor for every fixed cardinality and identify the literal limitation of the cardinality-free claim.

## 1. Positive-definite geometric floor

Let E contain k≥2 distinct integer offsets, and let G(t) be the maximal cyclic gap of their phases. For 0<λ<1 define GOOD_λ={t:G(t)>λ}. For each r, 2≤r≤k, put

δ_r=(1−(k−r+1)λ)/2.

Whenever δ_r>0 (and hence δ_r<1/2), we have the exact uniform lower bound

μ(GOOD_λ) ≥ r δ_r^(r−1).

Thus take the maximum over such r. For λ=1/q and k=q the sharper exact measure-one theorem of [transfer 2547](https://github.com/eliottcassidy2000/each-problem/commit/3b1662b96402bf41c00e703fe9202b09b9b2dbf9) supersedes this generic estimate for q integer.

Proof: select r marked offsets, translate the first to zero, and map t into the (r−1)-dimensional torus by their relative phases. Let A_δ be the open set of r phase configurations (including the anchored zero) that fit in some circular arc of length strictly less than δ. Its ambient Haar volume is r δ^(r−1). To see this, up to null configurations the leftmost point on the short arc is one of the r labeled points; the corresponding events that all points lie in the δ-arc beginning at that point are disjoint, since δ<1/2 gives a unique complementary gap of length>1/2. Each has volume δ^(r−1): for the anchor this is a product box, for any other chosen point its own coordinate must lie in a δ-interval before zero, and the remaining r−2 free coordinates each range over an arc of length δ.

The difference set A_δ−A_δ lies in configurations admitting an arc of length strictly less than 2δ. Indeed choose real representatives of both short arcs with zero represented by zero (translate the whole lifted interval by an integer if needed). Coordinatewise differences are contained in the real interval obtained by subtracting those two intervals, of length <2δ; reducing mod1 preserves its circular containment.

Use the normalized autocorrelation kernel

K(x)= μ(A_δ∩(A_δ+x))/μ(A_δ).

It is between zero and one and supported, in the positive-value sense, on A_δ−A_δ. Its Fourier coefficients on the torus are |1̂_Aδ(n)|²/μ(A_δ), nonnegative and absolutely summable by Parseval. The constant coefficient is μ(A_δ). Integrating K along the marked integer one-parameter subgroup retains exactly the Fourier characters with Σ n_i(e_i−e_0)=0; all have nonnegative coefficients. Hence the probability of the difference-set containment is at least ∫ K≥μ(A_δ)=r δ^(r−1). This handles any integer scale, gcd or arithmetic coincidences without assuming independence.

On this containment event the selected r phases have a complementary arc of length greater than 1−2δ_r=(k−r+1)λ. Inserting the other k−r actual phases splits that arc into at most k−r+1 subgaps. At least one is strictly larger than λ by averaging. This proves the bound.

For q=7, k=13, taking all r=13 gives μ(GOOD)> or equal to 13(3/7)^12=6908733/13841287201≈0.0004991395. This is much weaker than the proposed .304 but is unconditional and independent of W. The estimate can be combined with an *independently established* lower bound for the relative joint ratio; it is not itself a joint G_P floor.

## 2. The cardinality-free 3/π² assertion is false

For the consecutive AP E=[0,...,17] of size18, exact rational midpoint integration over the collision and ±1/7 walls gives

μ(GOOD_(1/7)(E))=314624/1072071≈0.2934731 < 3/π².

The strict inequality follows already from π<22/7, giving 3/π²>147/484≈0.3037. The exact same replay gives size13 477/1078≈.442486 (matching the source's sampled minimum), size14 .402637, size15 .372096, size16 .346484, size17 .305270, and size18 above. Thus this counterexample is to a cardinality-free statement, not to the conjectured constant within the intended ≤13 cluster domain. No counterexample is asserted there.

In fact consecutive sets of growing size have maxgap→0 for almost every phase t, by density of the irrational rotation orbit. Dominated convergence gives μ(GOOD_λ)→0 for every fixed λ>0. Hence no positive lower bound independent of both height and cardinality is possible.

## 3. Reproducer and scope

For each AP, split at every collision and oriented-distance threshold rational; between cuts the strict indicator is constant. Integer midpoints compare maxgap exactly; use BigInt fractions for the total.

```js
const replay=()=>{
const gcd=(a,b)=>b?gcd(b,a%b):a;
function frac(n,d){let g=gcd(n,d);return [n/g,d/g]}
function measure(E,q=7){let W=E.at(-1),D=new Set;for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)D.add(E[i]-E[j]);let map=new Map([["0/1",[0,1]],["1/1",[1,1]]]);for(let d of D)for(let j=0;j<=q*d;j++)if(j%q==0||j%q==1||j%q==q-1){let x=frac(j,q*d);map.set(x.join("/"),x)}let C=[...map.values()].sort((a,b)=>a[0]*b[1]-a[1]*b[0]);let num=0n,den=1n,count=0;for(let i=1;i<C.length;i++){let a=C[i-1],b=C[i],t=a[0]*b[1]+b[0]*a[1],L=2*a[1]*b[1],z=E.map(e=>e*t%L).sort((a,b)=>a-b),m=z[0]+L-z.at(-1);for(let j=1;j<z.length;j++)m=Math.max(m,z[j]-z[j-1]);if(q*m>L){let N=BigInt(b[0]*a[1]-a[0]*b[1]),B=BigInt(a[1]*b[1]);let n=num*B+N*den,d=den*B,g=gcd(n,d);num=n/g;den=d/g;count++}}return {num:String(num),den:String(den),val:Number(num)/Number(den),cells:C.length-1,count}}
let res=[];for(let n=13;n<=40;n++){let x=measure(Array.from({length:n},(_,i)=>i));res.push({n,...x});if(x.val<.304)break}return res;
};
console.log(replay());
```

Three archive lenses: [S32 proposed Farey floor](https://github.com/eliottcassidy2000/math/commit/6595d3bff5b5d0c0517e9603ca40e5b4ee7a621a), [S26 GOOD strict boundary](https://github.com/eliottcassidy2000/math/commit/e37be4b99229c77dd3aa281bfac2988a8f5aeea9), [S30 physical joint intersection](https://github.com/eliottcassidy2000/math/commit/1b87fd312d2162ff70023ed0edb4a8dcc7a0a063). The [uniform Fourier RMS](https://github.com/eliottcassidy2000/each-problem/commit/b01a74713e9b5bcfe9f32fa2ff16338ad4aa8484) uses frequency collision multiplicities; here nonnegative Fourier coefficients give a universal lower floor without cancellation. This is a separate unconditional component, not a proof of the historical high constant, the joint ratio, or LRC14.

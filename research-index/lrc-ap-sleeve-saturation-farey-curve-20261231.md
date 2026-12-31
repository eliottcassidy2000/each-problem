# Transfer 1981 (S578): exact AP sleeve saturation curve and its terminal arithmetic

Source [opus S578 sleeve saturation](https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858) and [archived sample](https://github.com/eliottcassidy2000/math/blob/279941250883f52d470d92bb666f21ff7eb06858/04-computation/lrc_sleeve_saturation_s578.py). The archive observed the descending saturation curve of the arithmetic progression at fixed target δ=1/(k+1). We give its exact all-order Farey formula, continuum limit, sharp terminal arithmetic, and proof that *every* AP sleeve is necessary, not merely the last one in a particular order.

For k≥2 put n=k+1 and let μ_j be the Lebesgue measure of t∈[0,1] for which ||vt||≥1/n for all v=1,...,j, j=1,...,k. The strict measure is the same (finitely many threshold equality points).

## 1. Exact saturation formula

Fix Farey neighbors a/b<c/d of order j, with 1≤b,d≤j, gcd=1, b+d>j, bc−ad=1. On their interval put α=bt−a, β=c−dt. The min norm over v≤j is exactly min(α,β). To see this, any fraction p/q with q≤j must lie outside the open Farey interval or at an endpoint. Express its pair (p,q) in the integral unimodular basis (a,b),(c,d). If the fraction is to the left, the coefficients A=cq−dp≥1, B=bp−aq≤0, giving qt−p=Aα−Bβ≥α; the right case is dual. Applying this to the nearest integer numerator for each q proves the lower bound, while the two named denominator runners give the upper bound.

Both α,β≥1/n exactly on the closed interval [a/b+1/(nb), c/d−1/(nd)] when nonempty. Hence
```
μ_j = Σ_{b,d≤j, gcd(b,d)=1, b+d>j} (1−(b+d)/n)_+/(bd).
```
Every ordered pair of adjacent denominators occurs once in the Farey sequence. In particular when 2j≤n, no positive-part clipping is needed and
```
μ_j = 1−(2/n) Σ_{b=1}^j φ(b)/b.
```
The first sum of full Farey interval lengths equals 1; the reciprocal denominator sum counts every interior fraction twice and each endpoint once, giving 2 Σφ(b)/b including φ(1)=1. Thus μ_1=1−2/n, exactly as the archive reported.

At j=k, every b+d≥k+1=n, so all interval lengths vanish. Safe points occur exactly where b+d=n, at the mediant with reduced denominator n. Conversely every reduced fraction with denominator n appears as one of these mediants. Thus the critical AP has exactly φ(n) weakly safe clock points, measure zero and radius 1/n.

### Every single deletion really is necessary

The descending saturation curve alone would not prove necessity of each sleeve. Let j be any removed speed in [1,n−1]. If j>n/2, t=1/j strictly clears every other speed because there is no other multiple of j and 1/j>1/n. If j≤n/2 choose
```
t=1/j+δ,   θ/(2j)<δ<min(θ/j,(1/j−θ)/(n−1)), θ=1/n.
```
This interval is nonempty since j<(n+1)/2. Every remaining multiple u≥2j satisfies θ<uδ<1−θ, and every nonmultiple had initial norm≥1/j and moves by less than 1/j−θ. Hence the full remaining board has positive strict measure. This proves every sleeve necessary independently of insertion order and for nonunit deleted labels as well.

## 2. Exact macroscopic saturation profile

Let j/k→α∈(0,1]. The Farey formula is a coprime Riemann sum, with normalized coordinates x=b/k,y=d/k, region 0<x,y≤α, x+y>α, x+y≤1 and integrand (1−x−y)/(xy). On compact subsets away from axes, Möbius inversion gives coprime density 6/π². At x≤η the constraint forces y∈[α−x,α], so integrand is O_α(1/x) and at most b admissible d values contribute for each b; both the discrete and continuous boundary have O_α(η) mass. This justifies the limit, including α=1 by continuity away from the axes.

Integrate the sum s=x+y. Its x range is [s−α,α], with inner integral 2 log(α/(s−α))/s. Consequently
```
F(α)=lim μ_j
 =(12/π²) ∫_α^min(2α,1) (1−s)/s · log(α/(s−α)) ds .
```
Let z=min(1,(1−α)/α). Substitution t=(s−α)/α gives
```
F(α)=(12/π²)[−log z log(1+z)−Li₂(−z)−α z(1−log z)].
```
The z=0 limit is defined by continuity. In the first half α≤1/2 this simplifies to the exact linear curve
 F(α)=1−12α/π²,
since Li₂(−1)=−π²/12. Thus the normalized early depletion slope is 12/π², not a fit to finite points.

Near terminal saturation α=1−ε with ε→0, the integral in t has integrand (1/(1+t)−α)log(1/t)=(ε−t+O(t²))log(1/t), and its upper endpoint ε/(1−ε). Integration gives
```
F(1−ε)=(6/π²) ε² log(1/ε)+(9/π²)ε²+O(ε³ log(1/ε)).
```
This is the macroscopic two-power/log terminal law.

## 3. The final discrete sleeve retains arithmetic invisible to that limit

The last nonzero prefix j=k−1 has exactly the denominator-sum k in its positive Farey terms. Symmetry gives
```
μ_(k−1) = 2/[k(k+1)] Σ_{1≤b<k, gcd(b,k)=1} 1/b.
```
By Möbius inversion the reduced harmonic sum is
```
(φ(k)/k)[log k + γ + Σ_{p|k} (log p)/(p−1)] + O(τ(k)/k).
```
Indeed Σ_{d|k} μ(d) H_(k/d−1)/d, with H_(m−1)=log m+γ+O(1/m) uniformly m≥1, gives this after collecting the divisor log terms. In particular along primes k the normalized final mass k² μ_(k−1)/log k→2, while along primorial k it tends to zero because φ(k)/k→0 and the prime correction ≤log k; the divisor remainder is negligible. Thus substituting ε=1/k into the macroscopic curve does not give a universal last-step constant. The arithmetic of the actual denominator order remains an extra register.

This also corrects a possible overinterpretation of the archive's no-slack criterion. Deleting any one AP sleeve does create strict safe measure, but the individual removed measure need not be comparable across prime and composite orders on the macroscopic scale.

## 4. Replay

Numerical only as a redundant check: exact rational formula evaluated with floating arithmetic agrees with direct complete rational breakpoint sweep to ≤7.8e−16 on 1,829 prefix configurations k2..60. Both use the exact integer endpoints; the proof above works rationally. Further k2000 prefix values at quarter, half and three-quarter are .69593825, .39214861, .12230725, and the last-step mass is about 1.8538e−6.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function formula(k,j){let n=k+1,z=0;for(let b=1;b<=j;b++)for(let d=Math.max(1,j+1-b);d<=Math.min(j,k-b);d++)if(gcd(b,d)===1)z+=(n-b-d)/(n*b*d);return z}
function sweep(k,j){let n=k+1,P=new Map([["0/1",[0,1]],["1/2",[1,2]]]);for(let v=1;v<=j;v++)for(let h=0;h<=v;h++)for(let s of[-1,1]){let a=n*h+s,b=n*v;if(a<=0||2*a>=b)continue;let g=gcd(a,b);a/=g;b/=g;P.set(a+"/"+b,[a,b])}let pts=[...P.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),z=0;for(let i=0;i<pts.length-1;i++){let [a,b]=pts[i],[c,d]=pts[i+1],x=a*d+c*b,y=2*b*d,safe=true;for(let u=1;u<=j;u++){let r=u*x%y;if(k+1>0&&n*Math.min(r,y-r)<y){safe=false;break}}if(safe)z+=2*(c*b-a*d)/(b*d)}return z}
let checks=0,err=0;for(let k=2;k<=60;k++)for(let j=1;j<=k;j++){let a=formula(k,j),b=sweep(k,j);if(Math.abs(a-b)>1e-10)throw Error([k,j,a,b]);err=Math.max(err,Math.abs(a-b));checks++}console.log({checks,error:err});
for(let k of [10,100,500,2000])console.log({k,quarter:formula(k,Math.floor(k/4)),half:formula(k,Math.floor(k/2)),threequarters:formula(k,Math.floor(3*k/4)),last:formula(k,k-1)});

```

Three archive lenses: [S578 sleeve saturation](https://github.com/eliottcassidy2000/math/commit/279941250883f52d470d92bb666f21ff7eb06858), [Farey φ(Q) insertion](https://github.com/eliottcassidy2000/math/commit/abe75417c85f503fb5bbcb0ddc6f5031d86e5c74), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). The previous [shifted AP constant](https://github.com/eliottcassidy2000/proven-conjectures/commit/48297b22da867e9c312378c12775f78df11fe336) averaged a moving observer instead; this proof keeps the observer fixed, exposing the exact saturation and terminal primes-vs-primorials boundary. This does not establish a general classification of all tight runner sets.

Independent audit confirms the Farey tent, both insertion formulas, individual deletion proof, coprime integral limit, near-terminal expansion and harmonic arithmetic.

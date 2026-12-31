# Transfer 1980 (S577): exact sum-free shifted-AP gap limit via Farey geometry

Source [opus S577](https://github.com/eliottcassidy2000/math/commit/e49412ee9ccfa5709d444f5d70da55d3b0b06524), [R4 circuit-free measure experiment](https://github.com/eliottcassidy2000/math/blob/e49412ee9ccfa5709d444f5d70da55d3b0b06524/04-computation/lrc_additive_circuit_AB_round4_s577.py). The archive's sum-free experiments suggested a positive measure floor, but neither three-term-free structure alone nor a general lower bound has been proved there. Here we solve a specific high-additive-energy yet sum-free family, by transferring the actual gap geometry into a two-dimensional averaging integral. This is an exact special-family theorem, not a general sum-free LRC result.

Let k≥2, δ=1/(k+1), and V_A={A+1,...,A+k} for positive integer A≥k. Its pair sums exceed its largest element, so it has no three-term additive fold (even a doubled term). Define
```
μ(A,k) = measure {t∈[0,1): ||(A+j)t||>δ for every j=1,...,k}.
```
We prove the fixed-k limit L_k=lim_{A→∞} μ(A,k), its exact rational Farey formula, and
```
lim_{k→∞} L_k
 = 1 + (6/π²)(5(log 2)²−7 log 2+1)
 = 0.118648447042949... .
```
In fact |μ(A,k)−L_k|≤3k(k+1)/(2A), so the same constant is the joint limit along A/k²→∞. It gives a concrete upper example for any universal sum-free lower measure conjecture, not its lower bound.

## 1. Shifted observer and a controlled equidistribution limit

Put φ=At mod1. For fixed t the safe φ measure of all points φ+j t (j=1,...,k) equals
```
Q_k(t)=Σ_{g∈circular gaps of {jt:0≤j<k}} (g−2δ)_+ .
```
Indeed each consecutive gap between phase points contributes its interior after excluding radius δ at both endpoints; shifting the point labels by one does not change their gap deck. Averaging over t and a freely uniform φ gives L_k=∫_0^1 Q_k(t)dt.

To justify the actual integer A limit with an explicit error, partition t into A cells, t=(l+φ)/A, 0≤l<A, 0≤φ<1, and compare each phase φ+j t with φ+j l/A. For each j the difference ranges from 0 to j/A. The two unsafe-boundary points in the phase circle can be crossed only if the frozen φ+j l/A is in their preceding arcs of length at most j/A each. Their union has φ-measure at most 2j/A, an upper bound also when the arcs wrap or exceed one turn. Sum over j: the change of the actual measure relative to the frozen average A⁻¹Σ_l Q_k(l/A) is at most k(k+1)/A. The fiber measure Q_k is Lipschitz with constant ≤2Σ_{j=1}^k j because translating each bad arc changes it in symmetric difference by at most twice the translation distance and a union change is bounded by the sum. Comparing the frozen average to ∫Q_k contributes at most k(k+1)/(2A). Together they prove the displayed error. No independence of the k phases was assumed.

## 2. Exact Farey deck: self-contained three-distance proof

Consider neighboring fractions a/b<c/d in the Farey sequence of order k−1. Thus b,d≤k−1, b+d≥k, bc−ad=1. For t strictly inside their interval put α=b t−a>0, β=c−d t>0. Among the k labelled points jt, 0≤j<k, the successor map is
```
j→j+b       if j+b<k
j→j−d       if j≥d
j→j+b−d     otherwise.
```
The first two domains are disjoint since b+d≥k. The three ranges [b,k−1], [0,k−1−d], [k−d,b−1] partition the label set. These permutation steps have positive forward arc lengths α,β,α+β, respectively. Their multiplicities are k−b,k−d,b+d−k, and their total length is dα+bβ=bc−ad=1. Each permutation cycle has positive integer winding, so the total winding one forces exactly one cycle traversing the whole circle once. Therefore these steps are exactly the ordered point-to-point gaps. This proves the required three-distance formula without assuming an unproved gap multiplicity.

The Farey interval length is 1/(bd). The respective gap lengths at its endpoints are (0,1/d),(1/b,0),(1/b,1/d). For an affine gap with endpoint values u,v, define
```
J_h(u,v)=average (gap−h)_+
 = [ (max(u,v)−h)_+²−(min(u,v)−h)_+² ] / (2|u−v|)   if u≠v,
 = (u−h)_+                                             if u=v.
```
Integrating the positive part of a line proves the identity. Every ordered coprime denominator pair with b,d≤k−1 and b+d≥k occurs once among Farey neighbors (the unique solution of bc−ad=1 in the unit interval; the b=d=1 case is k=2). Thus with h=2/(k+1),
```
L_k=Σ_{b,d≤k−1, b+d≥k, gcd(b,d)=1} (1/(bd)) [
    (k−b)J_h(0,1/d)+(k−d)J_h(0,1/b)
    +(b+d−k)J_h(1/b,1/d)].
```
All terms use rational numbers, so L_k is exactly rational for each k.

## 3. Scaling, coprime pairs, and closed constant

Put x=b/k, y=d/k, q=2k/(k+1). A summand above is k^{-2} times the corresponding function H_q(x,y) on the triangle x,y∈(0,1], x+y≥1. Here h scales to q and the three scaled endpoint pairs are (0,1/y),(0,1/x),(1/x,1/y), weighted respectively (1−x),(1−y),(x+y−1), then divided by xy. Away from the axes this function converges uniformly to H_2: J_q is an average of a positive affine part, continuously depending on its endpoints and q, including equal endpoints.

Near x=0, the triangle forces y≥1−x; for x<η≤1/10 and k sufficiently large, the first term vanishes because 1/y<q. The remaining two terms combine exactly to
```
H_q(x,y) = (1−q x)^2(2y−1)/(2 x y (y−x)).
```
Thus |H_q|≤C/x uniformly near this axis; for each b≤ηk there are at most b choices of d, so the whole boundary contribution to the sum, even ignoring coprimality, is O(η). The integral boundary has the same bound since y ranges over an interval of width x. By symmetry this handles both axes.

Away from the axes the coprime Riemann sum tends to (1/ζ(2)) times the integral: expand 1_{gcd(b,d)=1}=Σ_{e|b,d}μ(e), take the Riemann limit for each fixed e, and use the uniform bounded weight times Σ 1/e² to control the remaining divisors. Domain boundaries have area zero. Let η→0 and use the boundary bound above. This proves the limit with factor 6/π² (Euler's evaluation of ζ(2)), not an independence heuristic.

For q=2, no positive gap contribution exists when both x,y≥1/2, since all scaled endpoint values are ≤2. On the remaining region x<1/2,y≥1−x, H_2 is exactly the displayed simplified kernel; the other region is its reflection. Thus the continuum integral, before multiplication by 6/π², is
```
I=∫_0^(1/2) (1−2x)^2/x · ∫_(1−x)^1 (2y−1)/(y(y−x)) dy dx
 =∫_0^(1/2) (1−2x)^2/x · [−log(1−x)/x
      +(2−1/x)log((1−x)/(1−2x))] dx.
```
The inner partial fractions are 1/(xy)+(2−1/x)/(y−x). Expand the remaining integrand as coefficients of the two logs:
```
(−2/x²+10/x−16+8x) log(1−x)
+(1/x²−6/x+12−8x) log(1−2x).
```
The paired x^−2 terms integrate to −2 log2 (their lower-end singularities cancel), the log/x terms to π²/6+5(log2)², the constant terms to 2−8log2 and the x terms to 3log2−1. Here one may use Li₂(1/2)=π²/12−(log2)²/2 (also follows by differentiating Li₂(x)+Li₂(1−x)+log x log(1−x)). Thus I=π²/6+5(log2)²−7log2+1 as asserted. In particular the limit is about 0.11865, and the exact π/log expression is from the named Farey gap geometry, not a fitted sequence.

## 4. Numerical corroboration

The exact rational finite formula gives L_2=1/9,L_3=1/8,L_4=2/15,L_5=7/54,L_6=13/98. Evaluations for k=20,100,500,2000 are approximately 0.1248752,0.1200427,0.1189344,0.1187203. The finite formula agrees with 21 direct 20,000-point gap integrals through k=22 to maximum numerical discrepancy 3.28e-7; these numerical checks are supplementary to the formal proof.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function avg(u,v,h){let a=Math.min(u,v),b=Math.max(u,v);if(a===b)return Math.max(0,a-h);return (Math.max(0,b-h)**2-Math.max(0,a-h)**2)/(2*(b-a))}
function val(k){let h=2/(k+1),res=0,terms=0;for(let b=1;b<k;b++)for(let d=Math.max(1,k-b);d<k;d++)if(gcd(b,d)===1){res+=((k-b)*avg(0,1/d,h)+(k-d)*avg(0,1/b,h)+(b+d-k)*avg(1/b,1/d,h))/(b*d);terms++}return{k,res,terms}}
for(let k of [2,3,4,5,6,8,10,20,50,100,250,500,1000,2000])console.log(val(k));
let checks=0,err=0;for(let k=2;k<=22;k++){let N=20000,h=2/(k+1),sum=0;for(let i=0;i<N;i++){let t=(i+.5)/N,s=Array.from({length:k},(_,j)=>j*t%1).sort((a,b)=>a-b);for(let j=0;j<k;j++)sum+=Math.max(0,(s[(j+1)%k]-s[j]+(j===k-1?1:0))-h)}let dif=Math.abs(sum/N-val(k).res);err=Math.max(err,dif);checks++;if(dif>1e-5)throw Error([k,dif])}console.log({checks,error:err})
```

Three archive lenses: [S577 additive-circuit measure](https://github.com/eliottcassidy2000/math/commit/e49412ee9ccfa5709d444f5d70da55d3b0b06524), [radius versus pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). The connection to the [phase-gap functional](https://github.com/eliottcassidy2000/proven-conjectures/commit/88256be5c6dbe71cfe39de3034011a1f51d3e109) is actual integration of named gaps, not a four-term energy bound or a resolution of C'.

Independent audit confirms the self-contained Farey successor proof, uniform boundary control in the coprime Riemann sum, exact logarithmic integral, and explicit finite-A error yielding the joint limit.

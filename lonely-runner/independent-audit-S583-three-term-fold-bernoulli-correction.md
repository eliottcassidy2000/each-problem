# Independent audit: S583 exact three-term fold Bernoulli correction

30 December 2026. Reviewed [the exact fold theorem](https://github.com/eliottcassidy2000/each-problem/commit/ce661fbb69a3ec10e4fc9ae8c0e7137ab71d6b79). **Pass.** Priority remains with the original proof author. Verified the Fourier integral, signs and weights, uniform product cutoff and exact n=14 exceptions by a separate rational interval method. This concerns safe-time volume of a marked three-term arithmetic fold, not unrestricted Lonely Runner or the maximin time.

## 1. Exact Fourier derivation

For positive coprime p,q, the orbit (pt,qt) selects exactly two-torus modes (α,β)=(qk,−pk). The safe region in [0,1]² for θ∈[0,1/3] consists of T and its reflection, where T is x,y≥θ, x+y≤1−θ; boundary coincidences have zero area. Shifting x=θ+u,y=θ+v gives 0≤u≤L, 0≤v≤L−u with L=1−3θ. Total area is L². For k≠0 let e(x)=exp(2πix), D0=θ(q−p), D1=D0+qL, D2=D0−pL.

With the Fourier convention exp(−2πi(αx+βy)), direct inner integration gives
```
c_k = e(−k D0)/(2πik p)
      * [ e(kpL)∫_0^L e(−k(p+q)u) du − ∫_0^L e(−kq u) du ]
    = 1/(2πik)^2 *
      [ (e(−kD1)−e(−kD0))/(pq)
        + (e(−kD2)−e(−kD1))/(p(p+q)) ] .
```
Reflection conjugates each coefficient (integer frequencies), so the total is 2 Re c_k. Restriction to the Haar line is justified by product Fejér convolution and dominated convergence: each polygon face is vertical, horizontal, or slope −1, while the line has positive p,q, so only finitely many boundary hits occur modulo1. The surviving nonzero mode series is absolutely convergent by the explicit O(k^-2) coefficient bound. This remains valid at θ=0 (boundary overlaps only) and θ=1/3 (degenerate polygons of measure zero), including p=q=1.

For periodic B2(x)={x}²−{x}+1/6, its coefficient at k≠0 is 1/(2π² k²), obtained by integration by parts twice on [0,1]. Hence Σ_{k≠0} e(kx)/(2πik)^2 = −B2(x)/2, with integer endpoints included by continuity. Applying it to both reflected coefficients gives
```
E = L² + B2(D0)/(pq)
       − (1/(pq)−1/[p(p+q)]) B2(D1)
       − B2(D2)/[p(p+q)].
```
The middle weight equals 1/[q(p+q)]. Since D1=q−θ(p+2q), D2=−p+θ(2p+q), evenness and periodicity of B2 recover exactly the published formula. All signs and denominators agree.

## 2. Correction bound and exhaustiveness

The torus penalty relative to three independent constraints is exactly
```
(1−3θ)^2−(1−2θ)^3=−θ²(3−8θ),
```
strictly negative for 0<θ≤1/3. The two negative Bernoulli weights sum to the positive weight 1/(pq). Thus the correction is 1/(pq) times the difference of one B2 value and a convex combination of two B2 values. Since the range is [−1/12,1/6], its magnitude is ≤1/(4pq). This yields the stated strict arithmetic penalty whenever pq>1/[4θ²(3−8θ)]; it is a finite exhaustive cutoff, not an asymptotic heuristic.

At θ=1/n the cutoff is n³/[4(3n−8)]. At n=14 this is 343/17, so only pq≤20 matters. There are 26 distinct coprime pairs p<q in that region, uniquely:
- p=1, q=2,...,20;
- p=2, q=3,5,7,9;
- p=3, q=4,5;
- p=4, q=5.
All strictly lose to independent safety 216/343 except the four positive exceptions displayed below. No equality occurs. At n=6 the cutoff 27/5 leaves only (1,2),(1,3),(1,4),(1,5), and all strictly lose.

## 3. Independent exact interval replay

This computation does not integrate a Fourier series to find the safety volume. For θ=a/b use the common denominator D=b p q(p+q). The safe intervals of a speed s∈{p,q,p+q} are directly [((jb+a)/bs),(((j+1)b−a)/bs)], j=0,...,s−1. They have integer endpoints in denominator D. Intersect the three sorted interval sets by a two-pointer sweep, sum lengths, then cross-multiply against the exact Bernoulli fraction computed in BigInt. No sampling, approximation, or numerical floating Fourier sum is involved.

I checked all primitive 1≤p≤q≤40 (including p=q=1), all b=3,...,40 and a=0,...,floor(b/3). All **146,020** rational-parameter evaluations matched exactly.

```js
console.log((()=>{function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}function bgcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function reduced(a,b){a=BigInt(a);b=BigInt(b);let g=bgcd(a,b);return [a/g,b/g].map(String).join("/")}
function intervalVolume(p,q,a,b){let D=b*p*q*(p+q),I=[[0,D]];for(let s of [p,q,p+q]){let J=[],m=D/(b*s);for(let j=0;j<s;j++)J.push([(j*b+a)*m,((j+1)*b-a)*m]);let out=[],i=0,k=0;while(i<I.length&&k<J.length){let l=Math.max(I[i][0],J[k][0]),r=Math.min(I[i][1],J[k][1]);if(l<r)out.push([l,r]);if(I[i][1]<J[k][1])i++;else k++;}I=out}return [I.reduce((s,[l,r])=>s+r-l,0),D]}
function bern(p,q,a,b){let P=BigInt(p),Q=BigInt(q),A=BigInt(a),B=BigInt(b),r=x=>(x%B+B)%B,B2=x=>{let u=r(x);return 6n*u*u-6n*u*B+B*B},d=6n*B*B*P*Q*(P+Q),n=6n*(B-3n*A)**2n*P*Q*(P+Q)+B2(A*(Q-P))*(P+Q)-B2(A*(P+2n*Q))*P-B2(A*(2n*P+Q))*Q;return [n,d]}
let count=0;for(let p=1;p<=40;p++)for(let q=p;q<=40;q++)if(gcd(p,q)===1)for(let b=3;b<=40;b++)for(let a=0;a<=Math.floor(b/3);a++){let [i,j]=intervalVolume(p,q,a,b),[u,v]=bern(p,q,a,b);if(BigInt(i)*v!==BigInt(j)*u)throw Error([p,q,a,b,i,j,u,v].join());count++}
function exception(n){let den=n**3,ind=(n-2)**3,limit=Math.floor(n**3/(4*(3*n-8))),rows=[],ex=[];for(let p=1;p*p<limit;p++)for(let q=p+1;p*q<=limit;q++)if(gcd(p,q)===1){let [a,b]=intervalVolume(p,q,1,n),z=a*den-b*ind,entry=[p,q,reduced(a,b),Math.sign(z)];rows.push(entry);if(z>=0)ex.push(entry)}return {n,limit,rows,ex}}
return {count,n6:exception(6),n14:exception(14)};})());
```

Complete positive/equal exception output at n=14:
```
(1,2) 29/42   > 216/343
(1,3) 55/84   > 216/343
(1,4) 89/140  > 216/343
(2,3) 68/105  > 216/343
```
At n=6 the finite candidate volumes are 5/18, 2/9, 1/5, 7/30 respectively, all below (2/3)^3=8/27. Larger products are strictly excluded by the proved bound. Common dilation g changes t to gt on the unit circle, a measure-preserving cover, so primitive normalization loses no raw speed pair.

**Conclusion:** the exact Bernoulli correction, uniform cutoff and distinct-primitive exception lists pass. The positive exceptions confirm that additive folds cannot universally be charged the two-torus strict penalty without retaining arithmetic phase data. Neither the theorem nor this audit makes a global Lonely Runner or maximin extremal claim.

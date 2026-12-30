# Uniform height margins and the composite even-order half-shift atlas

This extends the prime half-shift classification in [13b27b9](https://github.com/eliottcassidy2000/each-problem/commit/13b27b954cccde27bff6041c9b95bddb2335c385) to a quantitative gate for arbitrary even orders. It does not claim the unrestricted composite classification.

Let n=2q≥4, e_i∈{0,1} for 1≤i<n, and f_e(t)=min_i ||it+e_i/2||, M_e=max_t f_e(t). Write δ=1/n.

**Theorem (uniform amplitude and live-window bound).** If M_e>δ, then
[
 M_e-δ\ge {1\over n(3n/2-1)}.
]
Consequently a strict-safe open time interval has length at least 2/[n(n−1)(3n/2−1)], and a rational grid of denominator P meets the strict-safe set whenever P>n(n−1)(3n/2−1)/2. In particular, for the prime q classification, this is a uniform auxiliary-prime cutoff for every nontrivial mask.

Proof. The positive maximum is attained by compactness. If M_e=1/2 the inequality is immediate. Otherwise no active function has a cusp at the maximum: its phase is strictly between zero and the half-turn. In a small neighborhood, inactive functions remain above the active envelope. If active slopes all have the same sign, moving in that direction increases the envelope, contradiction. Thus two distinct speeds a,b have opposing active slopes. At the maximum,
[
 at+e_a/2=r+M_e,\qquad bt+e_b/2=s-M_e
]
for integer r,s (exchange a,b if needed). Eliminating t yields
2(a+b)M_e=2as−2br+be_a−ae_b. With g=gcd(a,b), this right side is divisible by g. Thus M_e=k/(2h), h=(a+b)/g≤2n−3=4q−3, for an integer k. The excess is (kq−h)/(nh) with positive integer numerator. If h≤3q−1, the result follows immediately. If h=3q then the numerator is at least q. If 3q<h≤4q−3 then the numerator is at least 3. In either case the same stated bound follows. Each individual clearance function is (n−1)-Lipschitz or better, so an open interval of radius (M_e−δ)/(n−1) about a maximizing time is strict-safe. An evenly spaced grid with spacing strictly below its length meets it, also modulo one. □

**General even-order grid gates.** For arbitrary q, if e_q=0 and some j coprime to n satisfies e_j=1 and e_(j+q mod n)=0, take t=j⁻¹/n. Every phase is a multiple of 1/n and none zero: the only possible zero is at i=q with a shifted phase. The only possible positive endpoint (+1/n) is j unshifted or j+q shifted; both are absent. Perturb t left slightly to make every negative endpoint strict as well. If neither endpoint occurs, no perturbation is needed.

More generally let d>1 divide n, h=n/d, and t=a/h with gcd(a,h)=1. When h is even, zero phases are avoided exactly when all i≡0 modh are shifted and all i≡h/2 modh unshifted. The other phases are all nonzero multiples of 1/h≥2/n, hence strict. When h is odd zero phases are avoided exactly when all i≡0 modh are shifted; other shifted phases are at least 1/(2h), so if d>2 the gate is strict. For example, n divisible by four admits the strict t=1/q gate when e_q=1 and e_(q/2)=e_(3q/2)=0. These statements are sufficient tests, not an exhaustion of masks.

**Exact finite atlas.** Every even n from 4 through 24 has precisely two masks without a strict witness: all-zero and alternating e_i=i mod2, both ordinary AP up to time translation, with M=1/n. This assertion includes every composite even order in that range. Normalize e_1=0 by toggling the alternating mask (equivalent to translating t by 1/2). Reflection reduces t to [0,1/2]. The only equality walls are t=(jn±2)/(2ni); include endpoints, sort reduced fractions exactly, and test the midpoint of each successive pair. On each open chamber, i is forced shifted if its unshifted clearance is <1/n, forced unshifted if its shifted clearance is <1/n, and otherwise free. Enumerating the resulting subcubes is exhaustive for strict witnesses: strict status is open in time, hence any strict witness lies in or has a neighborhood intersecting a chamber. The zero mask cannot have a strict witness by the circle pigeonhole on 0,t,...,(n−1)t.

| n | canonical masks | distinct walls incl endpoints | unhit canonical masks |
|---:|---:|---:|---:|
|4|4|7|1|
|6|16|24|1|
|8|64|48|1|
|10|256|72|1|
|12|1024|124|1|
|14|4096|156|1|
|16|16384|218|1|
|18|65536|278|1|
|20|262144|362|1|
|22|1048576|416|1|
|24|4194304|528|1|

The following independent exact integer JavaScript replay uses integers well below 2^53 at these orders; no floating-point phase tests are used.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let n=4;n<=24;n+=2){
  const m=n-1,full=(1<<m)-1,matched=new Uint8Array(1<<(m-1));
  const ws=new Map([["0/1",[0,1]],["1/2",[1,2]]]);
  for(let i=1;i<n;i++)for(let j=0;j<=i;j++)for(let s of [-1,1]){
    let a=j*n+2*s,b=2*n*i;
    if(a>0&&2*a<b){let g=gcd(a,b);a/=g;b/=g;ws.set(a+"/"+b,[a,b]);}
  }
  const walls=[...ws.values()].sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
  const cubes=new Map();
  for(let l=1;l<walls.length;l++){
    let [a,b]=walls[l-1],[c,d]=walls[l],u=a*d+b*c,v=2*b*d;
    let ones=0,zeros=0;
    for(let i=1;i<n;i++){
      let x=i*u%v,z=Math.min(x,v-x);
      if(n*z<v)ones|=1<<(i-1);
      else if(n*(v-2*z)<2*v)zeros|=1<<(i-1);
    }
    if(ones&1)continue;
    ones>>=1;zeros>>=1;
    const free=(full>>1)^(ones|zeros);
    cubes.set(ones+"/"+zeros,[ones,free]);
  }
  let missing=matched.length;
  for(let [ones,free] of cubes.values()){
    for(let s=free;;s=(s-1)&free){
      let x=ones|s;
      if(!matched[x]){matched[x]=1;missing--;}
      if(!s)break;
    }
    if(missing===1)break; // known zero-mask obstruction
  }
  if(missing!==1||matched[0])throw Error("unexpected mask n="+n);
  console.log(n,matched.length,walls.length,missing);
}
```

The odd-prime theorem therefore has exact evidence beyond its proof domain. For general composites, the remaining issue is a structural proof that every nontrivial binary mask is covered by these chambers, not a finite-height LRC conclusion.

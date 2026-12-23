# S55: exact maximin formula for every single AP replacement, without scanning outsider clocks

**Proved, all n>=4, removal sites and arbitrary w>=n.** Extends [S51 exact strict-null classification](https://github.com/eliottcassidy2000/each-problem/commit/bbe5f6863f2ad6152b11663f0ffd9a7ee648cd3d) from the threshold predicate to the actual rational maximum. It does not solve two-hole or unrestricted rows. The known Kravitz endpoint ladder is included and credited; no literature-priority claim.

Historical [S55 mathematical close](https://github.com/eliottcassidy2000/math/commit/232143334a6b0603d207aa67aa012649b9f73d50), [receipt](https://github.com/eliottcassidy2000/math/commit/d6459a72151b0f8e1f8cef4c8c966bfe522405b7). S55 found the known battery counterexamples but recorded incorrect values for 48 and 60. We now resolve every w by a finite bank whose size depends only on the hole r, not w.

Write E={1,...,n-1} minus {r}, plus {w}; s=n-r. Let J=min{j>=s:gcd(j,r)=1} when r>=2.

## 1. Closed tail formula

For 2r>=n,

    M(E) = 1/r                              if r does not divide w;
    M(E) = max(1/n, k/(kr+J))               if w=kr.

In particular at n14,r12,J5:
    w=24: 1/14,
    w=36: 3/41,
    w=48: 4/53 (not 3/41),
    w=60: 1/13 (not 4/53),
    w=84: 7/89.
Every w not divisible by 12 gives 1/12. Every multiplier k>=3 gives exactly k/(12k+5), strict increase to 1/12. In the endpoint case r=n-1, J=1, this recovers the familiar Kravitz ladder as stated in the [archived spectral-gap retraction](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/07-reflections/RETRACTION-spectral-gap-refuted-by-kravitz-family-kps-S134.md).

Proof of the shape. S51 gives all positive strict-safe deleted-core petals at t=a/r+ε, a unit mod r, with 0<=ε<s/(nr j_a); here j_a∈[n-r,n-1] is the greatest representative of -a^-1 modulo r. On that petal the deleted core has **exact** margin 1/r-j_a ε. The active row of phase (r-1)/r reaches it. Every nonmultiple has positive phase >=1/r; for a residue k<=r-2, its distance from the right endpoint is at least 2/r-j ε>=1/r-j_a ε because |ε|<=1/(nr), j<=n-1. For phase (r-1)/r the greatest j is precisely j_a. There are no surviving multiples of r in the tail case. Elsewhere the core margin is <=1/n. Hence its global maximum is 1/r at each unit center.

If r∤w, at every unit center the outsider distance is at least 1/r, proving the first assertion. If w=kr, the outsider phase starts at zero and its first rising branch meets the declining core at ε=1/[r(w+j_a)], value w/[r(w+j_a)]=k/(kr+j_a). Before that time the outsider is smaller; after it the core is no larger on the petal, even if the outsider wraps. The crossing lies in the strict petal exactly when its value >1/n. So maximize by the smallest j_a, namely J. Reflection covers negative sides. If the formula clips to 1/n, then S51 proves this is a strict-null member and every strict-null single replacement has w not divisible by n, so the unit grid supplies 1/n. If some w multiple n occurs, S51 guarantees a strictly better crossing, thus the clipping is still exact.

## 2. Exact early-hole rational branch bank

For 2r<n let a run over units modulo r (if r=1 use a=0 only and j_a=n-1). Write

    D=2r+j_a,  t0=(aD+1)/(rD),  ρ=2/D,
    slopes L=2r toward the left, R=j_a toward the right.

By the same distance comparison as section 1 and the first surviving multiple 2r, on the entire strict positive petal the core margin is exactly

    f_C(a/r+ε)=min(2r ε, 1/r-j_a ε).

For r=1 this reads min(2t,1-(n-1)t). Its peak occurs at t0 with height ρ. Outside the strict petals the core is <=1/n. At the center take signed phase θ of w t0 in [-1/2,1/2], u=|θ|. If u>=ρ, this branch attains ρ. Otherwise u<ρ, and there are exactly two candidate side maxima (clipped if <=1/n). Call λ the slope of decrease on the chosen side (L or R); if that side initially moves the outsider's phase away from zero, set A=ρ-u, else A=ρ+u (for θ=0 both equal ρ). The exact side value before leaving the strict petal is

    ρ - λ A/(w+λ).

Proof: moving along the side by δ, core falls as ρ-λδ. If away, the first intersection with the rising distance u+wδ occurs at δ=A/(w+λ). If toward zero, it cannot meet the falling distance u-wδ before zero because w>=n>λ. It passes zero, then reaches the rising distance wδ-u at δ=A/(w+λ). The crossing is no later than the outsider's next peak since resulting value <=ρ<=1/2. Any later point on that side has smaller core margin. If the proposed crossing occurs outside the strict petal, its formula value <=1/n and is irrelevant. Hence reflect all positive petals (the reflected actual row has the same margin), take the maximum over φ(r) positive petals' candidates and 1/n. As in section 1, the S51 strict-null result ensures no spurious clipping for any w multiple of n.

This is an **all-height exact maximin formula** for the full AP one-replacement family. No bound on w, no asymptotic qualification, and at most two evaluations per reduced a mod r. For fixed n,r each residue of w in the finite phase-denominator lcm selects a fixed bank of rational functions of w; the maximum gives its exact branch switches. This upgrades the earlier [S43 one-tail eventual spectrum](https://github.com/eliottcassidy2000/each-problem/commit/68699ab1dad91125a0b7ef9f0bb64956a0989eb5) in this particular family: the core shape is now determined exactly on every strict petal and w>both slopes makes the same formula valid at every outsider height.

## 3. Independent 1,000-case exact replay

For random n from 4..30, every removed-r distribution and w from n..n+99, the formula agrees exactly with an independent exhaustive rational-grid check q<=2w. Such a check finds the true maximum by the [pair-sum ruler theorem THM-668](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/01-canon/theorems/THM-668-pair-sum-ruler-witness-structure.md). Code:

```js
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a},cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],best=(a,b)=>cmp(a,b)>=0?a:b;
function inv(a,r){for(let j=1;j<r;j++)if(a*j%r===1)return j;throw Error()}
function formula(n,r,w){
 let ans=[1,n];
 if(2*r>=n){
  if(w%r)return [1,r];
  let J=n-r;while(gcd(J,r)!==1)J++;return best(ans,[w/r,w+J]);
 }
 for(let a=0;a<r;a++)if(gcd(a,r)===1){
  let j=n-1;if(r>1){let R=(r-inv(a,r))%r;while(j%r!==R)j--;}
  let D=2*r+j,den=r*D,u=w*(a*D+1)%den,U=Math.min(u,den-u);
  if(U>=2*r){ans=best(ans,[2,D]);continue;}
  let positive=u<=den/2;
  for(let [lambda,away]of [[2*r,!positive],[j,positive]]){
   let N=2*r*w+(away?1:-1)*lambda*U;ans=best(ans,[N,den*(w+lambda)]);
  }
 }
 return ans;
}
let seed=109,cases=0;function R(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let t=0;t<1000;t++){
 let n=4+R(27),r=1+R(n-1),w=n+R(100),S=Array.from({length:n-1},(_,i)=>i+1).filter(x=>x!==r).concat([w]),M=[0,1];
 for(let q=2;q<=2*w;q++)for(let a=1;a<=q/2;a++){
  let D=q;for(let v of S){let z=v*a%q;D=Math.min(D,z,q-z)}M=best(M,[D,q]);
 }
 let P=formula(n,r,w);if(cmp(M,P))throw Error(JSON.stringify({n,r,w,M,P}));cases++;
}
console.log({cases});
```

Archive links: the old [residue-liar Fibonacci denominator family](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/07-reflections/the-residue-liar-family-closes-by-formula-fibonacci-in-the-denominator.md) motivates exact off-grid denominators rather than residue-only lists; [duty quantization of the measured Hamming-one flip spectrum](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/07-reflections/duty-quantization-and-the-measured-hamming1-flip-spectrum-macmini-S124.md) distinguishes duty ladders from aggregate flip statistics; [Farey flipgraph marked walk](https://github.com/eliottcassidy2000/math/blob/456da7b13ee122a8cfe2a5f9698d7d158c4e582b/07-reflections/lrc14-spectrum-farey-flipgraph-marked-walk-codex.md) records physical rational margin labels. Klein's [first-shadow cutoff S97](https://github.com/eliottcassidy2000/each-problem/commit/a1bb9a9f746cd6a7e051b3ac4228824afbc67c3f) likewise retains the actual marked phase and the analytic branch, rather than the original grid alone. No unrestricted spectral-gap assertion.

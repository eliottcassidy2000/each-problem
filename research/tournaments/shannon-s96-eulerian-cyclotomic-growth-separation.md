# S96: the cube-root Eulerian read eventually exceeds every Hamilton count

Source [S96](https://github.com/eliottcassidy2000/math/commit/d437a285e2bab0707c4f919720ac48cd44abad49) observed small matches |A_n(ω)|=3,9,39,189,1107 and speculated about Paley maxima. Here A_n(t)=∑_{π∈S_n}t^{des π}, ω=e^(2πi/3), n≥1. The small numbers are exact; the all-order extrapolation is false.

**Theorem.** For n≥21, |A_n(ω)| exceeds the Hamilton-path count of *every* tournament of order n or n+1. In particular the putative shifted identity at Paley primes p≡3 mod4 cannot continue past p=23.

Pair adjacent places (1,2),(3,4),... of any permutation of m vertices. Each orbit under swapping the pairs has exactly one orientation per pair consistent with the tournament. Hamilton paths are a subset, so H(T)≤m!/2^floor(m/2). This increases with m. The Eulerian exponential generating function is (1−t)e^((1−t)z)/(1−t e^((1−t)z)); differentiate the geometric sum or its defining Eulerian recurrence. Its poles are z_k=(2π i k−log ω)/(1−ω), with residue −1/ω. The partial fraction coefficient for n≥1 is A_n(ω)/n!=ω^(-1)∑_{k∈Z}z_k^(-n-1). One justification: the meromorphic function is a constant plus a scaled cotangent, whose symmetrically summed partial fractions converge locally off poles; differentiating n≥1 gives absolute convergence. The nearest pole has radius R=2π/(3√3), uniquely. All other radii divided by R are 2,4,5,7,8,... . Thus
$$ |A_n(ω)|/n!\ge R^{-n-1}(1-2^{-n-1}-2^{-n}/n). $$
The integral test bounds the other terms by ∑_{m≥2}m^(-n-1). Since R^(-1)>4/5 (e.g. π<22/7), the ratio to the Hamilton upper bound at m=n+1 is at least
$$ (4/5)^{n+1}2^{\lfloor(n+1)/2\rfloor}(1-2^{-n-1}-2^{-n}/n)/(n+1). $$
For n=30,31 this is >1 (exact rational arithmetic); the ratio increases along each parity class for n≥30, since 2(4/5)^2(n+1)/(n+3)>1 and the tail factor increases. For n=21..29 the exact integer Eulerian recurrence verifies the squared inequality, using A_n(ω)=u+vω, norm u²−uv+v². Replay:
```js
let a=[1n], f=1n;
for(let n=1;n<=29;n++){
 let b=Array(n).fill(0n);
 for(let k=0;k<n;k++) b[k]=BigInt(k+1)*(a[k]??0n)+BigInt(n-k)*(a[k-1]??0n);
 a=b;f*=BigInt(n);let u=0n,v=0n;
 for(let k=0;k<n;k++){if(k%3===0)u+=a[k];else if(k%3===1)v+=a[k];else{u-=a[k];v-=a[k]}}
 if(n>=21 && ((u*u-u*v+v*v)<<BigInt(2*Math.floor((n+1)/2))) <= (f*BigInt(n+1))**2n)throw Error(n);
}
```
The true exponential base of the normalized root-of-unity read is 3√3/(2π), greater than the elementary pair bound 1/√2 and distinct from the actual asymptotic Hamilton scale. This is not a proof of Chan–Pak or an explanation for every early numerical coincidence. The complete polynomial, a root-of-unity projection, and a named tournament invariant must be distinguished.

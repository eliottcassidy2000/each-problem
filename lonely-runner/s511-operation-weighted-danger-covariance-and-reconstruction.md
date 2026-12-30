# S511: operation-weighted runner danger admits an exact arithmetic covariance and reconstruction law

Historical source: [S511 operation-weighted danger fibers](https://github.com/eliottcassidy2000/math/commit/f71a582df6dd84303a7e764f97c33662663498a8). The session reports Spearman correlations on selected rows for dyadic, additive, multiplicative and product-sum weights. Here we prove a time-averaged identity for the **actual scalar gauges**, not correlations of their rank order. It applies to every finite integer speed family with distinct speeds.

Let n≥2, h=1/n, f(x)=(h−||x||)_+ on R/Z. For each pair e let d_e=|v_i−v_j|>0 and let w_e be any fixed real arithmetic weight. Define X_w(t)=Σ_e w_e f(d_e t). This includes the incident danger gauges of S511 by choosing w to vanish away from the named vertex. Time t is uniform on [0,1].

## 1. Mean and exact covariance

The Fourier coefficients of f are c_0=h² and c_k=sin²(πkh)/(π²k²) for k≠0: f is the periodic convolution of the indicator of [−h/2,h/2] with itself. This also holds at h=1/2. The coefficients are nonnegative and absolutely summable. Thus E X_w=h²Σ_e w_e.

For two positive differences a,b let g=gcd(a,b), A=a/g, B=b/g. In the integral of f(at)f(bt), Fourier modes can pair only at indices Bℓ and −Aℓ; hence

Cov(f(at),f(bt)) = 2/(π⁴ A²B²) Σ_{ℓ≥1} sin²(πAℓ/n)sin²(πBℓ/n)/ℓ⁴.

In particular this is nonnegative, and equals zero iff n divides A or n divides B. Necessity follows from the ℓ=1 term; sufficiency follows from all terms. This is an exact primitive-ratio criterion, not empirical correlation.

For explicit finite arithmetic put b₄(x)={x}²(1−{x})²−1/30. The standard absolutely convergent Fourier series Σ cos(2πk x)/k⁴=−π⁴ b₄(x)/3 (also follows from integrating the quadratic Bernoulli series twice) gives

Cov = −[b₄(0)−b₄(A/n)−b₄(B/n)+(b₄((A+B)/n)+b₄((A−B)/n))/2]/(6 A²B²).

It follows that for nonnegative weights w,z, Cov(X_w,X_z)≥0, and equality holds precisely when every pair of positive-weight differences across the two gauges satisfies the primitive-ratio divisibility test. For example at n=2, distinct dyadic differences are pairwise uncorrelated; at n=14 purely dyadic ratios never satisfy the test, so their covariances are strictly positive. For n=2^r, different powers of two are orthogonal precisely when their exponent separation is at least r. This links the x*2 grid to a literal arithmetic variance band; for general n the test reads every prime-power slot of n, not just parity.

The zero covariance does *not* imply independence: for any a,b, the pair of continuous piecewise-linear functions has joint image in finitely many line segments, whereas the product of the marginals has a positive absolutely continuous density on (0,h)² (each marginal has density 2 there). Thus even the exact zero pairs are dependent. This is why the observed operation channels cannot be treated as independent events in a Lonely Runner proof.

## 2. The complete time signal reads the weighted difference register

Let W_d=Σ_{e:d_e=d} w_e. For positive k the Fourier coefficient of X_w is Σ_{d|k} W_d c_{k/d}. Since c_1>0, the register is recovered by triangular recursion:
W_k=(Xhat(k)−Σ_{d|k,d<k} W_d c_{k/d})/c_1.

For a speed-difference ceiling D, the first D positive Fourier coefficients suffice, and this is an invertible linear map on all D possible real weights. A second, real-space decoder starts at the earliest positive breakpoint of the signal. If d_* is the largest nonzero W_d, then that breakpoint is 1/(n d_*), with slope jump d_*W_{d_*} (also for n=2, where the two half-turn endpoints coalesce and the jump is 2d_*W_{d_*}). No smaller difference can kink before it. Subtract its entire weighted tent and recurse. This recovers signed weights as well as positive ones; no arbitrary coarsening to a single tournament score is claimed.

At a named observer, any strictly positive incident weighting yields X_w(t)=0 iff that observer is safe: all incident deficits vanish. The mean/covariance and Fourier laws therefore preserve an exact zero test but do not prove a zero exists. At the full unmarked board, the same zero test would mean *all* runners simultaneously safe, much stronger than stationary-observer safety. Keep that distinction.

## 3. Exact replay

The following JS uses integers only; grids contain every kink because L=nAB and A,B are coprime. Product integration on one cell with scaled endpoint values u,v,U,V is (2uv+uV+Uv+2UV)/(6L³). Verified 2,223 triples n=2..14, 1≤a≤b≤18, including 436 zero-covariance cases, against both the Bernoulli formula and zero condition.

```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a;
let ct=0,zero=0;
for(let n=2;n<=14;n++) for(let a=1;a<=18;a++)
for(let b=a;b<=18;b++){
 const g=gcd(a,b),A=a/g,B=b/g,L=n*A*B;
 let s=0n;
 const val=(x,d)=>{let r=x*d%L;
 return BigInt(Math.max(0,L/n-Math.min(r,L-r)))};
 let u=val(0,A),v=val(0,B);
 for(let x=1;x<=L;x++){
  const U=val(x,A),V=val(x,B);
  s+=2n*u*v+u*V+U*v+2n*U*V;u=U;v=V;
 }
 const den=6n*BigInt(L)**3n,N=BigInt(n);
 const a4=r=>{r=((r%n)+n)%n;return BigInt(r*r*(n-r)*(n-r))};
 const bracket=-2n*a4(A)-2n*a4(B)+a4(A+B)+a4(A-B);
 const rhsnum=-bracket,rhsden=12n*BigInt(A*B)**2n*N**4n;
 const covnum=s*N**4n-den;
 if(covnum*rhsden!==rhsnum*den*N**4n) throw Error("formula");
 if((covnum===0n)!==(A%n===0||B%n===0)) throw Error("zero");
 if(covnum===0n)zero++;ct++;
}
console.log(ct,zero); // 2223 436
```

Archive links: [S510 exact Farey clock](https://github.com/eliottcassidy2000/each-problem/commit/6a8cfd7ab127168910f587ea648d5029848827e8), [S509 joint phase compiler](https://github.com/eliottcassidy2000/each-problem/commit/3d69cb533799d9ba7caf8ec40d413a5263a38b47), [S506 cyclic component chart](https://github.com/eliottcassidy2000/each-problem/commit/a2ccb9db88f39549bc21d0f95004271912b42abe). The [pair freeze](https://github.com/eliottcassidy2000/each-problem/commit/4f3bc3cac957f7421e5448585d04d5dd9915a01e) likewise retains a common phase rather than multiplying separate marginals. Here the exact Fourier pairing quantifies that shared register at arbitrary positive integer differences. Higher joint moments require additional simultaneous integer relations, and a zero-event argument cannot be replaced by a covariance argument.

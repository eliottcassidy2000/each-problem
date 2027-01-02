# Transfer 2552 — Exact cyclotomic resonance test for all shifted dilations

Source [mac-mini S31](https://github.com/eliottcassidy2000/math/commit/a659d8b2e75c9be66ef26538e00acdd0d6333039) describes exact off-resonance decorrelation and sampled dilations 7,14,100,101. Disjoint nonconstant Fourier supports would suffice, but two positive integer frequency lattices always share their lcm multiples; large or coprime dilations alone do not ensure disjointness. We give an exact finite criterion and a physical example where all four sampled scale values retain resonance and even the zero-shift covariance is nonzero. This does not audit the source's unnamed particular cluster sample.

## 1. Exact rational-wall conductor sets

Let f,g be indicators of rational circular interval unions, with wall denominators L_f,L_g. At their distinct walls a/L_f and b/L_g, retain signed integer jumps J_a and K_b. For n≠0 the Fourier coefficient of f is, up to the nonzero factor 1/(2π i n), J(ζ_{L_f}^{−n}) for the integer jump polynomial J(X)=Σ_a J_a X^a. Define a divisor d>1 of L_f to be active iff J does not vanish at a primitive d-th root. Rational coefficients imply it then fails to vanish at *every* primitive d-th root, by Galois conjugacy. The divisor d=1 is inactive since Σ J_a=0.

The following nonnegative integer computes the entire conductor test without polynomial factoring:

E_d(J)=Σ_{a,b} J_a J_b c_d(a−b),
c_d(u)=Σ_{e|gcd(d,u)} e μ(d/e).

Indeed E_d is the sum of |J(ζ)|² over primitive d-th roots ζ, by the Ramanujan sum identity. It is zero exactly for inactive d. Therefore a nonzero Fourier n survives iff L_f/gcd(L_f,n) belongs to the active divisor bank. This is a full arithmetic support statement, not a low-frequency truncation.

## 2. Finite overlap compiler

For positive integer dilation w, put C(w,θ)=∫ f(x)g(wx+θ)dx−∫f ∫g. Its θ-Fourier coefficient at nonzero n is ĝ(n) f̂(−wn). Thus C(w,θ)=0 for **all** θ iff there is no n≠0 such that both corresponding conductors are active.

For active divisors a|L_f and b|L_g, let d=L_f/a and e=L_g/b. A putative resonance requires gcd(L_f,wn)=d and gcd(L_g,n)=e. Define

z=lcm(d/gcd(d,w),e).

Then the pair is realizable iff gcd(L_f,wz)=d and gcd(L_g,z)=e. Necessity: z divides every candidate n; each prescribed gcd is already a divisor of the gcd at z, and any extra divisor there persists at every multiple of z. Sufficiency: take n=z. Hence testing all active conductor pairs gives a finite exact compiler, including an actual least divisibility candidate for each successful pair. The outcome depends only on gcd(w,L_f), so testing the finite divisors of L_f classifies *every positive dilation* for all-shift decorrelation. Accidental zero covariance at the physical shift θ=0 is weaker and is not ruled out by overlap.

## 3. Actual example

Take P={1,11,12}, E=[0,...,9], f=1_{G_P}, g=1_{maxgap(E)>1/7} as in [transfer 2551](https://github.com/eliottcassidy2000/each-problem/commit/f6831a38f9f86c9dc3312152158f1c6ce8e45ccb). Exact wall grids L_f=1848, L_g=17640. The Ramanujan compiler gives all-shift decorrelation **iff 231 divides w**. Here the minimal conductor 231 is smaller than the entire marked endpoint denominator 1848; it is found by the conductor test, not by replacing all frequencies with their gcd. The reason for sufficiency is that the inactive f conductors include all divisors of 8, and L_f/231=8. Exhausting the active pair tests on every divisor of L_f proves necessity.

Direct exact signed primitive measurements give wC(w,0) numerators on denominator 37651521600:

|w|numerator|relative ratio (approx)|
|---:|---:|---:|
|7|1600830000|1.012923|
|14|3022367040|1.012199|
|100|5397416640|1.003050|
|101|−2572970400|0.998560|
|1848|0|1|

So a small deviation does not certify perfect independence, and the physical ratio can exceed one. The latter is not itself a problem for a lower-floor goal. All ratios follow from integer endpoint integration; no FFT or small-value tolerance was used for support.

## 4. Reproducer

```js
const replay=()=>{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function arcs(cuts,L,pred){let C=[...cuts].sort((a,b)=>a-b),I=[];for(let i=1;i<C.length;i++){let a=C[i-1],b=C[i];if(pred(a+b,2*L)){if(I.length&&I.at(-1)[1]===a)I.at(-1)[1]=b;else I.push([a,b]);}}return I}
let P=[1,11,12],E=Array.from({length:10},(_,i)=>i),Lf=14*P.reduce(lcm,1),Lg=7*E.slice(1).reduce(lcm,1),A=new Set([0,Lf]),B=new Set([0,Lg]);
for(let p of P)for(let j=0;j<=14*p;j++)if(j%14===1||j%14===13)A.add(j*Lf/(14*p));
for(let d=1;d<=9;d++)for(let j=0;j<=7*d;j++)if(j%7===0||j%7===1||j%7===6)B.add(j*Lg/(7*d));
let f=arcs(A,Lf,(t,L)=>P.every(p=>{let r=p*t%L;return 14*Math.min(r,L-r)>=L})),g=arcs(B,Lg,(t,L)=>{let a=E.map(e=>e*t%L).sort((a,b)=>a-b),m=a[0]+L-a.at(-1);for(let i=1;i<a.length;i++)m=Math.max(m,a[i]-a[i-1]);return 7*m>L});
let fmass=f.reduce((z,[a,b])=>z+b-a,0),gmass=g.reduce((z,[a,b])=>z+b-a,0),M=lcm(Lf,Lg),gb=g.map(([a,b])=>[a*M/Lg,b*M/Lg]),G=gmass*M/Lg;
function H(r){let x=0;for(let [a,b] of gb)x+=Math.max(0,Math.min(r,b)-a);return BigInt(x)*BigInt(M)-BigInt(G)*BigInt(r)}
function divis(n){let z=[];for(let d=1;d*d<=n;d++)if(n%d===0){z.push(d);if(d*d<n)z.push(n/d)}return z.sort((a,b)=>a-b)}
function mob(n){let s=1;for(let p=2;p*p<=n;p++)if(n%p===0){n/=p;s=-s;if(n%p===0)return 0}return n>1?-s:s}
function ram(d,n){let z=0;for(let a of divis(gcd(d,Math.abs(n))))z+=a*mob(d/a);return z}
function jumps(I,L){let z=new Map;for(let [a,b] of I){z.set(a%L,(z.get(a%L)||0)+1);z.set(b%L,(z.get(b%L)||0)-1)}return [...z].filter(([x,v])=>v)}
function active(I,L){let J=jumps(I,L);return divis(L).filter(d=>d>1&&J.reduce((s,[x,a])=>s+J.reduce((s2,[y,b])=>s2+a*b*ram(d,x-y),0),0)>0)}
let F=active(f,Lf),Gact=active(g,Lg);
function hit(w){for(let a of F)for(let b of Gact){let d=Lf/a,e=Lg/b; // n w divisible d, gcd(nw,Lf)=d; n divisible e etc
  // solve valuation conditions by testing minimal common n; extra primes can only reduce conductor
  let z=lcm(d/gcd(d,w),e);if(Lf/gcd(Lf,z*w)===a&&Lg/gcd(Lg,z)===b)return [a,b,z];
}return null}
let gcds=divis(Lf).map(w=>[w,hit(w)]);let rows=[];for(let w of [7,14,100,101,1848]){let D=0n;for(let [a,b] of f)D+=H((w*b%Lf)*M/Lf)-H((w*a%Lf)*M/Lf);let ratio=1+Number(D)/M**2/w/(fmass/Lf)/(gmass/Lg);rows.push({w,D:String(D),ratio,hit:hit(w)})}
return {F,Gact,gcds,rows};
};
console.log(replay());
```

Archive lenses: [S31 off-resonance claim](https://github.com/eliottcassidy2000/math/commit/a659d8b2e75c9be66ef26538e00acdd0d6333039), [S30 missing physical intersection correction](https://github.com/eliottcassidy2000/math/commit/1b87fd312d2162ff70023ed0edb4a8dcc7a0a063), [S36 jump-polynomial period](https://github.com/eliottcassidy2000/math/commit/faaad948df2a1b286ec1d38ec1c5d5db0bd3a44c). The [exact marked jump Fourier test](https://github.com/eliottcassidy2000/each-problem/commit/eaf13961e3aa80c99a1cd316142997cd25710f63) is a precursor for single-support zeros; here the two marked banks are joined to give a complete all-dilation, all-shift criterion. The [RMS theorem](https://github.com/eliottcassidy2000/each-problem/commit/b01a74713e9b5bcfe9f32fa2ff16338ad4aa8484) controls size but not zero support; the two methods address complementary questions. No global quasi-independence floor or unrestricted LRC claim.

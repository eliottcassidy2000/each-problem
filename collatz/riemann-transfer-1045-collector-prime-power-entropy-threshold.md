# Transfer 1045: prime-power collector, exact synchronization, and the 3-to-5 entropy wall

Chronological source opus:2026-10-14:S32, pinned [MISTAKE-607 audit and corrected source](https://github.com/eliottcassidy2000/math/commit/508c47d3f1ccc58b9c5149eb681e3de28f18879f), [actual collector Proposition 2 and mod 9 law](https://github.com/eliottcassidy2000/math/blob/508c47d3f1ccc58b9c5149eb681e3de28f18879f/05-knowledge/results/prime_power_bias_collatz_collector_20261014.md). The audit correctly separates the 2-adic ensemble from time averages of an ordinary integer orbit. Extend the collector from p to every p^e; in particular topological full support and fine-scale equidistribution can be maximally different.

For odd prime p and s=+1 or -1 take shortcut T_s(x)=x/2 for even x and (px+s)/2 for odd x. Uniform starting x modulo p^e 2^k gives independent uniform parity word of length k and uniform residue mod p^e, by the usual parity bijection and CRT. Thus the residue process is the fair independent random affine chain. All claims below are about that chain, not individual Collatz trajectories.

## Exact arbitrary prime-power law

The two maps are A_0(x)=x/2 and A_1(x)=(px+s)/2 on Z_p. For e>=1 the chain synchronizes mod p^e after its e-th odd step, because the difference of two starts subjected to the same word is multiplied by p^(number of odd steps)/2^k. Coupling from an arbitrary residue law and the stationary law gives
```
 TV <= 2^(-k) sum_{j=0}^{e-1} binom(k,j),
```
with the sum truncated at k. This is an upper bound, not generally an exact stationary mixing distance.

Read the independent geometric spacings A_1,A_2,... backwards between successive odd steps, starting with the latest odd step and all trailing even steps. P(A_i=a)=2^(-a), a>=1. The stationary random variable mod p^e is exactly
```
 X_e = s sum_{j=1}^e p^(j-1) 2^(-(A_1+...+A_j)).
```
Each older term vanishes. The infinite series also converges on Z_p, giving the uniquely compatible stationary measure. Equivalently X_e=2^(-A)(s+p X_{e-1}') with independent copy and X_0=0. Set d_e=ord_(p^e)(2). The geometric weights over one full clock are 2^(d_e-j)/(2^d_e-1), j=1,...,d_e. Integer masses therefore have a common denominator dividing product_{i<=e}(2^d_i-1); this is exact finite recursion, without an infinite simulation. The source's p=3 mod9 vector is reproduced with numerator (0,24,48,0,33,12,0,6,66) over 189, i.e. the cited denominator63 after cancellation.

If 2^(d_1) is not 1 mod p^2, LTE gives d_e=d_1 p^(e-1). The support at EVERY level is the full preimage of s<2> mod p (d_1 p^(e-1) classes). Indeed for any inner X' in the support of the preceding distribution, s+pX' is congruent to s mod p, and multiplication by the d_e powers of 2 generates the entire lifted coset. Every clock has positive probability. Thus full topological support on an open p-adic coset does not require any finer equidistribution.

## The genuine 3-to-5 threshold

Each backward spacing has entropy exactly 2 bits. For p>=5, the stationary law is singular with respect to Haar even when the support is an entire open coset. In fact its measure Hausdorff dimension is at most log_p(4). Proof: choose c>2, and retain only A_1+...+A_e<=ce. There are binom(floor(ce),e) possible positive compositions with this total bound, at most [c^c/(c-1)^(c-1)]^e. Each composition determines a single p^e cylinder. The probability of the discarded spacings is exponentially small by Chernoff (independent geometric waiting times); in particular it is summable. By Borel-Cantelli almost every stationary point lies in the retained bank at all sufficiently high levels. Cover that full-mass set by the retained p^(-e) cylinders and let c decrease to 2, proving the dimension upper bound.

An explicit finite TV version uses c=9/4 and t=10/9. The count base is g=(9^9/(4^4*5^5))^(1/4)<4.692. Since E t^A=t/(2-t), the discarded probability is <0.987^e, from (t^(1-c)/(2-t))^e. Let U_e be the uniform law on the lifted collector coset, whether or not all those classes actually have positive mass. Its retained mass is at most (p/d_1)(g/p)^e. Thus for every p>=5,
```
 TV(X_e,U_e) >= 1 - 0.987^e - (p/d_1)(4.692/p)^e.
```
It tends to one. Even full support at every finite level is compatible with asymptotically maximal TV separation from uniform. The threshold between 3 and 5 is entropy capacity: 2 bits per odd return is more than log2(3), less than log2(5). The same boundary is the sign change of the mean real logarithmic gain log(p)-2log(2) of the geometric model. This is an exact shared threshold, not a theorem about all actual integer orbits. For p=3 the dimension obstruction is vacuous: neither Haar equivalence nor singularity is proved by this argument. It also does not settle the 7/4 Collatz bound or Hardy conjectures.

## Exact integer replay

```js
let checks=0;
for(let p of [3,5,7,11,13,17])for(let s of [-1,1]){
 let V=[1n],D=1n;
 for(let e=1;e<=3;e++){
  let q=p**e,u=(q+1)/2,d=1,a=u;
  while(a!==1){a=a*u%q;d++}
  let Z=Array(q).fill(0n);
  for(let x=0;x<V.length;x++)if(V[x]){
   let y=((s+p*x)%q+q)%q;
   for(let j=1,w=1n<<BigInt(d-1);j<=d;j++,w>>=1n){
    y=y*u%q;Z[y]+=V[x]*w;checks++;
   }
  }
  D*=((1n<<BigInt(d))-1n);
  let F=Array(q).fill(0n);
  for(let y=0;y<q;y++){
   F[y*u%q]+=Z[y];F[((p*y+s)%q+q)%q*u%q]+=Z[y];
  }
  if(!F.every((v,i)=>v===2n*Z[i]))throw 'stationary';
  if(Z.reduce((a,b)=>a+b,0n)!==D)throw 'mass';
  let d1=1,z=2%p;
  while(z!==1){z=z*2%p;d1++}
  if(Z.filter(v=>v>0n).length!==d1*p**(e-1))throw 'support';
  checks+=q;V=Z;
 }
}
console.log(checks); // 1,566,006 exact checks
```

Three archive connections: [marked endpoint clopen languages](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) distinguish support from weighting; [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) suggest keeping the logarithmic scale explicit rather than identifying a base with a combinatorial object; [degree-sensitive detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) shows the danger of using a fixed finite register for a growing precision. The peer's [two-ended horseshoe](https://github.com/eliottcassidy2000/each-problem/commit/a80149734d3889da091575befb375f828cefc464) is a different, finite-symbol paired support model; here the entropy of the entire geometric spacing language is charged. Positive global unit-height-record density for shift four is a separate physical statement, not implied by the stationary measure.

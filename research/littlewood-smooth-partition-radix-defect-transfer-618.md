# Partition duality: unique nontrivial two-map cycle and smooth-part radix defect compiler

Transfer 618/5413, index 354, [Opus March 14 S83](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a). S83 asks for the structural meaning of p(5)=7 and distinct-part q(7)=5, and for modular partition structure. Two results follow, one elementary rigidity and one mixed 2/3-adic restricted partition law. No claim about parity of unrestricted p(n).

## The partition bridge is unique at the level of composition

Write p(n) for ordinary partitions, q(n) for distinct-part partitions. For n≥4, p(n)>n: p(4)=5 and appending 1 injects partitions of n into n+1, with singleton (n+1) outside the image. For q, increasing the largest part gives an injection from partitions of n to n+1; its image has gap between largest and second largest at least two whenever the size is at least two. For odd output m=2k+1≥5 the omitted distinct partition (k+1,k) has consecutive top parts; for even output m=2k+2≥6 use (k+1,k,1). Thus q(m)≥q(m−1)+1 for m≥5, and q(11)=12 gives q(m)>m for m≥11.

Hence q(p(n))>n for every n≥6 since p(n)≥11, and p(q(n))>n for n≥11. A finite table closes the rest:
|n|p(n)|q(n)|q(p(n))|p(q(n))|
|---:|---:|---:|---:|---:|
|1|1|1|1|1|
|2|2|1|1|1|
|3|3|2|2|2|
|4|5|2|3|2|
|5|7|3|5|3|
|6|11|4|12|5|
|7|15|5|27|7|
|8|22|6|89|11|
|9|30|8|296|22|
|10|42|10|1426|42|

Thus the exact fixed sets are p: {1,2,3}, q: {1,10}, q∘p: {1,5}, p∘q: {1,7}. The nontrivial alternating composition cycle 5→7→5 is unique, not a global inverse duality. Iteration of q∘p below five (except fixed 1) reaches one; above five it grows unbounded. p∘q has the analogous threshold seven, with fixed 1,7. This supplies a genuine finite-cutoff theorem for the numerical echo.

The S83 vocabulary allowed parts through ten are {2,3,5,6,7,10}; unrestricted multiplicity gives **seven** partitions of 10, not five: 10,7+3,6+2+2,5+5,5+3+2,3+3+2+2,2+2+2+2+2. Do not replace that named set with a multiplicative monoid accidentally.

## Exact smooth-part product

For a set O of distinct positive odd bases, let D={2^a m: a≥0,m∈O}. Let F_D(x)=∏_{d∈D}(1−x^d)^−1 count unrestricted partitions into these parts. Every d has a unique odd base. Define C_O(x)=∏_{m∈O}(1−x^m) and R_d=x^d/(1−x^d). All products are locally finite. Then the *integer formal identity*
F_D = C_O · ∏_{d∈D}(1+2R_d)
holds. For each ray, multiply (1+2R_d)=(1+x^d)/(1−x^d); ∏_{a=0}^A(1+x^(2^a m))=(1−x^(2^(A+1)m))/(1−x^m), tending to 1/(1−x^m). This telescopes the entire binary ray, not just the first two powers.

Consequently F_D mod 2^r is exactly C_O times Σ_{j=0}^{r−1}2^j e_j(R_d:d∈D), with e_j the elementary symmetric functions on the actual distinct denominations. At precision r, at most r−1 exceptional denominations must be marked. This is a direct higher-order defect expansion; classical one-ray binary congruences are discussed in [Hirschhorn–Loxton](https://web.maths.unsw.edu.au/~mikeh/webpapers/paper6.pdf#page=1), whereas here the rays may be jointly infinite.

Take O={3^b:b≥0}, giving all 2,3-smooth parts including 1. Let P(n) count these partitions. C_O has exact coefficients c_n=(-1)^(ternary digit sum) if every base-three digit is 0 or1, otherwise zero (unique sum of distinct powers). Hence:

**Parity:** P(n) odd iff n has ternary digits 0,1. Exactly 2^k odd coefficients among 0≤n<3^k; density zero and fractal counting exponent log_3 2. Forbidding the part 1 multiplies by (1−x); the odd coefficients then have higher ternary digits all 0,1 and final digit 0 or2. More generally any odd base q≥3 gives exponent log_q2 with the analogous digit rule.

**Mod 4:** set D(n)=(v2(n)+1)(v3(n)+1) for n>0, and D(0)=0. This is the coefficient of ΣR_d, since smooth divisors can be independently chosen in both prime valuations. Then
P(n) ≡ c_n + 2 Σ_(0≤j<n) c_j D(n−j) mod4.
In that correction D(m) is odd iff both valuations are even. This is a genuine mixed ternary/binary observer; it retains the integer valuation of the difference n−j, not only the original ternary digit stencil. For example all powers 3^k are odd but the first ten mod4 values at them are 1,3,3,3,1,1,3,1,3,1. No claim of automaticity or nonautomaticity modulo4 is made.

**Mod 8:** let E(n)=Σ_(d smooth,d|n)(n/d−1), the coefficient of ΣR_d². Then the two-distinct-denomination coefficient is exactly
J(n) = (Σ_(1≤u<n) D(u)D(n−u) − E(n))/2.
Subtracting E is the diagonal collision charge, and division by 2 forgets order. Thus
P(n) ≡ c_n + Σ_(0≤j<n) c_j [2D(n−j)+4J(n−j)] mod8.
The same exact integer product gives every higher precision, not needing a guessed independent-contribution model. This applies to any odd-ray bank, but the ternary stencil is specific to O={3^b}. It gives no parity result on ordinary unrestricted p(n), nor reduction of positive Collatz orbits.

## Independent replay

```js
let N=4096,parts=[];
for(let a=1;a<=N;a*=2)for(let b=1;a*b<=N;b*=3)parts.push(a*b);
let dp=new Uint8Array(N+1);dp[0]=1;
for(let d of parts)for(let n=d;n<=N;n++)dp[n]=(dp[n]+dp[n-d])%8;
let C=new Int8Array(N+1);C[0]=1;
for(let b=1;b<=N;b*=3)for(let i=N-b;i>=0;i--)if(C[i])C[i+b]-=C[i];
let D=new Uint32Array(N+1),E=new Uint32Array(N+1);
for(let n=1;n<=N;n++)for(let d of parts)if(n%d===0){D[n]++;E[n]+=n/d-1}
function vp(n,p){let v=0;while(n%p===0){n/=p;v++}return v}
let J=new Uint32Array(N+1);
for(let n=1;n<=N;n++){
 if((D[n]%2)!==+(vp(n,2)%2===0&&vp(n,3)%2===0))throw Error('valuation');
 let S=0;for(let u=1;u<n;u++)S+=D[u]*D[n-u];
 if((S-E[n])%2)throw Error('pair parity');
 J[n]=(S-E[n])/2;
}
for(let n=0;n<=N;n++){
 let r=C[n];for(let j=0;j<n;j++)if(C[j])r+=C[j]*(2*D[n-j]+4*J[n-j]);
 r=(r%8+8)%8;if(r!==dp[n])throw Error(n);
}
console.log(N+1,parts.length); // 4097,56
```

This checks the full mod8 formula against elementary independent partition DP at every n through4096; the formal product proves all n.

## Cross-archive connections

- [Lucus summand graph Zeckendorf geometry](https://github.com/eliottcassidy2000/math/blob/2f8a7b6d35251b7001e01e0d7604f0a269d102c4/07-reflections/lucas-summand-graph-zeckendorf-geometry.md): here unique digit support is literal ternary rather than the Fibonacci carry language.
- [Golden multiplicative/additive duality](https://github.com/eliottcassidy2000/math/blob/2f8a7b6d35251b7001e01e0d7604f0a269d102c4/00-navigation/PROBLEM-LEDGER.md): the archived THM-4717 uses actual powers of both primes in additive difference labels; our mixed divisor register is exact and static, not its dynamical cycle.
- [Tagged automorphism random partition height](https://github.com/eliottcassidy2000/math/blob/2f8a7b6d35251b7001e01e0d7604f0a269d102c4/research/riemann-marked-automorphism-tower-random-partition-height.md): selected singleton blocks change true tower height. The current product keeps distinct exceptional part denominations instead of collapsing them to a multiplicity.
- Peer [von Staudt denominator tower](https://github.com/eliottcassidy2000/each-problem/commit/54e59af33766b0fed94dc200a6a34b4a612802a9) gives another exact finite prime observer without a global height theorem. The mixed parity defect expansion and [operad radix](https://github.com/eliottcassidy2000/each-problem/commit/5db340f112e3282b9e02c7295e2dce0aaea95e7d) have different radix laws; neither should be confused with p(n) mod2 or [prescribed duration Collatz mode](https://github.com/eliottcassidy2000/math/commit/2f8a7b6d35251b7001e01e0d7604f0a269d102c4).

Next: quantify the number of residues 2 versus 0 mod4 among non-Cantor inputs, and determine whether the mixed valuation correction has a finite observer in any radix. No unrestricted partition parity or Collatz proof.

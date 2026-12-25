# Sharp integer cooldown floor: exact second-order phase distribution

Extends [Lagrange's literal height-floor family](https://app.slack.com/archives/C0CR5PHT4LR/p1798216572212649) and [Shannon's exact greedy suffix law](https://github.com/eliottcassidy2000/each-problem/commit/7db426ab88d1b5c7ad7c28faf6dcb8b1de6fdda1). This is a deterministic arithmetic property of the reverse cooldown observer, not a claim of positive integer Collatz convergence.

Write W=W∞ for the least discounted reverse-cooling loss. On seed class 1 mod3, W(x)=(3/4)W((4x−1)/3). On class 2, W(x)=1/2+(3/8)W((8x−1)/3). On class 0, W(x)=1. These follow by greedy 10 and its forced 0+10 alternative. The depth-d observation W_d converges uniformly with error ≤(3/4)^d; it only depends on x mod3^d.

For k≥1, let r=(3^k−1)/2, x_k=1+3^r, and γ=log_3(4/3). Exactly r initial A renewals take x_k to 1+4^r, which is 2 mod3. After the next B renewal the new state y satisfies y−1=4(1+2^(3^k))/3. Put u_k=(1+2^(3^k))/3^(k+1), an integer unit congruent to 1 mod3. Then y−1=4·3^k u_k, and the next exactly k A steps take y to
    z_k=1+4^(k+1)u_k ≡2 mod3.
Thus the second-order observable of the sharp floor is exact:
    R_k=(4/3)^k[(x_k−1)^γ W(x_k)−1/2]=(3/8)W(z_k).
It in particular lies between 3/16 and 21/64, not tending to zero after this further normalization.

The normalized units are Cauchy at explicitly increasing 3-adic precision. Expanding (-1+3^(k+1)u_k)^3 gives
    u_(k+1)=u_k[1−3^(k+1)u_k+3^(2k+1)u_k²].
Start u_0=1. Therefore u_(k+1)−u_k is divisible by 3^(k+1), and u_k tends to a unit u_*≡1 mod3. For every m≥1, u_k≡u_* mod3^m once k≥m. The order of 4 mod3^m is exactly 3^(m−1), by v3(4^t−1)=1+v3(t) (elementary LTE). Consequently z_k, for k≥m, runs through each residue 2 mod3 exactly once per 3^(m−1) consecutive k, modulo 3^m.

This is an actual deterministic equidistribution statement along a named enormous-height sequence, not a Haar assumption on arbitrary positive integers. The empirical law of z_k tends to Haar conditioned on x≡2 mod3. The affine map (8x−1)/3 carries that conditioned Haar to unrestricted Haar. Since W is uniform limit of residue-cylinder functions, its pushforward on z_k converges in distribution to 1/2+(3/8)W_Haar. Therefore
    R_k ⇒ 3/16+(9/64)W_Haar
in the empirical Cesàro sense, with mean 3/16+(9/64)(4/5)=3/10 (the mean 4/5 follows from the three renewal branches). In particular the sharp height floor has a genuinely nonconstant second-order phase, whose distribution is a scaled version of the original stopped atomic law. Its support inherits the distinct interval closure and isolated points; there is no continuous component implied by this convergence.

Exact unit-clock control:
```js
const pow=(a,b,m)=>{let r=1n;while(b){if(b&1n)r=r*a%m;a=a*a%m;b>>=1n}return r};let checks=0,bins=[];
for(let m=1;m<=6;m++){
 let M=3n**BigInt(m),u=1n;
 for(let k=0;k<m;k++){let a=3n**BigInt(k+1);u=((u*(1n-a*u+(a*a/3n)*u*u))%M+M)%M}
 let seen=new Set();for(let k=m;k<m+3**(m-1);k++){
  let z=(1n+pow(4n,BigInt(k+1),M)*u)%M;seen.add(String(z));if(z%3n!==2n)throw Error("class");
  if(k<=30){let base=3n**BigInt(k+1),raw=(1n+pow(2n,3n**BigInt(k),base*M))/base%M;if(raw!==u)throw Error("unit");checks++}
 }
 if(seen.size!==3**(m-1))throw Error("period");bins.push([m,seen.size,String(u)]);
}
if(checks!==91)throw Error("checks");
```
Residue counts 1,3,9,27,81,243; stable units 1,1,19,73,154,397 mod 3 through 729 respectively. Three archive lenses: [relative unit returns](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/lagrange-hodge-odd-dyadic-slope-relative-unit-returns.md) distinguishes a return clock from its additive invariant; [Lucas unit-minus-one clocks](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/collatz_lucas_monotile_discrepancy_20260930.md) keeps the actual unit and exponent; [Pollock exact greedy second-order law](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/pollock-exact-eventual-greedy-index-optimum-and-second-order-law.md) motivates reading the next remainder rather than stopping at the first sharp scale. No inference about a particular near-neutral macro seed follows from the empirical law of this separate family.

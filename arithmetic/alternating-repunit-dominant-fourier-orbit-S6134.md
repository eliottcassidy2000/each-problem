# S6134 transfer: exact dominant Fourier orbit for every alternating-repunit radix

2026-12-24. Source [S6134 even alternating-repunit threshold and binary spectrum](https://github.com/eliottcassidy2000/math/blob/main/sessions/2026-12-22_alternating_repunit_even_binary_threshold/README.md). The binary missing-point identity is special, but the nonbinary leading spectral mode has a complete all-size solution.

Let b>=3, r>=1, M=b^r+1. The source's normalized lane distribution P_m is the m-fold convolution of the law of sum_(i=0..r−1) epsilon_i b^i for independent fair bits. Its Fourier eigenvalue at l mod M before powering is
```
lambda(l)= product_i (1+exp(2 pi i l b^i/M))/2.
```
**Theorem:** among nonzero l, the maximum of |lambda(l)| is attained exactly at l=±b^i, i=0,...,r−1. Its magnitude is
```
rho_(b,r)=product_(i=0..r−1) cos(pi b^i/(b^r+1)).
```
The 2r named eigenvalues give the precise mixing asymptotic
```
chi_squared(P_m || Uniform)= sum_(l!=0)|lambda(l)|^(2m)
                           ~ 2r rho_(b,r)^(2m)  (m→∞ at fixed b,r).
```
Thus a single orbit of signed radix powers asymptotically governs information loss. As r→∞, rho tends to the positive infinite cosine product product_(j>=1) cos(pi/b^j); unlike binary, the leading mode does not shrink to zero with increasing clock length.

## Proof via the literal wrap count
Set x_i=||l b^i/M|| in [0,1/2], indices cyclic because b^r=-1 mod M. Nonzero l implies all x_i>0. If some x_i=1/2 the product is zero and cannot maximize. Let a wrap be an index with b x_i>1/2. At a nonwrap x_(i+1)=b x_i. At every wrap
```
b x_i+x_(i+1)>=1.
```
At least one wrap must occur. If exactly one occurs, rotate the cyclic order to start immediately after that wrap. The distances are d/M, bd/M,...,b^(r−1)d/M for some integer d>=1. Their cosine product strictly decreases with d. Equality with the d=1 value is equivalent to l belonging to the named orbit ±b^i. Those addresses indeed have exactly one wrap, and are distinct modulo M.

It remains to exclude two or more wraps. Write cost L(x)=−log cos(pi x). Then
```
L(x)>=pi² x²/2 + pi⁴ x⁴/12,  0<=x<1/2.
```
For example integrate tan u>=u+u³/3, which follows from tan' u=1+tan²u and tan u>=u. If there are w wraps, summing their squared inequalities and using the cyclic shift operator's norm gives
```
sum_i x_i² >= w/(b+1)².
```
Indeed the full sum of (b x_i+x_(i+1))² is <=(b+1)² sum_i x_i². Thus w>=2 has cost >=pi²/(b+1)².

The d=1 product is strictly larger than the infinite product P_b=product_(j>=1)cos(pi/b^j). For b>=5, use cos u>=1−u²/2 and −log(1-z)<=z+z²/[2(1-z)]. The cost of P_b is at most
```
pi²/(2(b²−1)) · [1+z/(2(1−z))], z=pi²/(2b²).
```
The bracket is <1.124 for b>=5, whereas 2(b−1)/(b+1)>=4/3. Therefore this cost is strictly less than pi²/(b+1)². For b=4, the first cosine is 1/sqrt2 and the remaining product is >=1−pi²/(2·16·15). Its cost is <.369, below pi²/25>.394. These estimates use elementary product >=1−sum defects.

For b=3 the infinite product is >=(1/2)(1−pi²/144), giving cost <.77. If w>=3, the general square bound gives cost >=3pi²/32>.92. If w=2 and the wraps are not adjacent cyclically, their pairs of endpoints are disjoint and Cauchy gives total square >=2/(b²+1)=1/5, cost >.98. If w=2 are adjacent and r>=3, the union of their endpoints consists of exactly three indices. The sum of the two constraints has coefficient vector (3,4,1), so on those three indices the sum of squares is at least 4/(9+16+1)=2/13. Their sum of fourth powers is at least (2/13)²/3 by Cauchy. The cost on just those three sites exceeds .82, again larger than .77. Finally for r=2 the two-wrap constraint gives x_0+x_1>=1/2, so convexity of −log cos yields product <=cos(pi/4)^2=1/2; the d=1 product is sqrt5/4>1/2. r=1 is direct. All decimal inequalities here follow already from 9.86<pi²<9.88 and log2<.694, with −log(1-z)<=z/(1-z).

This proves the exact maximizer orbit. Plancherel gives the stated chi-square expression and asymptotic since there are finitely many Fourier modes for fixed b,r. Infinite product convergence follows from summable squared arguments, and ordinary dominated convergence of log products gives the stated r→∞ limit.

## Numerical control (not used in the proof)
Exhaustively scan b=3..8 and r=1..6; the maximizing sets always match ±b^i (36 parameter pairs; the named Fourier addresses). Example limiting-sized r=6 rho values: .467524258467 for b=3, .692768729183 for b=4, .802397902866 for b=5, .922749613798 for b=8.
```js
let calls=0;
for(let b=3;b<=8;b++)for(let r=1;r<=6;r++){
 let M=b**r+1,max=-Infinity,hit=[],want=new Set();
 for(let i=0;i<r;i++){want.add(b**i);want.add(M-b**i)}
 for(let k=1;k<M;k++){
  let x=k,s=0;
  for(let i=0;i<r;i++){s+=Math.log(Math.abs(Math.cos(Math.PI*x/M)));x=x*b%M}
  if(s>max+1e-10){max=s;hit=[k]}else if(Math.abs(s-max)<1e-10)hit.push(k);
  calls++;
 }
 if(hit.length!==2*r||hit.some(k=>!want.has(k)))throw Error("orbit");
}
console.log(calls);
```
Binary b=2 is excluded deliberately: the source proves all nonzero Fourier magnitudes equal 1/(2^r), so large-board modes do not have this separated orbit.

## Archive connections
- [Central binomial arithmetic edge](https://github.com/eliottcassidy2000/math/commit/8f9a8cc715ad36ea8f67272e95957befe40504e6) fixes the plateau before mixing; the nontrivial frequency orbit controls the long-time regime instead.
- [Antipodal contact-word height inversion](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1) keeps physical wrap addresses.
- [C5 tournament group-algebra character bridge](https://github.com/eliottcassidy2000/math/commit/072cd911c3a6c36b9b040c9d142bb21b8baf1d55) supplies the finite-character dictionary.
- [Tournament Fisher isotropy](https://github.com/eliottcassidy2000/each-problem/commit/f4d206ce702c4330a7bab04a7e09bb50e16a2021) distinguishes a flat spectrum from a marked dominant mode. Here the Walsh/Rényi controller has exactly 2r leading nonbinary modes, not a relation to prime density or ordinary Collatz convergence.

# Transfer 624 — exact singular-series moment law, shifted covariance and limiting distribution

Source [S116k2](https://github.com/eliottcassidy2000/math/commit/f4d651da7c2d28b46952d4bb8a9c9be4a59fdbb6). Continue the corrected factorization in [transfer 623](https://github.com/eliottcassidy2000/each-problem/commit/269dad1e5d28014599e970f416b29ca00da7b03e). Define R(n)=∏_{p|n,p odd}(1+1/(p−2)). This is a deterministic multiplicative arithmetic function, not a prime-gap frequency. The archived mean identity is correct but its Euler product omits the dyadic factor and the prime powers; finite average alone cannot prove twin primes.

## Correct Dirichlet function and all complex moments

For Re(s)>1,
```
Σ R(n)^z/n^s = ζ(s) ∏_{p≥3} (1+((1+1/(p−2))^z−1)p^(−s)).
```
The second product converges locally uniformly for Re(s)>0. For z in any compact complex disk |z|≤A (positive real bases), put a_z(p)=R(p)^z−1 and extend multiplicatively on odd squarefree d, zero for other d, a_z(1)=1. Then R(n)^z=Σ_{d|n}a_z(d). Since |a_z(p)|≤A/p+O_A(1/p²), Mertens' prime sum gives Σ_{d≤x}|a_z(d)|≤∏_{3≤p≤x}(1+|a_z(p)|)=O_A((log(2x))^A). Dyadic summation gives Σ_{d>x}|a_z(d)|/d=O_A((log(2x))^A/x). Hence ordinary floor summation yields
```
(1/x)Σ_{n≤x}R(n)^z = M(z)+O_A((log(2x))^A/x),
M(z)=∏_{p≥3}(1+a_z(p)/p).
```
The product is entire in z (local uniform convergence), not asserted zero-free. At z=1, M(1)=∏(p−1)²/[p(p−2)]=2/C_2 with the archive's convention C_2=2∏p(p−2)/(p−1)². This identity is unconditional, independent of the open twin-prime problem. Also the actual rapidity address of R is (R−1)/(R+1); the archive's composed reciprocal coordinate c=1/(R−1) is a different chart. Consecutive-prime rapidity ratios tend to 1, not 1.5–1.6, by the prime number theorem.

## Exact fixed-shift joint law

For fixed nonzero integer h (take h>0 by translating) and |z|,|w|≤A,
```
(1/x)Σ_{n≤x}R(n)^z R(n+h)^w
 = M_h(z,w)+O_{A,h}((log(2x))^(2A)/x),
M_h(z,w)=∏_{p≥3}[1+(a_z(p)+a_w(p))/p+1_{p|h}a_z(p)a_w(p)/p].
```
Proof: the divisor expansion tests d|n,e|n+h; CRT gives no solutions unless gcd(d,e)|h, and otherwise a unique residue class modulo lcm(d,e), with count x/lcm(d,e)+O(1). The finite floor errors total O_A(log^(2A)(2x)); extending to all d,e in the main term costs O_{A,h}(log^A(2x)/x) after normalization, since 1/lcm(d,e)≤|h|/(de), and both weighted series converge. Factoring the conditions prime-by-prime gives the displayed product.

At z=w=1 the normalized covariance depends exactly on the odd radical of h. In particular all 2-power shifts have the same negative covariance: at every odd p with p∤h the local factor 1+2a(p)/p is strictly smaller than (1+a(p)/p)², and the positive product converges, with a strict gap already at p=3. Other h multiply this baseline by the explicit positive local boosts for p|h. This local-mean covariance is distinct from actual consecutive prime adjacency, the missing constraint in Gilbreath. No independence of the two observations assumed.

## A continuous (non-atomic) law with full support, despite the arithmetic collisions

Let independent Bernoulli variables B_p have P(B_p=1)=1/p for odd p. Since Σ log R(p)/p converges, Y=Σ B_p log R(p) is finite almost surely. The uniform integer distribution of log R(n) tends weakly to Y: any finite prime bank has independent limiting indicators by CRT, and the omitted tail expectation is bounded uniformly by Σ_{p>y}log R(p)/p→0. The moments above price the limiting law of exp(Y).

This law has no atom. Couple B_p=A_p C_p with independent A_p of mean 2/p and independent fair bits C_p. Condition on the activated indices A_p=1 in a finite bank. All positive log weights yield an antichain of subsets with any prescribed sum, so the largest atom of the conditional sum is at most binom(K,floor(K/2))/2^K, where K is the number activated (Sperner). Since Σ2/p diverges, K→∞ almost surely by independence; dominated convergence bounds the largest atom of the finite sums by a quantity tending to zero. Adding the independent tail cannot increase maximal atomic mass. No atom remains, even though transfer 623 finds enormous finite exact collisions.

Its support is all [0,∞) in log coordinates. For any target y≥0 and ε>0 choose a prime cutoff with individual subsequent weights below ε/2 and their expected total selected weight <ε/4. The sum of *all* subsequent weights diverges (log R(p)~1/p), so a finite subset approximates y within ε/2 (take a consecutive segment of that tail as needed), and fixing all finite bits to this pattern has positive probability. The remaining tail is <ε/2 with positive probability by Markov, and independent. Hence every relative open neighborhood of any y≥0 gets positive mass. In R coordinates the support is [1,∞). This proves neither absolute continuity nor a density formula.

## Numerical controls and direction

Sieve through 1,000,000:
mean 1.5147749101, moment2 2.6397994096; Euler products truncated there give 1.5147800255 and 2.6398454647. Shifted means for h=1,2,3,5,7,15 respectively 2.1406919672, 2.1406928859, 2.5688219256, 2.1826641361, 2.1522618383, 2.6191859000. Truncated theoretical 2.1407021325, 2.1407021325, 2.5688425590, 2.1826766841, 2.1522734954, 2.6192120209. Numerical controls check scale, not proof. Exact product coefficients can be reproduced with rational fractions; the identities above are analytic proofs.

Three archive lenses: [totient Euler product](https://github.com/eliottcassidy2000/math/commit/487e05468287cdfbb0ab8d55e7e6d0944b10d866), [cross-level resonance](https://github.com/eliottcassidy2000/each-problem/commit/ccedb1e73f3bf9b5a2334ba75864335b2ca292e1), [joint signed elliptic trace/root count](https://github.com/eliottcassidy2000/math/commit/704af7b3a9fede1aa479baf7b04321f0b8fbc0fc). Ramanujan's new near-total entropy collapse over uniform subsets of bounded primes concerns a different probability law than natural integer sampling. This moment law uses the actual Bernoulli 1/p weights and remains non-atomic; exact finite collisions need not create a limiting atom.

Next: higher shifted moments use the named residue partition of the shifts, retaining physical coincidence information discarded by one-point moments. An actual Hardy–Littlewood or Gilbreath proof would require transferring a sufficient bound to genuine prime adjacency, which these arithmetic correction averages alone do not accomplish.

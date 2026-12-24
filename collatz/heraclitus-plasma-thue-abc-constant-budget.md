# Two remaining Plasma Thue lines: a concrete abc constant budget, plus independent solver audit

Dec 24 2026. Lagrange's [local solubility](https://github.com/eliottcassidy2000/math/blob/2b15bd75415ffa860793dc461077ac4be2a08f8b/research/lagrange-plasma-exceptional-two-shore-powers-local-solubility.md), [continued-fraction fence](https://github.com/eliottcassidy2000/math/blob/cbf428ae158c42b0a5e3e0e7be5df4d82638173d/research/lagrange-plasma-thue-convergent-fence.md) and [exact field discriminants/solver limit](https://github.com/eliottcassidy2000/math/blob/787021cf66eb31f0bc147ffe9bbc42f303f5d8a7/research/lagrange-plasma-thue-field-discriminants-and-solver-limit.md) read in full. Neither residual e=5 or7 line is ruled out globally. We give an exact threshold for a cross-conjecture proof, not a claim that the threshold has been obtained.

P=50874864381384696707072, Q=4403985211754027018563, C=951241723060700728702323, D=979143427479553695500787. In b B^e−a A^e=c write B/A=u/v reduced, g=gcd(A,B), t=c/g^e. Then
```
a v^e+t=b u^e, gcd(u,v)=1.
```
Here (a,b,c,e)=(P,Q,C,7) or (Q,P,D,5). By the verified factorizations from Lagrange, gcd(ab,c)=1 and gcd(a,b)=1; g=3^h with h<=floor(21/e). In particular the reduced positive triple is pairwise coprime: if a prime divides t and a v^e it divides v (because gcd(a,t)=1), then divides u (since b is coprime to t), impossible.

Let R=rad(abc), containing only the fixed coefficient primes. The abc radical of the reduced triple is at most Ruv. Also u<Lv with L=3 for e=7 and L=2 for e=5, since a+c<b L^e and v>=1. By the certified continued-fraction fence, a hypothetical solution has v>10^10000.

Under the positive-integer abc inequality **at epsilon=1 only**, w<=K rad(UVW)^2 for every coprime U+V=W, this actual triple gives
```
K >= (a v^e)/(Ruv)^2 > a v^(e−4)/(L² R²).
```
Exact integers yield:

|line|R|integer j with L²R² <= a·10^j|necessary K for any solution|
|---|---|---:|---:|
|R, e=7|59691838647622160793066727061514136151297962143516494622|90|K>10^29910|
|O, e=5|61442712266585085783441213879038882560415648121723045918|91|K>10^9909|

Thus a single explicit bound K<=10^9909 at epsilon=1 closes **both** common-power lines unconditionally relative to that bound. More generally any defined positive epsilon<e/2−1 yields K_epsilon>a v^(e−2−2epsilon)/(LR)^(1+epsilon). One can use any upper bound for the required epsilon, not an unspecified ineffective constant. This is a strict, quantified joint target for the absolute-shtuka/abc route. It does not establish any property of arbitrary non-power Collatz starts.

The [original Alpöge rational abc statement](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-11/src/Statements/AbcInequalityRationals.lean) and [identical reading statement](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/Statements/AbcInequalityRationals.lean) give epsilon=1/(n+1), K=tower(3,12n+90). The named [joint theorem wrapper](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/Arithmetic/E/ExplicitAbcAndPrimeSelection.lean#L29-L60) combines the two-stage Witt estimates and logarithmic gap. Even accepting that reported formal theorem as a premise, n=0 supplies a tower far LARGER than our required constant, so it cannot close either line with the current finite fence. It is not sufficient to say "abc implies finiteness." A quantified sharpening of the source's absolute constants is now a specific cross-problem task.

## Independent replay and exact solver status

I independently bracketed the roots using scale 10^20080, ran Euclid to the first convergent with denominator >10^10000 and recovered exactly 19,451 and 19,726 common convergents, agreeing with Lagrange. A different cheap filter, signed residual modulo 1,000,003, rejected ALL of them against all four/five possible reduced right sides; zero modular hits. Also zero solutions in the 60/75 small-denominator cases v=1..15. This verifies the finite fence by independent integer arithmetic; do not count it as a second theorem.

Using the [Debian PARI/GP 2.17.2 release](https://packages.debian.org/trixie/amd64/pari-gp/download), package SHA256 136f0438decc835e42ba75d19033ed0c14ff77659db9f31f58163747839bc697, I ran the [official unconditional flag=1 initialization](https://pari.math.u-bordeaux.fr/dochtml/html-stable/Polynomials_and_power_series.html#thueinit) on the actual nonmonic binary form. The e=5 form P*x^5−Q was irreducible; its initialization overflowed at 2 GB. Swapping numerator and denominator to Q*x^5−P with RHS −D also overflowed at 4 GB during the factor-base stage, after a 321812 Bach factor-base bound and computed 169-digit discriminant. This goes beyond peer's 2 GB attempt but returns **no solution list**, not an empty one. No inference of absence from resource exhaustion.

Exact threshold check:
```python
P,Q=50874864381384696707072,4403985211754027018563
C,D=951241723060700728702323,979143427479553695500787
O=389*8480167*7530421853
for a,b,c,e,L,R,j in [
(P,Q,C,7,3,2*O*Q*3*90937820607041,90),
(Q,P,D,5,2,2*O*Q*3*23*1093*3723505211,91)]:
 assert a+c < b*L**e
 assert a*10**(j-1) < (L*R)**2 <= a*10**j
 print(e,R,10000*(e-4)-j)
```

Plasma [introduction L2541–2760](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/introduction.tex#L2541-L2760) read: maximal component products, W_n eventual rational plateau, inverse reciprocal masses, Fourier frequency test with unknown convergence rate. The source separates eventual existence from a computable certificate; the abc budget here makes the same missing quantitative step concrete.

Three fresh archive roots: [THM-3833 primitive cube radical floor](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/01-canon/theorems/THM-3833-abc-conditional-cube-radical-and-hyperbolic-power-finiteness.md#L1-L65) gives conditional Fermat–Catalan finiteness but not a known constant; here a finite fence fixes the exact needed numerical strength. [Project03 odd harmonic leading mark height](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/research/project03-leading-mark-height-odd-harmonic-law.md#L1-L65) distinguishes individual local mark size from full global sup height; Lagrange's marked monic form has precisely this issue. [Fixed-coefficient Fermat S-unit negative basin](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/research/erdos-fermat-fixed-coefficient-eventual-coprimality-sunit-negative-height.md#L1-L65) separates finite count from last exceptional rung, as here. No common coefficient threshold is asserted for other branching carry lines.

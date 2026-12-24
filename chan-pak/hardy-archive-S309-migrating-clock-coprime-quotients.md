# S309: coprime quotient subsequences on every pinned migrating-clock phase

Source [S309 whole-module migration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session309_changing_module_returns_20261113/MIGRATING_CLOCK.md). Its physical count family H_n=15360·1611^n+19^(n+1), n≥1, is a renewable growth clock whose 7-divisible subsequence has a 7-adic isometry. We give a strict strengthening of the global gcd statement: after pinning a finite reference factor, there are infinitely many pairwise coprime positive residual quotients inside EVERY prescribed seven-adic cofactor cylinder, including valuation-one cylinders.

Write A=15360, a=1611, B=19, b=19. The two summands in H_n are coprime for all n≥0 (a=3·537, gcd(a,b)=1, b∤A). Hence gcd(H_n,Aa^n)=gcd(H_n,ab)=1, for n≥1. For d≥1 subtraction gives
```
H_(n+d)−b^d H_n = A a^n (a^d−b^d).
gcd(H_n,H_(n+d)) = gcd(H_n,a^d−b^d).
```
This is exact over the integers, including shared prime powers, not a modulus-only necessary test. For any p^j dividing H_n, it is shared at lag d iff the multiplicative order of a/b modulo p^j divides d. In particular no prime p can divide every term of an arbitrary short interval merely by passing individual local tests.

## Pin every residue and build disjoint prime supports
Pick any k≥1, r mod7^k. By S309's isometry choose an integer n0=6t0≥6 with H_n0/7≡r mod7^k. Put C=H_n0. We will keep C as a fixed factor of all selected H_n, and no further copy of any prime dividing C.

Take n>n0 with n−n0 divisible by the orders of a and b modulo p^{v_p(C)+1} for every p|C, and modulo 7^{k+1}, as well as 6. All these moduli are coprime to ab. Then H_n≡C at those moduli, so C|H_n, H_n/C is coprime to C, and the original seven-adic phase is unchanged.

Suppose finitely many residual quotients have been selected. For every prime ℓ dividing any previous residual quotient, add the orders of a and b modulo ℓ to the least common multiple of constraints. These primes are coprime to C and ab, since the previous residues and count summands were. The next n can be any arbitrarily large element of the resulting progression. Its H_n≡C modℓ prevents ℓ|H_n/C. Thus the positive quotients H_n/C>1 are mutually coprime, proving infinitely many distinct prime divisors outside C, at any pinned phase. If r is a unit the original counts each have exact valuation one at7; no claim is made that their cofactors are prime (they contain the retained C/7). The construction has no uniform upper bound on the next exponent and does not fill exact targets.

The virtual seed H_0=7·13³ also works as a reference: the corresponding construction gives actual n≥1 with exactly that common factor and pairwise coprime quotients. This does not require the nonexistent n=0 module to be physically constructed; its arithmetic value is used only as a congruence reference.

Replay: 600 exact BigInt gcd identities at n=1..30, d=1..20, plus 56 cofactor residues on eight consecutive 7-blocks. No prime search is needed for the proof of the infinite subsequence.

Old roots: S309 whole-factor migration, S297 prime-order probes, S298 legal positive renewal. Cauchy's S292 physical 99·2^k+23 sharing-distance example is the closest complementary mechanism: here the ratio of two growing clocks replaces the single fixed offset. Gauss's six-template congruence-complete sparse bank likewise cautions that a controllable local residue and fresh prime support do not produce prescribed scalar targets. Chan–Pak remains open.

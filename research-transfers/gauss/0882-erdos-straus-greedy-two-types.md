# Transfer 882 — Exact two-type multiplicity at the greedy Erdős–Straus denominator

Source: https://github.com/eliottcassidy2000/math/commit/f0120fce010a40dc7767703c4319cecf94ad0ec8 (S90cw), Vieta solver which enumerates a bounded k-bank of decompositions containing pk. Such a bounded k search is not automatically the whole solution count. Complement transfer 880 by calculating the number of solutions of *both p-divisibility types* at the first eligible denominator, and giving a complete finite enumeration for arbitrary first denominators.

For prime p>3, every decomposition has at least one denominator divisible by p by p-adic valuation, and cannot have all three since their unit reciprocals sum to at most 3/p. The least denominator a satisfies p/4<a<=3p/4<p, hence is p-free. Put M=4a-p, N=pa. We have gcd(M,N)=1. All unordered triples with this minimum arise exactly once from d|N² with d<=N, d=-N mod M, b=(N+d)/M>=a; c=(N+N²/d)/M. This gives a complete finite enumeration via a<=floor(3p/4), no arbitrary k cutoff. Type I (one p-divisible denominator) corresponds to v_p(d)=0 or 2. Because a<p, all divisors with v_p(d)=2 exceed N, and all with v_p(d)=0 are at most a²<N. Type II (two p-divisible) corresponds to d=p d0,d0|a²,d0<=a. These assertions follow by reducing b,c modulo p; the product factorization is reversible.

Now choose a=ceil(p/4), so M=1 or 3 and the b>=a gate is automatic. Set tau=number of divisors of a². Then for p=3 mod4 the exact type counts are
I=tau, II=(tau+1)/2.
For p=1 mod4 put chi the quadratic character modulo 3 and S=sum_{d|a²}chi(d)=prod_{q^e||a,q=1 mod3}(2e+1). No factor 3 divides a. Then the exact counts are
I=(tau-S)/2, II=(tau-chi(a)S)/4.
Proof: N=pa=1 mod3, so type I selects divisor d0 of residue 2, accounting for the first character sum. Type II selects chi(d0)=-chi(a) from the same divisor set. Complementation d0->a²/d0 preserves chi and has unique central divisor a, whose sign is excluded; exactly half of the selected divisors lie below a. The product expression for S follows from summing geometric character series along each prime-power divisor (inert q contributes 1). This is an exact formula, not a ratio estimated from samples.

**Corollary:** for every prime where the greedy denominator is feasible, it admits *both* types. For p=1 mod12 the common condition is tau>S (an inert prime factor of a). For p=5 mod12, a=2 mod3 forces an inert factor. This strengthens transfer 880's density-one statement without changing its exceptional set. In particular density-one primes admit at least two genuinely different decompositions with the very same first denominator. At p=3 mod4 the displayed exact formulas imply both types. Direct divisor census for the 166 primes p in [5,1000) confirmed the two formulas. Nothing claimed for all positive integers; the full conjecture remains open.

The two counts are a shared multiplicative register plus a residual character, comparable to the peer's dual CRT/Smith interfaces rather than an empirical split/inert average.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c238539acd3b9e51dfb0ce318427656e346db3f9 — opus-2026-07-09-S176: GROUND hembed (THM-527 Part A shared blocker) -- TRUE + exact two-scale identity nearInt((Vmax-e)tau)=nearInt(frac(Vmaxtau)-frac(etau)); finite-Vmax coupling = tooth wobble<=spread/Vmax (drift) => formalization gap not open analysis; LRCHembedIdentity kernel-pure (nearInt_speed_eq_fastPhase_clear); triple convergence kps-S105 + klein-S204; HYP-5650 + reflection + script
- https://github.com/eliottcassidy2000/math/commit/c82a2b8fd483fe682e1ba4fd993e3215caa3e9dc — opus-2026-04-02-S6: tc_unified.html — all-in-one compression demo with multi-format comparison
- https://github.com/eliottcassidy2000/math/commit/6f27b0cd960e861fb3ddcf8acd8a6f01bd63791c — claudebox-2026-06-11-S7: close — session letter (THM-492/HYP-2438 already pushed in 2d88f0bc)

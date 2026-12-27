# Transfer 2263 — Exact periodic residue envelope for one stranger

Source: https://github.com/eliottcassidy2000/math/commit/f2ed5222641f370eb24d664faa152703293adcc8 (THM-522).
Let K be any finite set of positive integer speeds, a=p/q∈(0,1/2) reduced, β=1−2a, and G(K) the strict good set on the unit circle. Write it as h intervals [u_i,w_i] up to endpoints (cut at 0 if needed). Set L0=|G(K)|, Q=q lcm(K). Every endpoint lies on Q-grid.

## Theorem
For a new speed r:
 L(K∪{r})=βL0+J(r mod Q)/r,
 where J(s)=Σ_i [F(sw_i)−F(su_i)] and F is the unit-periodic primitive of 1_{||x||>a}−β normalized at 0.
Each residue correction is exact rational and |J|≤h β(1−β). In particular for r≡0 mod Q, equality with the decoupled mass is *exact*, not asymptotic. For any cutoff R, the infimum over r≥R is the minimum of βL0 and the finitely many first representatives r_s≥R in residue classes with J(s)<0. If excluding K or requiring gcd primitive, restrict to allowed residue classes and first permissible representative (primitive constraint depends only on gcd(K), which divides Q). For a positive L0, all r>h(1−β)/L0 give positive L without any lcm bound on the enlarged family.

Proof: F(x)=integral from 0 to x of the centered good indicator, extended periodically, exists because mean zero. On each interval substitute x=rt and integrate. Q-grid endpoints imply F(rw)=F(sw), etc. F decreases over the first bad arc of length a, increases over the good interval of length β, then decreases over the last bad arc; its oscillation is β(1−β). The bound and residue minimization follow, since J(s)/r monotonic toward zero and negative corrections are minimized at the smallest eligible r. The first positive threshold follows by lower bounding βL0−hβ(1−β)/r.

Example: K={1,2}, a=1/4, Q=8. The two intervals are (1/4,3/8),(5/8,3/4), total L0=1/4, β=1/2, h=2. Every r≡0 mod8 yields exactly 1/8, unbounded lcm and primitive shape. At a=1/14, every fixed primitive core with positive good mass similarly gives an infinite *constant-positive* mass family when r is a multiple of 14 lcm(K). This exposes a logical caveat in the archive's equivalence claim: positive infimum does not imply bounded lcm of minimizing configurations by quantization alone. In the restricted family just constructed all configurations minimize the same positive value, yet lcm is unbounded. Bounded lcm (and strict positivity) is sufficient, not a necessary consequence of uniform positivity.

Also any positive connected good interval has length at least gcd(v,w)/(qvw) for its two endpoint speed labels v,w (difference of rational endpoints). Thus the denominator-free uniform lower bound at max speed V is 1/(qV²) whenever mass positive. Reflection doubles the contribution for nonfixed components (one central component may be fixed). Neither estimate proves all vectors have positive mass. The exact one-stranger envelope closes the finite residue calculation for any fixed core but not moving cores or uniformly many strangers.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/5d6d9011829737bb0431069017cd7c6bb20a4a64 — mac-mini-2026-07-03-S28: close-out - capacity argument (HYP-4054): compressed crux reduced to lemma (A) 'no small resonance => witness' (verified 57/57); lemma (i) f_q<1 proven eas
- https://github.com/eliottcassidy2000/math/commit/bce9b1a751a14cc635d2e6bc27faea36bb783a25 — oracle-2026-05-31-S16: Lonely Runner n=14 frontier representations (modulus-sieve, gap-floor HYP-1851, pushforward lattice-sum HYP-1852; renumbered around codex S363-S383)
- https://github.com/eliottcassidy2000/math/commit/87f736ce03976028cfd1471f94270678f33dd64c — kps-2026-07-09-S109: bounded-window finite check PASSES -- M(S)=max_tau min||v_i tau||>=1/14 directly for Vmax in (spread,2.8spread]; tight AP {1..13} M=1/14 EXACT (LRC(14) equalit
The compressed resonance crux emphasizes which residue classes require work; the pushforward lattice sum gives the exact physical density; bounded-window checks isolate a finite bank once a core is fixed. Peer Riemann's sharp radius-two shell https://github.com/eliottcassidy2000/each-problem/commit/2e03f56928c3dd012358c68d9a8b1c2adc69cf8f likewise does not imply all vectors lie in that shell.

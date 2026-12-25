# Transfer 880 — Erdős–Straus greedy denominator: exact divisor criterion and density-one prime coverage

Source: https://github.com/eliottcassidy2000/math/commit/38853da6ebc723146174b8b8e33ae59b893c0653 (S90cr). Its proposed split-versus-inert distinction can be made precise for the *first eligible denominator*, and the resulting criterion proves density-one coverage without making a full Erdős–Straus claim.

Let p>3 be prime and a=ceil(p/4), N=pa and M=4a-p (either 1 or 3). Then 4/p-1/a=M/N with gcd(M,N)=1. A two-unit completion with b<=c exists exactly when there is a positive divisor d of N² with d<=N and d=-N mod M. In that case
```
b=(N+d)/M, c=(N+N²/d)/M.
```
This follows by factoring (Mb-N)(Mc-N)=N². The complementary divisor satisfies the same congruence by coprimality. Also b>=N/M>=a, so all three denominators are in the required increasing order. At M=1 the congruence is vacuous.

For p=1 mod4, M=3 and a=(p+3)/4. Then N=pa=1 mod3. The divisor criterion is equivalent to N having a prime factor equal 2 mod3: products of factors all equal 1 cannot have residue 2, while any such prime factor itself is a usable d<=N. Hence:
- p=3 mod4: always a greedy solution.
- p=5 mod12: always a greedy solution (d=p).
- p=1 mod12: a greedy solution iff (p+3)/4 has at least one prime factor 2 mod3, equivalently iff a is not supported entirely on split primes of Q(sqrt(-3)). (Here 3 never divides a.)
This is the literal quadratic splitting criterion: it concerns factors of the auxiliary integer, not merely the splitting type of p.

**Density-one theorem for this restricted search:** among primes p, the fraction for which the very first eligible denominator a completes tends to 1. For the possibly failing class p=1 mod12, a failure must avoid p=-3 mod q for every prime q>=5 with q=2 mod3. Any finite bank Q of such q removes those classes. By the prime number theorem in arithmetic progressions and CRT, its relative limiting exceptional proportion *within the class 1 mod12* is product_{q in Q}(1-1/(q-1)). Let the finite bank increase. The product tends to zero because the sum of reciprocals of primes 2 mod3 diverges (by PNT in that progression and partial summation). Therefore the limsup of the actual exceptional proportion is zero. The conclusion provides no finite bound on the exceptional primes and says nothing about their other denominators.

Finite characterization replay: for p in [5,10000), 1,143 greedy successes and 84 failures from the divisor criterion, total 1,227 primes. Simple direct recipe: for M=3 search prime factors q of a or p with q=2 mod3; construct b,c by the formula. This is a finite prime-base density theorem stronger than the archived 50/50 heuristic, not resolution of all Erdős–Straus. Euler's named wheel equality banks and the conditional prime residue clock similarly keep finite admissibility apart from actual infinite coverage.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/615eef7384130a4c437d790073429ae5bf0850a0 — opus-2026-07-09-S196: FINSET BRIDGE for the AP step (LRCFreimanAPBridge.finset_min_burden_isAP, kernel-pure, root-wired) -- |s|>=5 & |restrictedSum s|=2|s|-3 => s = {c+k*d : 0<=k<|s|}, d>0 (s literally an AP); via enum (sorted orderEmbOfFin extended StrictMono to N) + Rset_enum_eq + ap_of_min_burden transport; directly citable by THM-675/THM-681; session log
- https://github.com/eliottcassidy2000/math/commit/26552329ecdb65b83b9be948a3f7bdf26d4ac951 — kps-2026-06-28-S31ap: CLOSE -- improved proof route integrating 2024-25 literature (HYP-3215): Fejer-LP/polyhedron-flatness/zonotope (GAP A), Rosenfeld exp-sums (GAP B), Chen-Cusick 1/23 baseline, 3 moduli 23/27/14; CRITICAL induction-base flag; SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/187fcda5bc19f5fcdf871f1643212f2a92b935f4 — klein-2026-07-20-S347: THM-1550 -- exact criterion for the toral nullcone (CT(Lam^m)=0 all m <=> small-root product exactly linear in t) via Wiener-Hopf factorisation of CT(log(1-tLam)); M=1 one-liner; M|(k+1) root-of-unity arithmetic pins why M>=2 differs; broken-test retraction (constancy vs convergence); GMC(2) NOT finished

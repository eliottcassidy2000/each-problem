# Transfer 1819 — exact twin-index representation counts and local variance
Source: https://github.com/eliottcassidy2000/math/commit/a90a904bc699d5523be98693d1e1668c403f3072 (Oracle S521). Extends transfer1813's structural convolution correction including the exceptional prime 3.

Let A={a≥1:6a±1 prime}, R(m)=#{(a,b)∈A²:a+b=m}, ordered. Let T(N) be the number of ordered pairs of twin-prime members summing to N, repetition permitted. For m≥2 the three exact reads are
T(6m−2)=R(m)+2·1[m−1∈A],
T(6m)=2R(m),
T(6m+2)=R(m)+2·1[m∈A].
Proof: same-sign choices of the nonexceptional twins give exactly R(m) ordered pairs, mixed signs twice that. The sole exceptional member3 contributes the two orders with 6(m−1)+1 or6m−1, respectively; center only gets 3+3 at m1, excluded. Thus simultaneous nontrivial absence is equivalent to R(m)=0 and m∉A. An exact center reduction for the right member must account for 3; the observed zero mismatches on finite ranges do not remove that term mathematically.

**Local variance law.** Use the preceding exact C_p(m) count for p≥5 and normalize f_p(m)=p C_p(m)/(p−2)^2. Under uniform residue m modp, E f_p=1, and
Var f_p=(6p−16)/(p−2)^4.
Indeed C_p=p−4+Z, where Z is2 on one lane,1 on two lanes,0 elsewhere. E Z=4/p, E Z²=6/p; rescale. Independent CRT residue coordinates therefore give the finite-wheel normalized density product mean1 and second moment ∏(1+(6p−16)/(p−2)^4). This product converges (tail p^(−3)), so the associated product random variable converges in L² by the martingale convergence theorem, with positive finite second moment and mean1. Each factor is symmetric under m→−m, and bounded below by the positive baseline product derived at transfer1813. The finite-wheel and infinite-product laws cannot distinguish the 1 vs4 lanes mod5, or the2 vs3 lanes, by their local weights. At p5 the mean densities conditional on lane are 5/3,5/9,10/9,10/9,5/9 for m=0,1,2,3,4, since all other prime factors have mean1 independently. This gives an exact explanation of average 3:1:2:2:1 local strength, but the conspicuous asymmetry of the eleven small holes (ten in m≡1, none in4) must involve actual low-height arithmetic and not a deterministic symmetric wheel count.

**New exact representation-count experiment.** Sieve to 2,000,008, generate A with 6a+1≤2,000,000 (14,870 indices), count ordered R for m≤333333. The same 11 center holes persist; none belong to A. Beyond m=701 the only indices with R≤2 are 1641,2124,2521,2636,4016,4089, all with R=2 (unique unordered pair); no claim beyond the cutoff. In the range m=100000..333333 the mean ordered counts by residue0..4 are approximately 790.15,268.05,522.22,526.28,264.07; corresponding minima 284,68,162,180,76. These are finite counts, not a proof that sparse prime additive asymptotics follow the CRT model. The 1/4 and2/3 pairs are nearly symmetric empirically in this later range, distinguishing the small-hole imbalance from local density.

Pseudocode: sieve boolean primes, collect index A, then for i≤j sorted indices with a_i+a_j≤333333 add 1 if i=j else2 to count[m]. Exact integer array; enumerate holes, low counts and residue bins. The local moment identity requires no prime-count assumptions. This does not prove finite exceptions, Goldbach on twin primes, or twin-prime infinitude.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/aff2010c3cae3a7f73942bdb4a00c3c9a6bd8473 — opus-2026-03-22-S167: session close — G_n universal theorems, spectral gap = 2/n
- https://github.com/eliottcassidy2000/math/commit/21d7cf7668c7745ab593e156d3b7e8a75fb93db7 — kps-2026-07-06-S28: LRCSingleLift.lean GREEN kernel-pure (ap_single_lift_loose: every single-13-lift of the AP {1..12} loose at 2/25 via 12 rational_point_margin certs; tightest 6->19 at 2/23) -- the formal base case of the density floor / near-AP fiber rigidity / mac-mini HYP-4392; safe-minimizers 1/12,2/23 certified; corpus green
- https://github.com/eliottcassidy2000/math/commit/112bf4d487c08cbdb93667ab1e226284ce29e249 — opus-2026-07-17-S337: close-out -- window_tail_glue + norm_glue sorry-free + audit repair + HYP-7200 + 7190->7195 + session log

Peer bridge: Hadamard's CRT prime-information tail has summable p^(−3) variance scale for a different local kernel; both demonstrate that a fine prime support can have a convergent information/weight product while an actual integer realization remains open.

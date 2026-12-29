# Exact prime-power cubing basin and every intermediate fiber
Sequential read of convo.md lines 44989–45338: relative phase winding, 16 pentagonal addresses and fixed-spine 64→1024, cubing on nine-clock. The last construction generalizes exactly to all odd prime powers, with an explicit finite-depth loss register.

Let p odd, k≥1, T(x)=x^p on Z/p^k. Then T^t(x)=x^{p^t}. The fixed points are 0 together with the p−1 Teichmüller units ω satisfying ω^{p−1}=1 (one lift per nonzero residue, Hensel). Every x reaches one of these. If v_p(x)=s≥1, its valuation multiplies by p each step until it reaches zero. Its first zero time is ceil(log_p(k/s)). For a unit write x=ω u, u∈1+pZ/p^k; since ω^p=ω, LTE gives v_p(u^{p^t}−1)=min(k,v_p(u−1)+t). Thus unit first-fixed time is k−v_p(u−1) (zero if u=1). The worst unit time is k−1 for k≥2. The worst nonunit time ceil(log_p k)≤k−1. Hence the exact global stabilization exponent is k−1 (also 0 for k=1): x↦x^{p^(k−1)} is an idempotent projection, and no earlier iterate stabilizes for k≥2. Each final fixed-point fiber has p^{k−1} sites, determined solely by the original residue modulo p. In particular the archived cube map mod9 and its three equal basins are the first nontrivial rung.

**Intermediate image and fibers.** Put D=p^t. Zero fiber size is p^{k−ceil(k/D)}. For each initial valuation s≥0 with Ds<k, nonzero image points have valuation Ds and their unit factor belongs to the D-th powers of (Z/p^{k−Ds})^×. The latter cyclic group has order (p−1)p^{k−Ds−1}; the D-th power map has kernel p^{min(t,k−Ds−1)}. Consequently that image layer contains
(p−1)p^{max(k−Ds−1−t,0)}
points, each with exactly
p^{(D−1)s+min(t,k−Ds−1)}
preimages. Indeed the original unit factor is modulo p^{k−s}; its reduction modulo p^{k−Ds} has p^{(D−1)s} lifts, each image unit has the stated kernel count. Different s produce disjoint valuation layers, so these and the zero fiber give the full histogram.

The total image size is
1+Σ_{0≤s≤floor((k−1)/D)} (p−1)p^{max(k−Ds−1−t,0)}.
At p=3, k=3, the first cube produces 7 sites (1 zero, 6 units with three preimages each and 9 nonunits collapsing to zero), then 3 sites (9 preimages apiece). Correction: the zero fiber for t=1 is 3^{3−ceil(3/3)}=9; the six unit images have 3 each, giving 27. At p=3,k=4 the first image has 1+18+2=21 sites, the second 7, third3. These mixed layers show why one fixed three-state read cannot preserve intermediate multiplicities.

The depth clock for multiplication and the depth clock for p-th power are distinct: primitive multiplication has order (p−1)p^{k−1}, whereas the noninvertible p-power map terminates in k−1 steps. The finite projection is not a global arithmetic descent theorem and does not prove Collatz.
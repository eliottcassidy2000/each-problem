# Transfer 2542 — two-frequency endpoint covariance with gcd reduction

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50465. The concrete safe/dense bridge permits exact correlation, not only Bonferroni. Let A,B be finite circle interval unions, with endpoints assigned sign +1 to each start, -1 to each end; use any linear disjoint decomposition with endpoints 0,1 if necessary (coincident circular endpoints cancel). Write signs sigma_i,tau_j and endpoints x_i,y_j. For positive u,v let d=gcd(u,v), a=u/d,b=v/d. Then
mu({ux in A, vx in B}) - alpha beta
= (1/(2ab)) sum_{i,j} sigma_i tau_j B2({b*x_i-a*y_j}),
where B2(t)=t²-t+1/6. All coordinates are modulo one.

Proof: gcd reduction follows by Haar invariance x->dx. Integral of f_A(ax)f_B(bx) pairs only Fourier modes k=b*r, l=-a*r. For nonzero k, coefficient fhat_A(k)=sum_i sigma_i exp(-2pi i k x_i)/(2pi i k), similarly B. Their product yields positive 1/(4pi²ab r²) with phases exp(-2pi i r(b*x_i-a*y_j)). The absolutely summable paired series equals B2(frac(t))/(2ab) by the elementary Bernoulli Fourier series (integration by parts twice). Term justification: L² approximation with trigonometric partial sums, then Cauchy-Schwarz or absolute paired convergence. Thus exact formula. Because sums of signs vanish, adding a constant to B2 changes nothing.

With J_A,J_B intervals, the absolute covariance is <= J_A J_B/(4ab): there are 2J_A J_B positive terms and same negative terms, B2 range [-1/12,1/6], so numerator sum magnitude <=2J_A J_B*(1/4). Divide by 2ab. This is a uniform two-clock decorrelation tariff, and exact numerator periodic modulo rational endpoint denominators (a mod denominator B, b mod denominator A). Unlike a one-clock upper bound it decays with product ab when clocks are coprime and both large; common gcd can defeat it. Exact factorization whenever b maps all signed endpoints of A to cancel (e.g. divisible by their common denominator), or a does so for B. In particular any rational endpoint disjoint bank yields a finite exact CRT lookup for all reduced clock ratios. The covariance bound is sharp for a=b=1,A=B=[0,1/2], J_A=J_B=1, where covariance=1/4. No assumption of independence or high-frequency averaging.

Application: take A=safeSet(P), B=GOOD(E) or a specified shifted-sector slack. Then scaled P,E clocks have the above exact rational witness mass. This may certify individual wide families after a native height lift but is not an unrestricted LRC14 solution.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/dab0c67ba2b8a1ef4a191dc138d4182941466cdf — Grid symmetry ties a geometric mark to the actual fiber.
- https://github.com/eliottcassidy2000/math/commit/d3581a0d760bfd51215e9d5afe04a53d823e56ac — Gauss-sign frame describes rather than proves: here the Bernoulli Fourier identity has explicit integer-mode proof.
- https://github.com/eliottcassidy2000/math/commit/0141a568436f3e26a8703be88d9d0d1feac2ee84 — Gap-candidate multiple conditions motivate preserving gcd rather than treating clocks as automatically coprime.
Peer Lagrange's Gumbel window keeps the common marked internal arcs before using independence. The present formula preserves the exact common-frequency resonance rather than discarding it. 

Exact integer replay: 26150 pairs of binary interval banks on Q=2..8 grids with u,v=1..5. Count overlap on the common fine lattice L=Qab by midpoint bits. Verify 12(hit*Q-|A|*|B|ab)=sum sigma_i tau_j(6r²-6rQ+Q²), r=(bi-aj) mod Q. All passed.

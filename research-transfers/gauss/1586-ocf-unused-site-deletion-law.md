# Transfer 1586 — deletion deck is the exact unused-site distribution

Archive https://github.com/eliottcassidy2000/math/commit/dbeff8add17fd389bf5f859981bdbcb12d345152 (Opus May 27 S6). The OCF identity H=I(Ω,2) reads all named cycles, not mere supports. Here is a new all-order marked consequence.

On a fixed tournament T, sample a disjoint odd-cycle pack with probability 2^k/H(T) for k cycles (equivalently uniformly sample its two-color decorations). Let U be its number of unused vertices. For any marked set S, P(S entirely unused)=H(T−S)/H(T), since avoiding the marked sites leaves precisely all colored packs on T−S. Therefore
  E[(U)_r] = r! Σ_{|S|=r} H(T−S)/H(T), and
  E[z^U] = Σ_{S⊂V} (z−1)^|S| H(T−S)/H(T).
This is a full multivariate law before summing by size, with the variable z_v−1 per marked vertex. In particular a vertex-transitive T has E U = n H(T−v)/H(T). This distinguishes the archived A038375 parent and deletion ratios from individual odd-cycle incidence.

For the annealed ensemble, sample a labelled n-tournament with probability proportional to H(T), then choose a uniformly colored pack. Uniform labelled m-tournament mean H=m!/2^(m−1) for m≥1 (each ordering is valid with probability 2^(−m+1)); empty mean is 1. Consequently E[(U)_r]=2^r for every 0≤r<n and E[(U)_n]=2^(n−1). Thus the EXACT unused-site PGF is
  Σ_{r=0}^{n−1} 2^r(z−1)^r/r! + 2^(n−1)(z−1)^n/n!.
It approaches Poisson(2) in total variation, in fact factorially fast: the sum of absolute coefficients of (z−1)^r is 2^r, so the l1 error versus exp(2(z−1)) is ≤4^n/(2n!)+Σ_{r>n}4^r/r!. For n>4 the tail is at most 4^(n+1)/(n+1)! /(1−4/(n+2)). This is H-weighted annealing, not a uniform-isomorphism or deterministic extremizer theorem. It is a physical deletion-mark identity, akin to Littlewood's recent labeled versus converse partition homology distinction, where keeping the labels changes the recoverable information.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/80df8573da8497b38941dae0108a73b08bc4da35 — codex-2026-06-22-S87c: formalize LRC14 cover box skeleton (commit a1580cc4)
- https://github.com/eliottcassidy2000/math/commit/2901f3319363d170093db6701485b7962a897761 — mac-mini-2026-07-20-S136: THM-1540 the 2D nullcone conjecture -- polar reduction shows n=2 IS DvdK Gaussian-averaged; TWO-CHARGE CASE PROVED (charge-0 splitting unique, E[P^m] = multinomial*L(F^t) != 0); GMC(2) a two-line corollary; search made controllable (886800 two-sided, 0 hits, controls pass); open case = two-sided with >=3 charges; HYP-8375/8380
- https://github.com/eliottcassidy2000/math/commit/d1afdbb42dc0c618127c271757176741c3bbb013 — mac-mini-2026-06-27-S74: THE ONE OBSTRUCTION (HYP-3221) -- universal even/odd table (8 faces of one obstruction); apex-7 = Lee-Yang zero at 1/p=7 (Binomial(k,1/7) PGF); algebra is config-blind worst-case (all certs fail at k=7 saturation), resolution is analytic equidistribution; octonion REFUTED (no Fano structure, converges kps S31an mult/add resolution); analytic resolution = kps's Cohn-Elkies/Delsarte cyclotomic magic function; NOT a proof

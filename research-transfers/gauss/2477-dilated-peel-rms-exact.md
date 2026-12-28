# Transfer 2477 — exact square-root scaling via resonant dilation, not generic cancellation

Source https://github.com/eliottcassidy2000/math/commit/4e316fbd768afc8a93c8a72768ad48e449a98ea1 (mac-mini S29 HYP-2852). The proposed RMS square-root cancellation can be understood exactly on a physically constructed family. This distinguishes mean-square behaviour from an assertion of a pointwise generic bound.

Let q≥2, B contain zero and positive integer offsets, F_g(B) the mean of g(N) for the miss count of q sectors. Write A_B for the reference value after adjoining an independent uniform phase, and D_B(f)=f(F_g(B∪{f})−A_B), treating repeated offsets as allowing a duplicate phase instead of removing a runner (the set of occupied sectors is unchanged). By the fixed-mask primitive identity in transfer 2472 https://github.com/eliottcassidy2000/each-problem/commit/d9060c6d8e8ca0c658539c777eab9cb0ae79601b , D_B is periodic in a common endpoint denominator L, e.g. q lcm(B positive). 

For a dilation m and positive integer f, let g0=gcd(m,f). If q divides m/g0, then *exactly* F_g(mB∪{f})=A_B. Indeed substitute t=(x+j)/m, j=0,...,m−1, x∈[0,1). The base phases are fixed at Bx. The moving phase ranges over a rotated uniform grid of size m/g0, each point with multiplicity g0. As q divides the grid size, exactly 1/q of its points fall in every half-open sector (including ties). Thus every miss-count transition has exactly its reference probability. If instead m divides f, scale invariance yields D_(mB)(f)=m D_B(f/m) and A_(mB)=A_B.

In particular for prime q and m=q^k these cases exhaust every f: exact zero unless m|f, exact m-fold correction otherwise. Consequently uniform f modulo mL has second moment
  E[D_(mB)^2] = m E[D_B^2],
and absolute first moment unchanged. The base mask chart repeats m times, so RMS scales as the square root of its cell count, regardless of any stochastic cancellation among different endpoints. Yet the nonzero corrections occupy at most 1/m of residues and on those residues their magnitudes grow linearly in m. This neither proves the general RMS bound nor contradicts it; it shows that the hypothesized square-root law does not by itself imply diffuse fluctuations, and that the rare resonant set has an exact arithmetic description on this family. The same gate works for composite q whenever q|m/gcd(m,f).

The signed finite-difference filter discussion (https://github.com/eliottcassidy2000/math/commit/2ec35994ad69cfe16470f4e2ded4771f0c3d28fe) has a related restriction: a low-dimensional residue observer is exact only on the correct physical tape, not a proof of existence of an infinite integer rail.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/0a7962877a3ceb807b3ea4eff9265fd50f8547c4 — adaptive-q pigeonhole separates arithmetic grids before making a uniform claim
- https://github.com/eliottcassidy2000/math/commit/a3c9c41548ab470a7f5427cdf2202b892f217fc2 — Bernoulli endpoint discrepancy: exact signed endpoint register instead of absolute arc charges
- https://github.com/eliottcassidy2000/math/commit/4bfd298fe37a6b355b576c1d2d61f80153caddce — signed wobble: RMS is not evidence that every individual signed correction is small

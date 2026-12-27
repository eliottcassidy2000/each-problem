# Transfer 2303 — Exact-period relations see the highest p-adic denominator layer

Source https://github.com/eliottcassidy2000/math/commit/2c0803494c57a4a748a3074a35d6d1b6db1f6a33 (S22 uniform Euler-copy capacity versus signed coimage phase). Exact-period copies are uniform under reduction to F_7* individually, but a marked relation between different prime-power denominator levels reads only the highest *effective* level at leading order.

Fix a prime p, positive denominator exponents h_i≥1, integer coefficients c_i, and unit numerators u_i modulo p^{h_i}. Consider the physical congruence Σ c_i u_i/p^{h_i}=0 modulo1. Set H_i=max(h_i−v_p(c_i),0), taking H_i=0 if c_i=0, and H=max H_i. For H≥1 put c_i^*=c_i/p^{v_p(c_i)} on positive effective levels. After multiplying by p^H, the reduction mod p is exactly
[
\sum_{i:H_i=H} c_i^*r_i=0\pmod p,\qquad r_i=u_i\bmod p.
]
There are **exactly** p^{Σ_i(h_i−1)−(H−1)} lifts of every nonzero residue tuple r satisfying this equation. Otherwise none. Proof: choose one variable with H_i=H, and assign arbitrary compatible higher digits to all others. Its coefficient after multiplication is a unit, so there is a unique solution for that variable modulo p^H; the r condition gives its desired nonzero lowest digit. Its unused h_i−H digits have p^{h_i−H} choices. Multiplying yields the claimed constant. If H=0 the relation is vacuous and all tuples lift with product p^{h_i−1}. For denominators with other prime factors, decompose each rational numerator as its CRT primary components (the coordinate u_i absorbs the inverse of the prime-to-p denominator factor); this calculation then tensors over primes.

Thus with all h_i=1 and at least one v_p(c_i)=0 every residue is read, reproducing the archive's F_7 coimage seam. But if h_1=2, h_2=1 and c=(1,1), no unit tuple solves: the top layer contains only one nonzero term. If h=(2,2,1), c=(1,1,1), only r_1+r_2=0 matters and each allowed tuple has p lift pairs, independently of r_3. The low-layer residue cannot distinguish QR/NQR in the leading equation. This is the precise valuation-dependent incidence that Euler-copy weights alone cannot encode. It parallels the recent marked Gamma conductor jet: adjoining a prime layer changes how far down the derivative/residue bank must be read, not the raw count of units. It does not bound the reciprocal hyperplane sums or prove LRC14.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a54735e3d46220a5c419a84c5f2bd4fe6a2b86c5 — opus-2026-07-09-S175: DISCHARGE klein-S203 hlink in Lean (LRCHlinkExtract, sorry-free kernel-pure, 8481 jobs) -- mergeSort argmax (foldl_max_mem + mem_zipWith_sub_tail + exists_gap
- https://github.com/eliottcassidy2000/math/commit/248c8f317dbd7d33885b5afa5e25b2302c54718f — opus-2026-03-16-S90do: perturbation-skip-forbidden triple — zero eigenvector IS the transpose pairing, skip lifts geometric but not algebraic obstructions
- https://github.com/eliottcassidy2000/math/commit/d4e536527791cd523567443a9dc180cf89da16f2 — mac-mini-2026-07-09-S61 cont.: dissociated branch closes via arc-count -- clean exact inequality #arcs/spread<D3(E) (sidesteps partial-sum cancellation); both branches of THM-527-A

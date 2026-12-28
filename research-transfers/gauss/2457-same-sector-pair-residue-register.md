# Transfer 2457 — exact same-sector pair register for empty-bin moment bounds

Source: https://github.com/eliottcassidy2000/math/commit/d598e89243a649d895fc2c1bed51d8b9a6a5ff15 (S32, second-moment empty-sector probe). The sampled true-vs-iid moment comparison was a lead, not a general inequality. A lower-order physical pair register can be evaluated exactly.

Partition the circle into q equal half-open slots, q≥2. For coprime positive a,b define K(a,b)=probability that {at} and {bt} fall into the same slot. Write d=gcd(q,b−a) with gcd(q,0)=q, m=q/d. Let c_n be the centered-at-zero-slot Fourier coefficient of [0,1/q), c_0=1/q. Summing the overlap of the translated slot j for j=0,...,q−1 selects frequencies n with q|(b−a)n. Thus
```
K = 1/q + q Σ_{l≠0} c_(bml) conjugate(c_(aml)).
```
Evaluate as in transfer 2454 with Bernoulli quadratic:
```
K=1/q + q min({a/d},{b/d})(1−max({a/d},{b/d}))/(ab m²).
```
But a≡b mod d, so the two fractions coincide, and gcd(a,d)=1 (d divides b−a, gcd(a,b)=1). Therefore K≥1/q, equality iff d=1. For prime q: if a not congruent to b mod q then K=1/q exactly; otherwise K=q I_0(a,b)>1/q. For unequal integer speeds not coprime, reduce by gcd first, common dilation preserves phase distribution. The inner-slot collision probability is K−I_0; subtracting the anchor slot does not preserve a universal iid lower bound.

For E including anchor 0 and k distinct nonnegative integer speeds, let Z(t)=Σ_j binom(n_j(t),2), where n_j is occupancy of slot j. E[Z] is exactly the sum of K over nonzero pairs plus (k−1)/q for pairs with the anchor. With N empty inner slots we have N=q−k+Σ_j(n_j−1)_+ and Σ_j(n_j−1)_+≥2Z/k. Consequently E N≥max(0,q−k+2E Z/k). This is a rigorous pair-derived lower bound, can be weak at high k; it does not assert the stronger iid first-moment or Paley-Zygmund comparison from the archive.

Exact example q=7,a=1,b=2: K=1/7, I_0=1/14, inner collision=1/14 (<6/49). For a=1,b=8, K=7(1/49+6/(49·8))=1/4. Thus pair mass is sensitive to the residue of a genuine relative speed even when each marginal uniform.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d9ef415cf122c0d7f15f39006b35f83ef0681fac — kind-pasteur-2026-03-23-S20cv: recursive tiling decomposition — apex controls H correction, apex=1 gives EXACT inclusion-exclusion
- https://github.com/eliottcassidy2000/math/commit/8bff16bd0301502e62896bb642cf30043fd9c09c — opus-2026-03-20-S92q: NEWTON'S IDENTITY OVERNIGHT — forbidden 7=p_3 and 21=p_5 of tribonacci, p_5=p_3*p_2=7*3=21 ONLY for k=3, e_3=+1 gives 7=1+3+3 (identi
- https://github.com/eliottcassidy2000/math/commit/174b2890fecddbfb6eec50807c719a789ba13a6f — kind-pasteur-2026-03-23-S20di: SL RESOLUTION — SL_mine=T-2E, SL_opus=(n-2)!+SL_mine/2, (n-2)! counts inner-vertex rearrangement orbits
Peer: the same distinction between total and named overlap appears in the dyadic cycle-overlap first-bit formula; no direct transfer of that tournament parity to this real probability law.

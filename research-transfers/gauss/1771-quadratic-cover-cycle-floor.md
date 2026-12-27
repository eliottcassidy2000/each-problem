# Transfer 1771 — Quadratic certificate size for strict interval-cover cycles

Source: https://github.com/eliottcassidy2000/math/commit/ff503826142133a352a771c2b38cab4593a3254c (S550, THM-392).

A physical lift of the archive's no-backward-wedge idea is the directed overlap graph of the maximal arcs from 1769. For distinct starts, orient i->j iff the clockwise start displacement delta(i,j) lies strictly between 0 and the length of interval i. These arcs are not a tournament. A directed cycle winds at least once since the sum of positive displacements is a positive integer; the arcs along the cycle cover the entire circle, as each next start lies in the preceding arc. Conversely if the open cover is full, successive maximal arcs in cyclic start order give such a cycle. Thus any full strict cover has a cyclic certificate, and no acyclic such graph has a full cover. A one-arc family cannot cover for n>=3. One may equivalently take a shortest directed cycle for a minimum cyclic certificate.

**Quadratic floor.** If the cycle has k arcs, each arc's reduced center a/q has denominator q dividing its speed v, so length <=2/(nq). Distinct maximal arcs have distinct centers. Since the sum of positive step displacements is at least one and each is strictly smaller than its arc length, sum 1/q > n/2. There are precisely phi(q) reduced centers of denominator q on the circle (including phi(1)=1). Hence the strongest bound from these individual center capacities is the smallest k for which the k largest elements of the multiset {1/q repeated phi(q) times} sum to more than n/2. This gives:
[
  {
    "n": 6,
    "k": 8,
    "q": 5,
    "weight": "46/15"
  },
  {
    "n": 8,
    "k": 14,
    "q": 7,
    "weight": "143/35"
  },
  {
    "n": 10,
    "k": 21,
    "q": 8,
    "weight": "1409/280"
  },
  {
    "n": 12,
    "k": 30,
    "q": 10,
    "weight": "253/42"
  },
  {
    "n": 14,
    "k": 41,
    "q": 11,
    "weight": "16267/2310"
  },
  {
    "n": 16,
    "k": 53,
    "q": 13,
    "weight": "80127/10010"
  },
  {
    "n": 18,
    "k": 67,
    "q": 15,
    "weight": "90269/10010"
  },
  {
    "n": 20,
    "k": 83,
    "q": 17,
    "weight": "2559617/255255"
  },
  {
    "n": 50,
    "k": 515,
    "q": 41,
    "weight": "39026913893241/1560257761678"
  },
  {
    "n": 100,
    "k": 2057,
    "q": 82,
    "weight": "22986817155173803631892446386493/459663538191524701128440650590"
  }
]
Thus any strict covering cycle at n=14 requires at least 41 arcs; n=18 requires at least 67. This is a literal physical lower bound, not just a triangle count. At the owner level, each speed contributes at most 2/n total interval length, so more than n/2 distinct speeds must appear. Since at most one selected center is zero and others of speed v number at most v-1, the stronger necessary owner inequality is k_owner - sum_{v != v_zero}1/v > n/2, where v_zero is that selected zero-center owner (if no zero is selected omit no term).

Asymptotic: elementary summation of phi(q)=q sum_{d|q} mu(d)/d gives sum_{q<=Q}phi(q)/q = (6/pi²)Q+O(log Q), sum phi(q)=(3/pi²)Q²+O(Q log Q), by swapping sums and the absolutely convergent series sum mu(d)/d²=6/pi². The threshold denominator is Q=pi² n/12+O(log n), and the arc floor is pi² n²/48+O(n log n). This is a bound, not asserted attained.

**Exact benchmark:** V=[1,n] has maximal arcs centered at every reduced fraction with q<=n, radius 1/(nq). Two distinct centers have separation at least 1/(qr)>=max(1/(nq),1/(nr)), so no containment. Strict overlap requires determinant one and q+r>n, exactly consecutive Farey neighbors of order n (with wrap). To see this, determinant one gives that any fraction between the two has denominator at least q+r, by expressing its numerator/denominator vector as positive integral combination of the two basis vectors; consecutive Farey fractions have determinant one and denominator sum >n by the standard mediant construction starting at order one. Hence the overlap graph of this literal full bank is exactly the cyclic Farey path closed at zero, with every adjacent pair overlapping. Every proper subset misses a point (each arc has its center outside all other arcs, except possible endpoint equality which is still not strict coverage). The smallest full cover therefore has exactly sum_{q<=n}phi(q) arcs, asymptotic 3n²/pi². The lower floor and example have the same quadratic scale.

The original tournament wedge identity detects every directed cycle in a tournament because a triangle is then unavoidable. In this actual sparse overlap graph a strict cover may instead need a cycle of length quadratic in n. It therefore cannot be read from a finite bank of short cycles without additional structural information. The all-order bound comes from totient capacities, not numerical regression. Riemann's sorted difference-energy exclusion (https://github.com/eliottcassidy2000/each-problem/commit/27abc280ae93d5a9586f1ca92c482fae2ae61621) similarly uses capacity majorization rather than a scalar mean.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ac31bacf27b91ad4de4bb0b5e1f6cbf324237f16 — opus-2026-10-13-S25: five manuscripts digest; THM-4627 Chowla for Collatz (Haar lag laws, density-one equal-time coalescence of n and n+h, parity correlations -> 1, log-periodic parity bias of tau found); THM-4628 Kloosterman-forced residue colourings at every fixed prime of Q(zeta55); HYP-9258; LMFDB 910.a4 / 364.a1; sidecar; audited (MISTAKE-597); close-out
- https://github.com/eliottcassidy2000/math/commit/7eb3c5794c782e7b13b8bec460401ed29b8dec5b — kind-pasteur-2026-07-03-S30: consolidate -- HYP-4044 INDEX + session log + memory (far-element peel chain: far_peel_lonely steps 2-4 + goodRegion2_length_pos_of_strict step 1 member form; CoveringFarLonely 22 needs only klein's real->rational bridge + step-5 window)
- https://github.com/eliottcassidy2000/math/commit/3d8d84d95a305cd58755b1d4afd7ccf32c42bffd — kind-pasteur-2026-07-17-S128c49: THM-995 (VII) layered exhaustiveness + (VIII) margin floor (M>=1/7 empirical) + session log
Scope: the benchmark contains n moving speeds, not the n-1 required for LRC. The lower bound allows long cycles in a hypothetical n-1-speed strict cover; it does not exclude them.

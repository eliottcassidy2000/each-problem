# Transfer 1621 — exact spectral peak maximizers and stability for all odd circulants

Archive https://github.com/eliottcassidy2000/math/commit/f988d1bb9ddebad1d704f990060b9df559602df8 (Codex May30 S359). Prove the conjectured maximizer classification of the top character magnitude, including arbitrary odd composite n (not an H-maximality statement).

Put n=2m+1 and choose signs σ_d=±1 for antipodal step pairs ±d, 1≤d≤m. A circulant adjacency matrix has nontrivial character eigenvalue λ_k=−1/2+iΣ_d σ_d sin(2πkd/n), by summing the roots of unity and choosing one representative from each antipodal pair. For a FIXED k, write g=gcd(k,n), q=n/g. The maximal absolute imaginary part over signs equals
  S_k=Σ_d |sin(2πkd/n)| = (g/2)cot(π/(2q)).
Proof: antipodal absolute values agree; the full nonzero residue sum consists of g repetitions modulo q, where absolute sine sum is cot(π/(2q)) by geometric series. For k≠0, the maximum over k is S_*=½cot(π/(2n)), since x cot x is strictly decreasing on (0,π/2), so g>1 strictly loses. For k a unit all sines nonzero; equality in the triangle inequality forces σ_d to equal their signs up to one overall sign. Precisely this is a unit multiple of interval step set {1,...,m}, or its negative (already a unit multiple). Therefore full spectral peak maximizers are EXACTLY the unit orbit, for every odd n≥3. The nontrivial adjacency magnitudes are monotone in this imaginary part; the trivial eigenvalue is excluded.

There is also a quantitative marked stability inequality. At a unit k, choose global sign aligning the imaginary sum positive, and let h be the number of mismatched antipodal signs against this maximizing chamber. Then deficit from S_* is exactly twice sum |sin| over mismatches. The multiset of absolute sines on the antipodal bank is {sin(πj/n):1≤j≤m}, in increasing order, because multiplication by 2k permutes the ± residue pairs. Thus
  S_*−|Im λ_k| ≥ 2 Σ_{j=1}^h sin(πj/n) ≥ 2 h(h+1)/n
using sin x≥2x/π for x∈[0,π/2]. The signed deficit is minimized at each h by the h smallest weights; the aligned-sign assertion uses that choice when its resulting sum is nonnegative. In nonunit k modes the absolute deficit is at least [cot(π/(2n))−g cot(gπ/(2n))]/2. Consequently a board whose peak is sufficiently close to the optimal peak to force a unit maximizer lies at Hamming distance O(sqrt(n·deficit)) from a literal unit interval sign chamber, not just a scalar spectral moment. In the prime case every nonzero frequency is a unit automatically. No claim about IPR or H ranking follows; the explicit Paley19 parent counterexample is a separate calculation.

This is the actual Fejér extremal theorem the archive asked for, not an inference from a numerical roughness curve. It complements the peer's conductor-fiber price: nonunit frequencies have a strict, explicitly priced loss before any CRT gluing.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/76321fbd08f2ae51b9695439c2f60e0c8e72dc57 — boxeph-2026-07-16-S53: close-out -- the refined diagonal-dominance law (sign of the cross is frame-stratified: 39/39 negative off-resonance, 6/6 positive on; dipole/coherence mechanism censused; proof targets named) + OEIS draft + HYP-7110
- https://github.com/eliottcassidy2000/math/commit/4b33d303e5975e669ddb895e7e50c92069aef456 — opus-2026-03-16-S90az: {2,3,7} the forbidden triple — Hurwitz, Mersenne chain, spherical-to-hyperbolic transition
- https://github.com/eliottcassidy2000/math/commit/470875b38f2e062f6637823cde5831ed358dbbd4 — kind-pasteur-2026-03-16-S116j2: how serious is 42 — about a 7

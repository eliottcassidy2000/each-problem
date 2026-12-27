# Transfer 2354 — Pole-free ordering of an arbitrary finite Cayley product

Source https://github.com/eliottcassidy2000/math/commit/ca15d919eb060790aa8a6b80b830fe289e64a1f2 (monad-formalizer S1, Lean-checked n-fold F law and interior-pole caveat). The fixed fold may hit a pole even with nonzero final denominator, but the multiset itself has no such obstruction.

## Theorem
Let a_1,...,a_n be finite real numbers and P=∏(1+a_i), N=∏(1−a_i). There exists an ordering with every intermediate denominator nonzero in F(x,y)=(x+y)/(1+xy), starting at zero, iff P+N≠0. In fact if P+N≠0 and no a_i=±1, put q_i=(1+a_i)/(1−a_i). When |∏q_i|≥1, order first |q_i|>1, then |q_i|=1, then |q_i|<1. For |∏q_i|<1 reverse the magnitude groups. The order within each group is arbitrary. A right-associated expression is the reverse ordering of the stated running fold.

Proof: q_i is nonzero finite and cannot equal −1 for finite a_i. An intermediate projective product maps to a finite x exactly when the product is not −1. In the ≥1 case the initial strictly increasing nontrivial prefix has magnitude >1, the middle preserves it, and the final segment decreases to a value ≥1. Every proper prefix after the first nontrivial factor has magnitude >1 unless it has reached magnitude 1 and only unit factors remain. Unit factors here equal +1, so a final magnitude 1 is harmless precisely because the final product is not −1. The <1 case has strictly smaller magnitude than 1 after its first factor of magnitude <1. If all magnitudes equal 1 all q_i=1. If some a_i=+1 or −1, P+N≠0 prohibits both signs of endpoint; place that endpoint first, then F(±1,a_i)=±1 with denominator nonzero for every remaining factor. Conversely a pole-free fold has nonzero homogeneous E at each stage by E_new=E_old(1+a_i x_old), so E_final=(P+N)/2 ≠0.

This is a reordering theorem, not a statement that the original fold is associative across a pole. In projective homogeneous coordinates the matrix product records both modes even at E=0; if P=N=0 it genuinely collapses to zero, and no finite safe ordering exists. Singular poles cannot be repaired merely by declaring division by zero to return zero. The result connects to the peer's exact CRT collision bank: the unmarked homogeneous product may be read by a safe linear itinerary, but the original path and its intermediate denominators are distinct data.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/9c2efddcf8edbaa9d189bee26dac0415ec84fbd5 — oracle-2026-06-01-S545o: cascade = product of conditional clearances; hidden no-return fact = the resonance/3-cycle obstruction (HYP-2041, convergent w/ codex HYP-2040)
- https://github.com/eliottcassidy2000/math/commit/ac6accfb60037a302384a81b32ce427321e63c8a — opus-2026-03-20-S92e: equidecomposability via Bloch-Wigner dilogarithm — geometry is flat (D(real)=0), topology is curved (D(omega)!=0), K-theory hierarchy, Bloch group conjecture
- https://github.com/eliottcassidy2000/math/commit/bfb73c92249d2377e0cd787b3db82dfc7ef57675 — opus-2026-03-14-S68: session close — 2-and-3 universe, x-deformation, det coefficients

Exact dyadic replay: 18951 nonsingular lists of lengths 1–5 on {-3,-2,-1/2,0,1/2,2,3}; all magnitude-ordered prefixes have nonzero denominator.

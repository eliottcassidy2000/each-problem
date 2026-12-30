# Order-spaced inverse words sharpen uniform excess tails

Extends [uniform constant prefactor](https://github.com/eliottcassidy2000/each-problem/commit/284dc38ab5cf3007f353a538296fcf6df27247b6) and [large-order near-unit bound](https://github.com/eliottcassidy2000/each-problem/commit/9182195bc989007f20390a1e7f742ffd0ab8686b); peer [sublevel exponent](https://github.com/eliottcassidy2000/each-problem/commit/1dce9118fcadb62946f0f4df8adf8e5130a43e2f). Exact positive and negative signed odd-multiplier terminal law; not deterministic convergence.

Let B_j(r,y) count r inverse words ending at the prescribed terminal residue y with total halving exponent r+j. The normalized terminal mass at excess j is 2^-j B_j. For all odd p≥3 and either sign, uniformly in r,y,
  ∑_{j≥J} 2^-j B_j(r,y) = O(2^(-4J/25)).
This improves the prior uniform tail exponent ln(3/2)/5 and (41/200)ln(3/2) to (4/25)ln2.

Proof. Fixed-cost inverse words have distinct odd integer endpoints: the deterministic forward map recovers their word. The existing endpoint-window bound gives B_e≤2^e (including e=0). Put h=floor(11j/40), L=floor(4j/25). For r>h, divide words according to excess e spent in the first r-h inverse steps. If e≥L, the normalized endpoint correction window shrinks by at most (2/p)^h+2^-L. Indeed the contribution from indices i≤r-h is geometrically attenuated by (2/p)^h and from i>r-h the cumulative excess is at least L. The full correction before normalization is bounded by 2^j/(p-2), and the odd spacing yields high-group mass O((2/3)^h+2^-L+2^-j).

For low e<L, use the *order-spaced* suffix count. At each inverse state the allowable positive halving exponents K have only one residue mod d=ord_p(2) (or none), even for composite odd p. In particular d≥2. Write K=K_min+d m with m≥0; the current state and m determine K and the next state. A suffix with total excess j-e therefore has sum of m's at most floor((j-e)/d). For 0<z<1 its number is at most z^(-(j-e)/2)(1-z)^(-h), since d≥2. Thus with z=3/5 the normalized low mass is
 ≤2^-j (1-z)^(-h) z^(-j/2) Σ_{e<L}(2√z)^e
 ≤C [2^-1 (1-z)^(-11/40) z^(-1/2) (2√z)^(4/25)]^j.
For r≤h use the same suffix estimate on the whole word (no prefix), which is no larger up to a fixed constant. Finite j with h or L zero are absorbed in C.

The exponential rate in this last line is strictly better than 2^(-4/25), and the (2/3)^h rate is also strictly better. Exactly, after taking positive integer powers the respective checks are 2^191 3^84>5^139 and 3^55>2^87. The 2^-L term attains the stated upper envelope, and summing the geometric series over j≥J proves the theorem. The suffix overcount is only an upper bound on choices, not a claim of independent inverse admissibility.

## Multifractal consequence at p=3

Write α=log_3 2, μ(B_r(y))=2^-r Σ_j2^-j B_j(r,y). If a cylinder has mass ≥3^(-(α+δ)r), the tail estimate forces some word with excess J≤(δ ln3/γ+o(1))r, γ=(4/25)ln2. Counting weak compositions of excess up to this threshold and covering by cylinders gives
  dim_H{lower local dimension ≤α+δ} ≤ min(1,g(δ ln3/γ)/ln3),
g(t)=(1+t)ln(1+t)-t ln t.
This improves the leading upper coefficient in the known δlog(1/δ) onset. The binary 1,2 injection gives the lower entropy coefficient 1/ln2, while our upper leading coefficient is 1/γ =25/(4 ln2). No equality of level spectra or Collatz descent is asserted. The same upper bound applies to the upper-local-dimension sublevel as it is a subset. The central improvement is retaining the allowed valuation progression in the suffix instead of treating every positive exponent as available.

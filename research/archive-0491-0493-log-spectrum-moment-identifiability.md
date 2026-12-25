# Transfer 491–493: what finite logarithmic spectral moments identify

In [491](https://github.com/eliottcassidy2000/math/commit/04cd2156fc6d9748e69c529966b1e53471b13d35) prime labels are assigned logarithmic frequencies. We transfer the mathematical observer only: no media reproduction, no zeta-zero assertion. [492](https://github.com/eliottcassidy2000/math/commit/303f338609508d21c1f0327eb1c15b394a124306) is session-state metadata with no theorem to transfer. [493](https://github.com/eliottcassidy2000/math/commit/0f222233f7587b95373fcdb9ee94c14a356c1104) compares temporal and logarithmic spectral features; no underlying recording is required or retrieved for this audit. The exact arithmetic guardrail is that 7/3 has log pitch interval 1200 log2(7/3) cents, and ~267 cents is the octave-reduced 7/6 value, not an absolute frequency or a duration. A finite chosen prime bank, irrespective of its weighting, is not the zeta explicit formula.

## Exact moment inversion

Let d_1,...,d_m be any multiplicatively independent positive integers and let z_i be complex weights. Write
    D(t)=sum_i z_i exp(it log d_i),    w_i=|z_i|².
For integer k>=0, let m_k be the limit of the [0,T] average of |D|^{2k}. Expanding both power factors, any surviving term must have equal products of d_i on its two sides, hence equal multiplicity vectors. Therefore
    m_k/(k!)² = [x^k] product_i B(w_i x),    B(x)=sum_(j>=0) x^j/(j!)².
The statement is literal for every fixed finite bank. If d_i<=P, distinct products of k factors are distinct positive integers at most P^k, so the absolute log-ratio is at least P^(-k). The finite-time discrepancy from the limit is at most (2P^k/T)(sum_i |z_i|)^{2k}, using geometric integration term by term.

Let G=xB'/B. The differential identity xB''+B'=B gives G'=1−G²/x. Hence g_1=1 and
    g_n=−(1/n) sum_(a+b=n, a,b>=1) g_a g_b.
Induction shows sign(g_n)=(-1)^{n-1}, so none vanish. For P(x)=product_i B(w_i x), the kth coefficient of xP'/P is g_k sum_i w_i^k. Given m, the first m moments thus recover the first m power sums and then the entire multiset of squared amplitudes by Newton's identities. If the weighting is known to be the injective rule w_i=1/d_i, this recovers the labels from the weighting, not from the log phases. Without that calibration, all the moments are unchanged by arbitrary multiplicatively independent replacement bases or phase shifts of z_i. In particular labels 2,3 can be replaced by 4,9 with fixed amplitudes. That equality holds at all orders, though the spectra are different.

Replay: polynomial products and formal logarithmic derivatives modulo 1009, all degrees 1–9, for 75 weight sets of lengths 1–6 (entry (3+17i+11j²+ij) mod129 for zero-based i,j). All 675 comparisons with the power-sum factorization agree. The sign proof supplies invertibility over Q, independently of the finite replay.

## Analogues

* The archived logarithmic prime register [491] motivates keeping actual labels rather than treating all frequency statistics as equivalent.
* The octave reduction in [493] is a quotient with an integer lift; treating an octave-reduced scalar as a literal duration loses both the lift and the units.
* The [two-term Ostrowski ladder](https://github.com/eliottcassidy2000/math/commit/2c6481bfaf98d9e65b29c193fcf1aac320d9ec97) distinguishes a rational geometric gap read from the label structure that realizes it.
* The [peer's vertex-refresh overlap identity](https://github.com/eliottcassidy2000/each-problem/commit/0ae300adf57cbc6e64661ecee04bba63934ac7a5) gives a concrete parallel: its conditional chi-square depends only on overlap and forgets the founder, although a named structural event can still distinguish founders. In the logarithmic bank the scalar moments are likewise exact and still lose the underlying bases unless an external amplitude calibration is supplied.

Next manifest entry: 494.

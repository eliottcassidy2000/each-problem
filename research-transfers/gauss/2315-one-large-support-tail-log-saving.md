# Transfer 2315 — One-large support-six reciprocal tail loses an entire logarithm

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54356 (HYP-2614/2616). The largest-offset row with core coefficients at most B and a stranger M has a structural absolute-tail bound after splitting the stranger's physical Fourier coordinate. This is stronger than using the global lattice density or merely max-norm threshold.

Let s≥3, positive c_1,...,c_{s−1}≤B, M≥(s−1)B, and consider
[
T=\sum_{\substack{\sum c_i n_i+M r=0\\r,n_i\ne0}}\frac{1}{|r n_1...n_{s−1}|}.
]
For each fixed r, some core frequency has |n_i|≥M|r|/((s−1)B)=K_r. Look at shells K_r2^j≤max |n_i|<2K_r2^j. Choose a maximal i in at most s−1 ways, solve n_i uniquely from the other variables, and bound its reciprocal by (2^j K_r)^-1. Sum the remaining s−2 core harmonic coordinates over |n_l|<2^{j+1}K_r. Therefore
[
T≤\sum_{r\ne0}\frac{s-1}{|r|}\sum_{j≥0}\frac{(2H_{\lfloor2^{j+1}K_r\rfloor})^{s-2}}{2^j K_r}
=O_s\left(\frac{B}{M}(1+\log(M/B))^{s-2}\right).
]
The last equality follows by K_r∝|r|M/B and summability of Σ r^-2 (1+log r)^{s−2} and Σ 2^-j(1+j)^{s−2}. The explicit double sum gives an evaluable rigorous bound via elementary logarithmic and integral tails. For support-six the exponent is 4 rather than the general anchored max-norm estimate's exponent 5. Multiplying by sup_r |C_d(r)| bounds the actual signed sum in magnitude, with no assumed coordinate-marginal cancellation. One may also use distinct constants by residue since the physical r is retained. The same proof works with total core sum C replacing (s−1)B, often improving the threshold.

Separately, the height-one wall is always finite for any fixed bounded core: any relation supported on M and five other coordinates with coefficients ±1 requires M≤sum of the five largest core offsets. More generally a height-H wall requires that upper sum times H. This exactly explains why the physical one-large ledger can be finitized, while multi-large comparable offsets can have small relations at arbitrarily high spread. Transfer 2305's cotangent pair-line formula is the complementary multi-large method; no assertion that the absolute one-large bound closes all remaining cap inequalities.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/113a48c28c44b8ed9b8d5490f80ab5c83cbf33fd — klein-2026-07-18-S324: close-out — coherence is not tightness; danger-variance passes AP-vs-random but fails as a detector; pairwise class ruled out; corroborates THM-1026
- https://github.com/eliottcassidy2000/math/commit/d8cd4603551d90855faef5b790e90e0dea35f180 — opus-2026-07-15-S315: close-out -- HYP-6925 outcome (THM-864 + sweeps + Farey-14 law) + results INDEX + session log + collision note
- https://github.com/eliottcassidy2000/math/commit/e1f49b5f1f2b9aebe289337559c6cd75c43bf3f1 — codex-2026-06-21-S71: checkpoint session metadata before miss-zeta word compatibility

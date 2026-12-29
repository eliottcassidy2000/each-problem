# Fixed packing grammar: a quantitative nearest-alias cumulant bound

This is a bounded-grammar consequence of the exact periodic alias formula in [forward cumulant aliases](https://github.com/eliottcassidy2000/each-problem/commit/685eb03561d38ec0781a7a64e9bd8acb73318f09) and the [finite jet](https://github.com/eliottcassidy2000/each-problem/commit/f8f76ca4b692200baf53b5ef20098b6178de55c2).

Write A(z)=Σ_(h=0)^H a_h z^h, a₀=1, for packing support truncated at a fixed H (or an actual model with no nonzero higher packing indices). Let n≥2H+1, a_h=P_h/(n)_(2h), nonnegative. For cycle-length multiplicities m_j (length 2j+1), with Σ j m_j=h and q=Σm_j, the packing contribution is at most 2^q (n)_(2h+q)/∏[(2j+1)^m_j m_j!]. The cycle count bound counts every ordered disjoint cycle bank, ignoring orientation constraints. Dividing by (n)_(2h) gives at most n^q≤n^h times the remaining weight. Hence
a_h ≤ n^h C_h, C_h=[z^h]exp(Σ_(j≥1)2 z^j/(2j+1)).
This majorant is valid for the full physical grammar too; keeping H fixed is the condition used in the alias estimate below.

Set r=1/(2√n). On |t|≤r, Σ_(h≥1) a_h |t|^(2h)≤exp(2/9)−1<1/4, using 2Σ_j(1/4)^j/(2j+1)≤2/9. Thus |A(t²)|>3/4 throughout this disk.

For the nonprincipal alias tail beginning at integer J≥1 let
E_≥J(t)=Σ_(|j|≥J) Σ_(h=0)^H a_h t^(n+1)/(t+2πij)^(n+1−2h).
All exponents p=n+1−2h≥2. For |t|≤r and |j|≥J, |t+2πij|≥(|j|/J)(2πJ−r). Summing the decreasing powers gives Σ_(j≥J)(J/j)^p≤1+J/(p−1)≤1+J. Therefore
||E_≥J||_r ≤ 2(1+J)(r/(2πJ−r))^(n+1) Σ_h a_h (2πJ−r)^(2h).
For J=1,2 fixed this is O_H(n^H (r/(2πJ−r))^(n+1)). It is an absolute bound; cancellation of the nearest pair need not yield a relative approximation.

For sufficiently large n (depending only on H), the alias tails are <1/4 on the disk, so both A+E_≥1 and A+E_≥1−E_≥2 (principal plus j=±1) are nonvanishing, with a coherent analytic logarithm normalized at zero. The difference of exact log M and the principal log, or of exact log and the nearest-pair log, is bounded on the disk by a constant times the corresponding E_≥J norm (J=1 or2), by integrating the logarithmic derivative on the segment between the two nonvanishing values. The common (n+1)log U cancels.

Cauchy's coefficient formula now gives, at **every** cumulant order d≥1,
|δκ_d|/(d! n^(d/2)) ≤ C_H 2^d n^H (r/(2πJ−r))^(n+1),
with J=1 for omitting all aliases and J=2 for omitting all but the nearest nonzero pair. The constant can be chosen independent of n and d for n sufficiently large depending on H. In particular the normalized coefficients are superexponentially close for d=O(n); the second tail envelope is smaller than the first by an exponential factor in n. If the grammar is merely a truncation of a larger physical packing polynomial, this is a bound for that truncated analytic expression, not an estimate of the omitted packing indices. If H grows with n, the fixed-H polynomial factor and small-tail conclusion must be re-established; no unrestricted high-degree Hamilton remainder follows.

Independently reviewed. This exposes the actual extra zero-free condition rather than applying a cumulant bound directly to the MGF. Cross-lenses: [chain resolvents](https://github.com/eliottcassidy2000/each-problem/commit/9be9b17fa865617bc1f86acd1b45a87f7dd0eee8) resum fixed defects, [linear-degree error control](https://github.com/eliottcassidy2000/each-problem/commit/d774485499f29cda007166bdd08159c74b0cfb0a) distinguishes a controlled coefficient region, and [named simple-cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) separates true packings from repeated-walk correction. This is a fixed grammar alias estimate, not a claimed solution of Chan–Pak.

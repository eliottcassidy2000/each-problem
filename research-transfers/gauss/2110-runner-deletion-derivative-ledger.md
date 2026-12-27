# Transfer 2110 — Exact deletion-derivative algebra for runner coverage

Source: https://github.com/eliottcassidy2000/math/commit/fd9c87ff40e9670e159a3d22c1835e7cbb3ffb6f (S661 wild strategy atlas). The archived no-leak target calls for owner/deletion derivatives rather than just the scalar max. This note gives a complete finite continuous-time derivative ledger for a fixed speed set, with rational lower fences. It does not force the AP/Vstar alternatives or solve LRC.

Let V=(v_1,...,v_n) have positive integer speeds, δ=1/m with m>=3, and B_i={t mod1:||v_i t||<δ}. At time t, the actual bad-mask J(t)={i:t in B_i}. Let p_J be its measure on the unit circle. For a named deletion set D, let μ_D be the safe-time measure of all surviving speeds at threshold δ (endpoints immaterial). Then
μ_D=Σ_{J subset D} p_J;     p_J=Σ_{D subset J}(−1)^{|J|−|D|}μ_D.
This is literal Möbius inversion: a time becomes safe after deleting D precisely if every one of its failing rows belongs to D. Consequently the complete deletion bank recovers the entire joint owner histogram, not merely the total count moments. The subbank of deletions through rank r recovers exactly all p_J with |J|<=r. In particular μ_{\{i\}}−μ_empty=p_{\{i\}}, the unique witness-owner measure.

The unordered r-deletion sum is
Σ_{|D|=r} μ_D = Σ_{j=0}^r binom(n−j,r−j) P_j, P_j=Σ_{|J|=j}p_J.
It is triangular with diagonal1 and recovers the ordinary failure-count histogram from all deletion orders; but it does not identify individual masks. This is the exact aggregate/named difference underlying the moment LP.

## Quantitative finite fence
With W=max v_i, every nonzero p_J is at least 1/(m W²). Indeed the endpoints of all bad intervals are 0,1 or rationals (mk±1)/(m v_i). Two distinct such endpoints differ by at least 1/(m v_i v_j)≥1/(m W²) (the same applies to 0,1 by representing them with denominator m v_i). In each open interval between consecutive distinct endpoints the entire bad-mask is constant. A positive-measure mask contains at least one such cell, proving the bound. Equality cases of distance δ are isolated since positive-speed distance functions are piecewise linear with nonzero slopes away from turning points. Thus μ_D>0 iff there is a time at which every surviving speed is strictly above δ (with the vacuous all-deleted case included). The minimum number of deletions needed for such strictness is exactly min{|J|:p_J>0}. Its every optimal deletion mask is one of the actual minimal-size atoms. This is also an exact algorithm: sweep the rational endpoints, maintaining the named mask, register lengths by mask and read the Möbius derivatives. No grid-only replacement or approximate phase rounding is needed.

The denominator bound is deliberately local to the fixed physical speeds; it yields no height-uniform positive margin as W grows. It can certify positive derivative mass at a given carry lift but cannot infer it solely from residues of the lift.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/e2a36dfe224ef09857bb5b80262c700b6470bd7f — kind-pasteur-2026-07-18-S128c71: THM-1143 sparse-gap refuted, four-comb target reduced to three-tooth spacing in one gap + HYP-7565 + session log
- https://github.com/eliottcassidy2000/math/commit/497fad88b999d9e491d91cb1c1ec4a9e8d5d838f — kind-pasteur-2026-03-21-S18m: Seventeen Vitali Atoms — complete web of impossibility-from-choice
- https://github.com/eliottcassidy2000/math/commit/6f07ced26b535b89bf84ad7061e5125b256e4fb7 — opus-2026-03-16-S90eh: 2^10=10^3+24=10^3+4!, helical twist=Bott*structure=8*3, three axes binary/decimal/factorial, log2(10) never closes
Four-comb spacing, Vitali choice atoms, and the binary/decimal/factorial twist separate local certificates from aggregate arithmetic. Riemann's foreign pair-sum rescue examples show why a single clock can miss the winning cell; this swept derivative ledger keeps the exact continuous cells and their named owners, including foreign denominators.

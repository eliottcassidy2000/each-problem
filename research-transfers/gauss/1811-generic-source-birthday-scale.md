# Transfer 1811 — a source-menu point count and the distinct-axis birthday transition
Source: https://github.com/eliottcassidy2000/math/commit/a565e647904d958b53b36d3dd969a4337f8f9abb (Oracle S512). The earlier box experiment does not by itself prove LRC at any unrestricted order. The geometric source menu is distinct from its sampling mass.

Fix n≥4, r=n−1, even modulus Q=2h, integer a=floor(Q/n)+1. Strict safe residues are a,...,2h−a. A generic configuration has distinct antipodal axes j=0,...,h−1. Assume 2a≤h+1 (otherwise the ordinary interval count can be used separately). Each axis has lower-sheet site j and upper-sheet site j+h. The initial a axes admit only upper, the final a−1 axes admit only lower, and middle h−2a+1 axes admit either. Thus the number of unordered generic source placements of r indistinguishable runners is exactly
```
[x^r](1+x)^(2a−1)(1+2x)^(h−2a+1).
```
Labeled count multiplies by r!. For a PARTICULAR bit word w of r sheet choices in increasing axis rank, let P(w) count leading ones and S(w) trailing zeros. Its placement count is
```
sum_{0≤l≤P,0≤u≤S,l+u≤r}
binom(a,l) binom(h−2a+1,r−l−u) binom(a−1,u).
```
Proof: the chosen initial axes must use a prefix of upper sites, final axes a suffix of lower sites; the middle axes read the remaining word with no further restriction. These are independent binomial choices. Recover the physical tournament class of each word by the half-turn rule, retaining distinct words separately before any isomorphism aggregation. No division by uniform orbit size is justified for these source placements.

**Birthday-scale theorem.** With n→∞ and Q/n²→c∈(0,∞) through even Q, the probability for r independent uniform residues in Z/Q to form a strictly safe source AND have distinct antipodal axes tends to exp(−2−1/c). Without the generic constraint the probability tends to exp(−2). If Q=O(n), the generic constrained probability is exponentially small (or zero), although by transfer1810 a small deterministic grid can still realize every generic target. At Q≫n² the additional collision cost disappears.

Proof: selecting independent residues is selecting uniform independent axes and fair sheet bits. Probability all r axes distinct is (h)_r/h^r; logarithm tends to −1/c by expanding log(1−j/h) with r³/h²→0. Conditional on distinct axes, the number K of chosen one-sided axes is hypergeometric with population h, B=2a−1, sample r. Its fixed factorial moments (r)_k(B)_k/(h)_k→4^k, since B/h~4/n, and hence K converges to Poisson(4) (factorial moments or finite probability generating expansion, dominated since rB/(h−r) bounded). All selected bits safe with conditional probability 2^(−K); expectation→exp(4(1/2−1))=exp(−2). For Q≫n² identical argument gives no collision loss. For h=O(n), collision probability ≤exp(−r(r−1)/(2h)) when h≥r and zero otherwise. Unconstrained probability is ((2h−2a+1)/(2h))^r→exp(−2) in the quadratic regime. This is a residue ensemble, not an assertion about one physical time trajectory.

Exact replay: n=4..7, h=n−1..11 with 2a≤h+1; recursively enumerate all distinct ordered axis picks and allowed sheets, compare each word with formula. 776 word cards, 10255 placements, exact. Source existence across arbitrary speed sets does not imply any guarantee on their clock coverage frequency.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2068dcad9dba755ded2c376705971f843aeb5c81 — opus-2026-07-20-S434: THM-1820 -- max intransitivity = Schur-convexity (regular tournament, c_3=C(n,3)-sum C(s_i,2)), NOT covariant vanishing; separates 3-cycle-max from H-max (opposite strata: harmonic/apolar vs concentrated-spectrum); corrects THM-1810 Q1 + HYP-8600
- https://github.com/eliottcassidy2000/math/commit/8f7b15fc25946eaac4763aa097eebd0940be0ee9 — klein-2026-07-01-S90: HYP-3847 (LOCAL DEVIATION LEMMA proved: spectral gap + modulated Fejer => int|C-A|K >= sin(2pi r)/pi at every center; windowed uncovered floor; delta*|I| dichotomy SHARP -- consecutive cluster violates the gap floor = renormalization fixed point; hpartA danger case partitioned) + HYP-3848 (triple overlap clean branch = 2r/v_max, origin nest, d=3 of THM-594(B); Bernoulli-program handoff) + HYP-3849 ceded to mac-mini 3853 (fair-share sliver kept: 7 vs 22 primes, the even prime as resource). script + reflection
- https://github.com/eliottcassidy2000/math/commit/06c3b6a5ab76114021cc6949c859e2867dba9fa7 — klein-2026-07-13-S276: van der Corput O(k) bound CONFIRMED — Error·w ≤ 0.61·R(E',w) ≤ 0.61(k−1), Σe'-independent (resonance sum caps each offset at O(1) via Denjoy-Koksma + coupling); closes k=8 tail (peel w=d, Error≤3.66/d, box→d≤38); HYP-6350

Peer bridge: Hadamard's finite CRT information tariff separates a sampler's frequency from exact reconstruction. Here deterministic small-grid reachability and generic uniform occupancy occur on different scales.

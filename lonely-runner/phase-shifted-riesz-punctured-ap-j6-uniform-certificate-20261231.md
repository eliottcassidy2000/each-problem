# S4 transfer: a uniform finite-depth phase-shifted Riesz certificate on the j=6 punctured-AP family

Source: [June 15 S4](https://github.com/eliottcassidy2000/math/commit/5644bb8ff9b35b17040eb960ad512972018a4d33), [THM-515](https://github.com/eliottcassidy2000/math/blob/5644bb8ff9b35b17040eb960ad512972018a4d33/01-canon/theorems/THM-515-lrc-singular-series-is-the-lonely-measure-theta-form.md), HYP-2540/OPEN-Q-104. The source had a hand-built signed product reaching only 1.41 in its proposed ∫M R<1 certificate. We give a uniform bound for its named family A∪{14m}, A={1,2,...,13} minus {6}, m≥1. This is an explicit phase-shifted product certificate, not proof that this family contains every extremizer or a general proof of LRC(14).

Write D_v(t)=1[||vt||≤1/14], M=sum D_v. For any nonnegative probability density R, ∫M R<1 implies positive measure of {M=0}. More precisely L≥(1−∫M R)/||R||∞ since R integrates to one and M≥1 off the lonely set.

## 1. A physical interval and a positive dyadic product

The exact safe set of A on the unit circle is the union of four open intervals with endpoints
```
(29/182,9/56), (29/168,27/154),
(127/154,139/168), (47/56,153/182).
```
This follows by collecting (14k±1)/(14v) for v∈A, reducing modulo one, sorting and testing a midpoint between consecutive cuts. Endpoints are irrelevant to measure. The second interval has width 5/1848 and halfwidth δ=5/3696. Choose its midpoint t₀.

For Q=2^d define the centered Fejér density
```
F_Q(t−t₀) = |Σ_{j=0}^{Q−1} e(j(t−t₀))|²/Q
          = Π_{j=0}^{d−1}(1+cos(2π 2^j(t−t₀))).
```
The identity follows by writing the geometric sum as a product through binary digits. Frequencies 1,2,...,2^(d−1) are dissociated (no nontrivial zero relation with coefficients in {-1,0,1}), though signed expansions can alias; the exact product formula avoids the latter issue. Integral1, peak Q, Fourier support |k|<Q. This uses phase-shifted real cosines, not only the real-sign unshifted subclass.

The tail follows directly from sin²(πQx)≤1:
```
∫_{||x||≥δ}F_Q(x) dx ≤ 2 cot(πδ)/(πQ) < 2/(9Qδ)
```
using cot y<1/y and π²>9.

## 2. All large outsiders with a fixed thirteen-factor budget

Take Q=4096=2^12. For any integer b≥Q (not just 14m) set
```
R_b(t)=F_Q(t−t₀)(1−cos(2π b t)).
```
Integral exactly 1 since b>Q−1, and the new frequency b exceeds the sum Q−1 of the previous dyadic frequencies, so the bank remains dissociated. Peak≤2Q. The twelve base runners are all safe inside the interval; hence using 1−cos≤2,
```
∫ M_A R_b ≤ 2·12 ∫_{||t−t₀||≥δ}F_Q(t−t₀)
           < 48/(9Qδ) = 77/80 = .9625.
```
The outsider term is EXACT, not an independence approximation. D_b(t)(1−cos 2πbt) is 1/b-periodic; when integrated against F_Q only the zero Fourier mode survives because the latter has support |k|<b. Therefore
```
∫ D_b R_b = ∫_{−1/14}^{1/14}(1−cos 2πx)dx
           = 1/7−sin(π/7)/π
           ≤ π²/(6·7³) < 10/2058 < .00486.
```
Thus uniformly ∫M R_b<.968, with exactly 13 phase-shifted factors and lonely measure L≥.032/8192 > .0000039. This is a rigorous positive-density certificate independent of the arbitrarily large outsider's height. It does not require a small-frequency absolute lattice sum.

## 3. Short outsiders and the uniform fifteen-factor theorem

For 14≤b<4096, b divisible by14, intersect each of the four base safe intervals with the periodic safe cells
```
((14j+1)/(14b), (14j+13)/(14b)), j integer.
```
It suffices to consider j from floor(b left) through floor(b right) in each base interval. Literal rational comparison (positive overlaps only) on the 292 b values, 6,053 candidate intersections, gives min over b of its largest safe gap as 3/14308, attained only at b=4088; one maximizing intersection there is (9129/57232,9141/57232). There are no zero gaps. All these comparisons involve small integer cross products.

For each short outsider choose the midpoint of its largest safe gap and Q'=32768=2^15. With δ'=3/28616 a uniform lower bound on the halfwidth, the same tail argument now for all 13 runners gives
```
∫ M F_Q' < 26/(9Q'δ') < .841.
```
This supplies a phase-shifted product with 15 factors for each short outsider, peak Q'; the lonely interval itself already has measure≥3/14308.

**Consequences:** every member of the named j=6 family has a rigorous product certificate with at most 15 factors and uniform positive lonely measure >.0000039. The high-outside construction uses only one additional cosine factor, a literal 1/b-periodic factor, not a relation-density heuristic. The worst finite gap above is merely the minimum *largest single component* on this bounded bank, not the minimum total lonely measure of the family.

General transfer: for any fixed finite core A having a safe interval of halfwidth δ>0 at threshold α<1/2, and one outsider b>Q−1, the same construction gives ∫M R≤4|A|cot(πδ)/(πQ)+2α−sin(2πα)/π. Since 2α−sin(2πα)/π<1, choosing sufficiently large dyadic Q makes this a uniform certificate for all such outsiders. The explicit factor count is logarithmic in 1/δ. This is a concrete structural upgrade to the earlier Riesz-product program, while leaving the unrestricted quantitative isolation of all hard cores open. The argument uses phase shifts, not a uniform unshifted-real-sign optimization.

Independent verification reviewed the Fejér identity, tail and outsider separation, and the finite interval arithmetic. No global LRC claim.

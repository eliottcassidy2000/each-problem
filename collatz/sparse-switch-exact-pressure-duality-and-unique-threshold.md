# Exact switch-budget pressure duality for signed accelerated Collatz endpoint images

**Theorem (sequential endpoint density, not integer convergence).** For signed accelerated odd-unit Collatz U_s(x)=(3x+s)/2^v2(3x+s), s=±1, count distinct endpoints of r steps from positive odd 3-unit x≤X, allowing ≤floor(α(r−1)) changes of sign. Write D_r(α) for the limiting count/X as X→∞ at fixed r. Then for every 0<α≤1 the limit
```
f(α)=lim_(r→∞) log D_r(α)/r
```
exists, is finite, concave, nondecreasing, continuous on (0,1], and has one and only one zero α*. In the interior there is an exact variational formula
```
f(α)=inf_(θ≥0) [P(θ)+θα],
α*=sup_(θ>0) −P(θ)/θ.
```
Here P is the canonical *max-over-histories* pressure defined below, not a sum over all inverse words. In particular there really is a single compression/expansion transition for this entire signed physical image model. The existing Euler entropy upper bound and [14-step selected policy](https://github.com/eliottcassidy2000/each-problem/commit/9a72c7db0f142f44f5873e2b68621c7d7f7b1a8d) imply .00977<α*<.0465. No analogous result for every positive integer orbit follows.

## 1. Named endpoint cylinders

Use the exact inverse-minimum formula in [mixed-sign physical image pressure](https://github.com/eliottcassidy2000/each-problem/commit/0a6fb66b748c86419200d76f9b5e42312c706ed8). Normalize the final unit residue to y≡1 mod3 by reflection (the other shore has identical density, because reflection changes every sign and preserves exponents and switch count). For a target residue y mod 3^(r+1), a legal inverse r-word has exponents k_i≥1, total K, signs ±, and F switches between successive signs (no dummy switch). Every intermediate integer is a 3-unit; the inverse steps are x=(2^k y−s)/3. The least K maximizes the physical endpoint cutoff. The affine intercept is uniformly bounded at fixed r: after dividing by 2^K the forward affine constant has absolute value ≤(3^r−1)/2. Thus all inverse histories of a given total exponent give the same leading cutoff, and a larger K cannot beat the minimum in the limiting density. Positive physical representatives exist for all sufficiently large target heights with the chosen finite history. Define
```
W_r(j)=Σ_(y≡1 mod3, mod3^(r+1)) max_(legal w, F(w)≤j) 2^(−K(w)),
Z_r(θ)=Σ_y max_(legal w) 2^(−K(w)) exp(−θF(w)).
```
Then D_r(α)=W_r(floor(α(r−1)))/3. Empty maxima are zero. These are finite optimization problems: at inverse step with h steps left, exponent k can be reduced to the least positive representative modulo ord_(3^(h+1))(2)=2·3^h, preserving sign (parity), all unit residues and the remaining inverse class while increasing weight. Hence for a rational z=exp(−θ), Z_r is exactly computable with rational arithmetic. Reflection is a residue bijection, not an assertion that negative integers share positive dynamics.

## 2. Exact block gluing, paying one seam

For all r,s≥1, 0≤j<r and 0≤l<s,
```
W_(r+s)(j+l+1) ≥ W_r(j) W_s(l).
Z_(r+s)(θ) ≥ exp(−θ) Z_r(θ) Z_s(θ).
```
Choose an optimizing r-word in each normalized target residue mod3^(r+1), and hold it fixed on its 3^s higher lifts. The terminal predecessor varies affinely with linear coefficient 2^K on the free higher-digit coordinate after division by 3^r, hence covers each lift of its fixed unit class modulo 3^(s+1) exactly once. For each lift choose an optimizing s-word for that intermediate class. If the class is −1 mod3 reflect the entire s-word; this retains its weight and internal switches. The only extra cost is at most one switch at the seam. Every final target is counted once; there is no multiplicity correction or independence assumption about actual integer orbits. The product of selected block weights summed over these lifts is precisely the displayed right side.

Set B_r(α)=W_r(floor(αr)−1) for r large enough that floor(αr)≥1. Floors and the seam inequality give B_(r+s)≥B_r B_s for all sufficiently large r,s. It is positive: a fixed-plus inverse history can always be chosen by selecting a sign-compatible exponent among k≤6 to yield a unit predecessor. Upper B_r≤(3/2)^r from the number of targets and k≥1, lower B_r≥3^r2^(−6r). Eventual Fekete gives a finite limit of log B_r/r equal to the supremum over those r. To see the lower bound from a chosen r, divide all large n into copies of r and one remainder between that large-enough cutoff and cutoff+r−1. The finitely many remainders change only a bounded factor.

For α<β and γ=tα+(1−t)β, concatenate lengths r,s with r/(r+s) tending to t from above, so floor(αr)+floor(βs)≤floor(γ(r+s)). Taking limits gives concavity of the B-limit; monotonicity is immediate. Hence it is continuous at every interior α. It is also continuous from the left at 1: concavity bounds values between any fixed interior point and 1, and monotonicity gives the reverse inequality. For interior α the original budget floor(α(r−1)) lies between floor((α−ε)r)−1 and floor((α+ε)r)−1 for sufficiently large r. Squeeze by continuity; at 1 both budgets equal r−1. The additional density factor 1/3 has no exponential effect. This proves the stated f.

Similarly (P(θ)=lim_r log Z_r(θ)/r=sup_{r≥1}(log Z_r(θ)−θ)/r) by seam-corrected Fekete. It is convex and nonincreasing in θ because each finite log sum of max exponentials is convex and nonincreasing. No optimal stationary policy is assumed.

## 3. Ensemble equivalence without counting words

For fixed θ≥0 the exact algebraic inequalities are
```
exp(−θj)W_r(j) ≤ Z_r(θ) ≤ Σ_(j=0)^(r−1) exp(−θj) W_r(j).
```
The lower bound uses an optimizing budget-j history, since its actual F≤j. For the upper bound classify each target by the actual F of one maximizing penalized history and then forget that classification only in the upper sum. There are r budget levels, not exponentially many histories.

Consequently
```
P(θ)=sup_(0<a≤1) [f(a)−θa].
```
For the lower direction fix any a>0 and use its actual budget. For the upper direction, partition j/r into a finite mesh of width ≤ε, replace each j by the next mesh point on the right (with budget adjustment +1 if needed, or use B with mesh slack), and bound exp(−θj) by exp(θεr) times its value at that right mesh point. At endpoint1 use W_r(r−1) literally. All positive mesh points have the proved limit; the initial tiny interval is bounded using the first positive mesh point, so continuity at zero is unnecessary. Take limsup, then ε→0. The polynomial number of terms and the fixed 1/3 vanish in log/r.

A finite concave nondecreasing f has a nonnegative supporting slope θ at each interior α. Thus the supremum at that θ equals f(α)−θα, giving the asserted inf formula; at 1 take θ=0. This is a genuine variational equality, not merely a Chernoff upper bound.

Existing switch-schedule entropy compression proves f<0 for α below its threshold (~.009778), and the selected-window lower bound proves f(.0465)>0. Continuity yields a zero in this interval. Concavity with positive later value excludes a zero plateau, so the zero is unique and f is negative to its left, positive to its right. The supporting slope at α* is positive (since f later increases), and at α*, P(θ)=−θα* for that slope. Every θ>0 satisfies P(θ)≥−θα*, proving the exact supremal formula for α*. The value of the pressure remains a numerical and theoretical question; finite policies give lower pressure and thus cannot alone certify upper pressure.

## 4. Sources and next test

[Two-state marked sparse-switch policy](https://github.com/eliottcassidy2000/each-problem/blob/main/collatz/sparse-switch-physical-image-expansion-marked-policy.md) and Euler's schedule bound furnish the two signs of the transition. Three archive analogues, used as distinct proof heuristics: [Stern–Brocot Rule 90 radius pressure](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/rule90-radius-negative-renyi-stern-brocot-transition.md) obtains its genuine limit by block gluing; [two-block TV homogenization rigidity](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-3291-two-block-tv-homogenization-rigidity.md) prices the boundary affinity rather than declaring independence; [GMC root-potential duality](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/07-reflections/gmc-interior-rigorized-log-potential-legendre-and-the-no-return-criterion-opus-S4.md) motivates the variational read (here the elementary finite-budget inequalities replace any local-CLT assumption). Next seek a reverse block-gluing cost uniform in r,s, or a finite-state super-solution to bound P from above. No conclusion is drawn about Collatz itself.

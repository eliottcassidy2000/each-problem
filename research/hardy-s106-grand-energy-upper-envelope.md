# S106 — The grand energy conjecture is an upper envelope

Source [S106](https://github.com/eliottcassidy2000/math/commit/026c10776a8933c697a89f291057df8ed3c04463). The archived formula for normalized degree 2r energy was 2(n−2r)^r/(n)_(2r). It agrees through order seven but is false thereafter. It has a useful all-order one-sided interpretation.

Let x=n−2r≥1. The actual numerator is Q_r(x)=Σ_{c=1}^r 2^c binom(r−1,c−1)binom(x,c), counting even-path half-length compositions and the squared coefficient weight. Q_0=1 and
`Σ_{r≥0} Q_r(x) z^r = ((1+z)/(1−z))^x`.
This is formal binomial expansion: choose c occupied coordinates and split r into c positive parts. Log differentiation yields rQ_r=2x Σ_{j≥0,2j+1≤r} Q_(r−1−2j).

**Theorem:** Q_r(x)≤2x^r for positive integers r,x. Equality exactly when x=1 or r≤2. Indeed Q_1=2x,Q_2=2x² and for x=1 every positive coefficient equals 2. For x≥2,r≥3, inductively bound each Q_s by 2x^s (also true at zero), obtaining Q_r≤4x^r/[r(1−x^−2)]≤(16/9)x^r<2x^r. This proves strictness, not merely a counterexample.

For r=3, Q_3=(4x³+2x)/3. At n=8 x=2, old numerator 16 vs actual 12, giving a total relative variance gap 1/5040: old 59/252 vs actual 131/560. The n=8 prediction was only Monte Carlo supported. At every n≥8 the sum of the archived shell formulas is a strict upper bound on the true variance.

The 6,000 exact BigInt evaluations r≤60,x≤100 agree with equality conditions. This repairs the source rather than claiming a new exact total formula. It also illustrates the difference between a numerical energy approximation and the marked component counts in recent SRCP and graded-deletion work.

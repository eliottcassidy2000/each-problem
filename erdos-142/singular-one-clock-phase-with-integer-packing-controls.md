# A singular square-clock phase survives the integer packing controls

This addresses the regularity question following [the one-clock phase extraction](https://github.com/eliottcassidy2000/each-problem/commit/6945d66236e2304bf87815a993463d4d241bdbaa). The one-sided interval-cover bound forces the scaled phase to carry a positive derivative measure. It does not force that measure to have an absolutely continuous part, even with unit increments, the padded product, and vanishing square curvature.

**Scalar countermodel.** For every fixed 0<β≤1/2 there is an integer sequence 1≤a(n)≤n with a(1)=1 and increments 0 or 1, satisfying for all m,n≥1

    a(m+n) ≤ a(m)+a(n),
    a((2m−1)(n−1)+m) ≥ a(m)a(n).

Its loss f(n)=log(n/a(n)) is bounded above and below by positive constants times (log n)^β on the tail. It has E₂(n)→0 (with d=B=0). Yet its uniquely extracted scaled phase has a *purely singular continuous* positive drifted logarithmic derivative of total mass β log 2. In particular the phase is not constant, so the relative cubic cycle average is strictly negative. This is a model of these specified inequalities, not a candidate identification of the actual interval maximum.

## 1. Insert singular mass into an exact subadditive dyadic profile

Let α=log₂(2)/log₂(3)>1/2, the Hölder exponent of the usual Cantor distribution function K:[0,1]→[0,1]. Fix a large integer M. On the kth subinterval of the equal M-grid on [1,2], replace h(t)=t^β by

    S(t)=h(u_k)+(h(u_{k+1})−h(u_k)) K(M(t−u_k)),
    u_k=1+k/M.

It is continuous, nondecreasing, and its derivative measure there is singular continuous, with all mass on a finite union of scaled Cantor sets. Extend to t>0 by G(2^j s)=2^(jβ) S(s), 1≤s≤2, and put G(0)=0. The endpoint values match. Write H(t)=G(t)−t^β.

On [1,2], ||H||∞≤β/M and the Hölder-β seminorm of H is O_β(M^(β−1)). Indeed for a gap δ≤1/M in one cell, the difference is bounded by a constant times M^(−1)((Mδ)^α+Mδ)≤C M^(β−1)δ^β, and a gap straddling a cell boundary is split in two. For δ≥1/M use the sup bound. When x≥y>0, [x,x+y] crosses at most one interior dyadic seam. Scaling the seminorm and splitting the seam gives

    |H(x+y)−H(x)| ≤ C_β M^(β−1)y^β,     |H(y)| ≤ (β/M)y^β.

By concavity of the background power, x^β+y^β−(x+y)^β≥(2−2^β)y^β. Take M large enough that the two perturbation bounds cost less than this fixed margin. Then G is exactly subadditive on [0,∞), monotone, and G(2t)=2^β G(t). The singular derivative of G on [1,2] is not a small singular *component*: it accounts for all of the mass.

## 2. Impose physical monotonicity and integer increments without changing the phase

Set c=1/128 and define the one-sided Lipschitz envelope

    F(t)=inf_{0≤s≤t}{G(s)+c(t−s)}.

It is nonnegative and vanishes at 0. For a larger argument, old competitors cost more, and new competitors cost at least G(t), so F is nondecreasing. Keeping the same competitor gives the c-Lipschitz upper increment. Adding two competitors and using subadditivity of G proves subadditivity of F.

Crucially, F(t)=G(t)+o(1) *in absolute error*. For 0≤b≤t/2 the scaled α-Hölder bound on [1,2] and the single seam give G(t)−G(t−b)≤C_{β,M}t^(β−α)b^α. Thus the maximum over b of this bound minus cb is O(t^((β−α)/(1−α)))=o(1). For b>t/2 the penalty alone exceeds G(t)=O(t^β) on the tail. This is why one needs the Cantor exponent strictly above β, not merely an a priori global β-Hölder bound.

Put R(x)=x exp(−F(log x)) for x≥1. It is increasing, has decreasing density R(x)/x, and a.e. derivative e^(−F)(1−F′) between 0 and 1. Consequently R is 1-Lipschitz (it is locally absolutely continuous), and decreasing density implies R(x+y)≤R(x)+R(y). Subadditivity of F gives R(xy)≥R(x)R(y). Now take a(n)=ceil R(n), which preserves integer unit increments and the exact splitting inequality; also 1≤a(n)≤n.

For the padded product, put L=(2m−1)(n−1)+m. If either argument is 1 the claim is immediate. Otherwise L/(mn)=1+(1−1/m)(1−1/n)≥5/4. Hence R(L)≥(5/4)^(1−c)R(m)R(n) by the Lipschitz bound on F. Since R(n)≥n^(1−c), rounding increases it by a factor at most 17/16: for n≤32 use a(n)≤n, giving ratio ≤32^c<17/16; for n≥32 use 1+32^(−(1−c))<17/16. As (17/16)^2<(5/4)^(1−c), the displayed padded product holds exactly after rounding.

## 3. Read the derivative, not the rounding

The rounding changes log loss by o(1), so f(n)=G(log n)+o(1). Since G(2t)=2^βG(t), the bounded power ratios preserve that additive error in the curvature expression, giving E₂(n)=o(1). The phase is P(u)=2^(−βu)G(2^u), and on a fundamental cycle

    d log P(u)+β log 2 du = d log G(2^u).

The right side is a positive continuous Stieltjes measure: it has no atoms and is supported on a null set, by the Cantor construction and the smooth invertible change u↦2^u. Its mass is log G(2)−log G(1)=β log 2. The phase therefore cannot be constant. The prior cubic-energy identity consequently gives a strictly negative cycle mean; square curvature and the scalar packing laws do not by themselves make it nonnegative.

For the actual interval maximum, one can still ask whether a genuinely progression-specific restriction rules out this singular phase, or (stronger) makes the cubic energy vanish. Absolute continuity alone would not force a constant phase.

## Archive links

- [Ferrers jump’s secondary Cantor phase](https://github.com/eliottcassidy2000/math/commit/2022a139e245a1fcaf45a71a3364d4aee8eb5a4d): subtract the correct finite baseline before claiming a limiting correction; here the envelope has additive o(1) error.
- [Rule 126’s interval modulus](https://github.com/eliottcassidy2000/math/commit/05670feadd4b47c70e60247da473ae05151dfa5b): control both sides of each named cell boundary rather than just interior differences.
- [Near-resonant Cantor tail](https://github.com/eliottcassidy2000/math/commit/552daab361e127fe003fc21d04d4fa399302c64e): very small structured perturbations can retain singular information independently of the smooth background.
- [LRC clock/discrepancy discussion](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/07-reflections/the-lrc14-endgame-four-agents-one-elementary-discrepancy-kps.md): bounded variation is enough for some IRRATIONAL-orbit discrepancy arguments; it is not a density bound. The modeled drifted derivative above is positive and singular despite that variation control.

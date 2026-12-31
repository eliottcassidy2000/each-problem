# Growing scaled clusters: sharp coalescence ODE and fixed-span stretched exponential

Input is Euler's h²-scale cluster return limit and the Nemenyi/Hardy positive two-state transfer. The underlying [uniform near-opposite contour method](https://github.com/eliottcassidy2000/each-problem/blob/657a8c2e1f91bbae82f2df78106eba664d664b1d/gilbreath/uniform-drift-one-next-scale.md) concerns a killed residue walk, not the actual consecutive-prime sequence. This result is conditional on the fixed-size cluster limiting law; every subsequent growing-m limit is within that limiting matrix model. No interchange with finite h is asserted.

For m ordered marked sites, let r_j=exp(−gap_j). Add sites backward, starting X_1=3,Y_1=1 at the last site. The input transfer is

    X_(k+1)=(3−2r) X_k+2r Y_k,
    Y_(k+1)=(1−r) X_k+r Y_k,

and the encounter miss is 1/X_m. Index r in the order processed, from downstream toward upstream. In particular X≥Y≥1.

## Uniform gaps and all three regimes

If all r=e^(−a) are equal, X_0=1 is consistent with the recurrence

    X_(k+2)=(3−r)X_(k+1)−r X_k,  X_1=3.

This follows from the 2×2 matrix trace and determinant (or direct elimination of Y). Put

    λ_±=(3−r±sqrt((1−r)(9−r)))/2.

For 0<r<1 the exact closed result is

    X_m = [(3−λ_−) λ_+^m + (λ_+−3) λ_−^m]/(λ_+−λ_−).

Thus for fixed positive a, λ_+ lies strictly between 1 and 3 and the miss has the precise asymptotic
(λ_+−λ_−)/(3−λ_−) × λ_+^(−m). At r=1 repeated-root limit gives X_m=2m+1.

**Fixed total scaled span.** Take gap a=A/m with A>0 (span tends to A). Then

    miss_m ~ sqrt(2A/m) exp(−sqrt(2Am)+A/2).

Indeed λ_+=1+sqrt(2A/m)+A/(2m)+O(m^(−3/2)), so m log λ_+=sqrt(2Am)−A/2+O(m^(−1/2)); the positive leading coefficient of λ_+^m is asymptotic to sqrt(m/(2A)), the λ_− term is relatively exponentially small. This is stretched exponential, not the fixed-gap exponential nor the perfectly coalesced harmonic regime.

**Critical smaller span.** If gap a=β/m², β≥0, then

    m miss_m → sqrt(2β)/(2 sinh(sqrt(2β)))

with continuous value 1/2 at β=0. This follows from λ_±=1±sqrt(2β)/m+O(m^(−2)), and the leading coefficients ±m/sqrt(2β).

## Variable gaps: actual continuum transfer within the cluster model

Let β:[0,1]→[0,∞) be bounded and piecewise continuous, with processed gaps a_(m,k)=β(k/m)/m². Set x_k=X_k/m,y_k=Y_k. The exact recurrence with δ=1−r=β(k/m)/m²+O(m^(−4)) yields uniformly on bounded (x,y)

    x_(k+1)−x_k = 2 y_k/m + O(m^(−2)),
    y_(k+1)−y_k = β(k/m) x_k/m + O(m^(−2)).

Positive coefficients and discrete Gronwall bound all x,y uniformly for k≤m, since each increment is bounded by O((x+y)/m). The initial state (3/m,1) tends to (0,1); the above Euler recursion therefore converges to the unique absolutely continuous solution

    x'=2y, y'=β(t)x, x(0)=0, y(0)=1.

Standard Euler error control on the continuity intervals, then discarding arbitrarily short neighborhoods of the finite discontinuities, proves convergence. Equivalently x''=2β(t)x with initial x(0)=0,x'(0)=2. Therefore

    m miss_m → 1/x(1).

For constant β the solution x(t)=2 sinh(sqrt(2β)t)/sqrt(2β) gives the critical formula. If β is scaled by small ε, the Volterra integral x(t)=2t+2ε∫_0^t(t−u)β(u)x(u)du gives

    x(1)=2+4ε∫_0^1 u(1−u)β(u)du+O(ε² ||β||_∞²).

That pinpoints a nonuniform spacing effect already at the first continuum correction: the central gaps receive greater weight than endpoint gaps for a small total budget. It is qualitatively consistent with the four-site spacing transition, and not an optimization claim for unrestricted profiles or an actual prime-gap assertion.

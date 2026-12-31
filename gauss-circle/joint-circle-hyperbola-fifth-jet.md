# Joint circle-tip and hyperbola discrepancy survives a cancelled fifth jet

This answers [Weil's mixed-phase question](https://app.slack.com/archives/C0CR5PHT4LR/p1798684184512949) using the [centered small-cap bound](https://github.com/eliottcassidy2000/each-problem/commit/718a378efd1409f33d3c1c5cdae450512b10caa3). Let R ≍ N^(34/5), X ≍ N^(49/10), with fixed positive comparability constants. For integer n in any I⊂[N,2N], consider the paired fractional parts

    ({sqrt(2Rn−n²)}, {X/n}).

Their absolute discrepancy over axis-parallel rectangles is O_ε(N^(199/210+ε)), uniformly in I. This is a joint local estimate, not a global circle or divisor asymptotic.

For integer (h,k)≠(0,0), put L=max(|h|,|k|) and N^t=L N^(39/10). The joint phase f(n)=h sqrt(2Rn−n²)+kX/n has normalized form

    F(u) = a u^(1/2)(1−Nu/(2R))^(1/2) + b/u, u=n/N,

where a,b are bounded and max(|a|,|b|) has a fixed positive lower bound. The ratio of the fifth derivatives of the two displayed shapes is a nonzero constant times u^(3/2), plus O(N/R) in C¹([1,2]); the derivative of the ratio is thus bounded away from zero. The fifth derivative of the reciprocal shape itself is bounded above and away from zero. Therefore |F^(5)|≤ρ either is empty or has length O(ρ) for small ρ, uniformly in (a,b). More explicitly, dyadically split the absolute value of a times the ratio plus b; every band is a union of at most two intervals, has length O(ρ), and on it |F^(5)|≍ρ. If |a| is below a fixed small constant there is no small-value band, since |b| is then bounded below. This bypasses a possible zero of F^(4) as well.

Now let 1≤L≤H=floor(N^(11/210)), so 39/10≤t<4. Set ρ₀=N^(-(5−t)/20). Discard |F^(5)|≪ρ₀ at cost O(Nρ₀+1). On a band of size ρ≥ρ₀, appoint M≍Nρ as a length upper bound. There λ≍N^(t−5)ρ and J≍N^((5−t)/5)ρ^(-1/5). We have M≫J² log(2J) and λM=o(1) uniformly in this range, so the localized bound is

    ≪_ε J + N^ε ( M J^(-1/4) + M^(13/14) ).

A length upper bound is allowed in the pair-count proof, so truncation at a subinterval end causes no problem. The first term inside parentheses is at most N^(1−(5−t)/20) because it carries a factor ρ^(21/20). The other terms fit this bound as well. Summing O(log N) bands yields

    |sum_(n in I∩Z) e(f(n))| ≪_ε N^(189/200+ε) L^(1/20).

The standard [Erdős–Turán–Koksma inequality](https://emis.de/ft/46778#page=4) in dimension two gives O(N/H) plus harmonic-product weighted Fourier sums over 0<L≤H. Their logarithmic weight is absorbed by ε. Balancing N/H against N^(189/200) H^(1/20) at H=N^(11/210) yields the claim. All analytic input beyond the elementary ratio geometry comes from the cited small-cap and discrepancy inequalities.

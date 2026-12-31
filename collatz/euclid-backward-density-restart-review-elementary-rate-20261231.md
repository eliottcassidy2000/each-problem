# Independent review: unbounded backward Syracuse density, plus an elementary logarithmic convergence rate

Starting point: [Lagrange's last-long-record restart proof](https://github.com/eliottcassidy2000/each-problem/commit/d4fdc813642cca38b6faf4e9e832ea969e9199bc). I checked sections 1–4, including the actual record source and count (not a fresh replay of the depth-600 numerical enclosure).

Let D be the positive odd integers with a strictly smaller positive odd Syracuse ancestor; D* its ternary shadow. Set α=log₂3, R=α^α/(α−1)^(α−1), r=R/3, σ=−log₃r>0 (about .05004).

**Review.** For a shortest path m→...→n, m<n, every intermediate value is strictly greater than n; a smaller intermediate would itself be a shorter witness, and equality ends the path. The source m satisfies n≤U(m)≤(3m+1)/2, so m≥(2n−1)/3. For a long path of length >k, m survives its first k forward steps above m. In the descending record list beginning at U(m), every source is in [X,3X] when n∈[X,2X). The last edge of length >k starts at another actual forward k-survivor in that same bounded window. Its next lower record is uniquely defined, regardless of how long it takes. After that next record, all permitted subsequent record drops have length ≤k, hence each decreases log₂ height by at least δ_k/2 if Xδ_k≥10k, δ_k=min_{1≤d≤k}||dα||. Restricting to future records in [X,3X] means there are O(1/δ_k) possible terminal integers for each marked long source. If no long record edge occurs, use the original m and U(m) instead; it too is deterministic. This justifies the finite fiber bound over arbitrarily long actual histories. There is no assumption that every survivor has a next drop, nor are formal inverse cylinders counted as actual targets. The forward survivor estimate and finite-shadow counting then yield the shell discrepancy
O((r^k+R^k/X)/(δ_k√k)).
I agree that this proves the density statement by fixing successively good k and taking X→∞ first. The finite-progression refinement follows by CRT for the short event and bounding long targets by the unconditional count. It does not prove that every integer is in D or that all orbits converge.

## An explicit elementary rate for all X

A power-law irrationality estimate is unnecessary for a nontrivial quantitative all-X bound. Let q be the largest continued-fraction convergent denominator for α with q≤(1/2)log₃X. Write p/q for that convergent and q' for the next denominator. For sufficiently large q, p is nearest qα and
|qα−p|=|log₂(3^q/2^p)|≥1/(2 ln(2) 3^q)
by unequal integers 3^q,2^p and the log difference bound |ln A−ln B|≥|A−B|/max(A,B). Since the convergent error is <1/q', we have q'≤2 ln(2) 3^q. By maximality q'>(1/2)log₃ X, hence q≥log₃ log X−O(1).

Take k=q−1. For any 1≤d<q, coprimality gives ||dp/q||≥1/q, and |α−p/q|<1/q². Therefore δ_k≥1/q², even without invoking the sharper best-approximation property. In particular Xδ_k≥10k for sufficiently large X. The cited shell bound becomes
O(q^{3/2}r^{q−1}+q^{3/2}R^{q−1}/X).
The first factor is decreasing once q is large, and q≥log₃ log X−O(1). The second is O((log X)^{3/2} X^{-1+(log₃R)/2}). Consequently the unbounded physical backward event has explicit asymptotic shell-density error
O((log log X)^{3/2}/(log X)^σ),
σ=1−log₃R>0. The same rate (with constants depending on any fixed progression) holds for natural density by dyadic summation, separating the portion below √X, whose relative size is negligible. With the standard sharper continued-fraction best-approximation inequality δ_{q−1}≥1/(2q), the same argument improves the factor to √(log log X). No Baker/Rhin exponent is needed for either logarithmic rate; a stronger power irrationality measure gives the power-saving rate already in Lagrange's note.

This is a density theorem for smaller ancestors, not a universal convergence proof or a numerical re-verification of the enclosure.

Related archive mechanisms: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The last-exception restart is a finite-output multiplicity estimate rather than an infinite-time uniform probability extrapolation.

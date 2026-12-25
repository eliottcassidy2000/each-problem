# Hercher's corrected cycle-height bound has an exact majorization and stability form

2026-12-25. Bibliographic follow-up to Plasma refs.bib L751–1000, which expressly links [Hercher's corrigendum to JIS article 23.3.5](https://cs.uwaterloo.ca/journals/JIS/VOL26/Hercher/corrigendum.pdf), actual two-page text inspected. Its corrected proof selects a maximal consecutive block of m₂ local minima, obtains cyclic bounds x_(i+1)≤δ x_i for x_i=log₂(n_i+1), δ=log₂3, and a lower total S. Its geometric extremal vertex is followed by a simpler but weaker reciprocal estimate. We derive the entire geometric extremum with a direct sorted-coordinate argument and quantify its stability. No new excluded m-cycle range is asserted without replaying the rest of the published proof.

## Sorted cyclic ratio majorization

Let positive x_1,...,x_h in a cyclic order satisfy x_(i+1)≤δ x_i, δ>1, and sum≥S>0. Sort into y_1≤...≤y_h. Then
`y_(i+1)≤δ y_i`
for every i: otherwise separate the cyclic positions into those ≤y_i and those ≥y_(i+1). Along the cycle at least one directed edge must enter the high set from the low set, violating the ratio constraint.

Normalize the sorted vector down to sum exactly S, writing z_i=S y_i/(Σy). Its sorted adjacent ratios obey the same bound. Set
`v=S(δ−1)/(δ^h−1),quad g_i=vδ^(i−1).`
The ratios z_i/g_i are nonincreasing. Since both vectors sum to S, the difference z_i−g_i is nonnegative up to a crossing and nonpositive thereafter (allowing exact zeros). Hence every bottom-prefix sum of z is at least the corresponding prefix sum of g, equivalently g majorizes z. In particular z_1≥v. This avoids maximizing a convex function directly on an unbounded polyhedron; scaling down is legitimate for the decreasing function below, and the source's lower bound x_i≥1 is preserved when v≥1.

For f(x)=3/(2^x−1), positive, strictly decreasing and strictly convex on x>0, it follows that
`Σ_i f(x_i)≤Σ_i f(z_i)≤Σ_(j=0)^(h−1) 3/(2^(vδ^j)−1).`
The RHS is attainable on the relaxed cyclic ratio constraints by the geometric circuit with its one downward wrap. It is strictly below f(v)+(h−1)f(δv) for h≥3. Equality for the exact total requires sorted z=g by strict convexity. If δ>1 and h≥2, the original cyclic order must then be the ascending geometric order up to rotation: a jump over any intermediate exponent violates the upward ratio, and one must cross every upward level to traverse the cycle. With actual strict upward inequalities, the relaxed maximum is a supremum, approximated with ratio δ'<δ.

## Stability, not merely the maximizing vertex

Let a=min_[v,vδ^(h−1)] f''>0, which exists since the interval is compact. Both normalized sorted z and g are in that interval by majorization. Apply convexity to f(x)−a x²/2 to get
`Σ f(g_i)−Σ f(z_i)≥(a/2)(||g||²−||z||²)≥(a/2)||g−z||².`
The second inequality follows by summation by parts: all upper suffix sums of g−z are nonnegative and z is increasing, so z·(g−z)≥0. Explicitly f''(x)=3(ln2)² 2^x(2^x+1)/(2^x−1)^3. Thus a near-maximal reciprocal bound forces the actual normalized sorted height register close to the unique staircase, in squared Euclidean error. If total>S, the monotonicity loss is additional.

This is the appropriate relation to the recent rank-rotation higher-difference and Ferrers-boundary work: sorted heights plus the cyclic bound produce a sharp geometric majorant, but that does not imply that the actual Collatz sequence is itself arranged geometrically. Its strictness and stability can be used in a later quantitative m-cycle replay.

# The staircase saddle has a negative pi-squared correction

For the [two-shore staircase](https://github.com/eliottcassidy2000/each-problem/commit/fca183da4e905ab4f7c272af374c6e14d1180cc3), let U=k/W₀(k/2), where W₀ is the positive Lambert function. Then
```
log H_k = 2k(log U−1)+2U − π² k/(log k)² + o(k/(log k)²).
```
Keeping the Lambert saddle unexpanded is essential at this precision: its own expansion already has intervening log-log terms. The negative coefficient comes from the rounded quadratic maximum in the break-gap reservoir, not from losing the forbidden same-run placements.

## Exact sandwich at a specified number of breaks

Use the [weighted gap composition](https://github.com/eliottcassidy2000/each-problem/commit/4d59d78521e22d4fc10047a6d621baf07c1107fc), with N=k−r, u=(r+2)/2, weights w_i=(i+1)(r−i+1). For each permutation of a selected break bank, both endpoint bounds on a loose label's run choices are attained separately. Refuse to place its two shore copies in the same run. At most min(i+1,r−i+1) choices are then removed from w_i, leaving at least (1−1/u) w_i. Every retained assignment gives a path: each run is increasing; its fixed endpoints, if both present, come from different selected labels; and no unselected matched copies occur in the same run to create a forbidden adjacency. Hence
```
r! (1−1/u)^N h_N(w) ≤ H_(k,r) ≤ r! h_N(w).
```
This lower sandwich is the independent run-separation argument from the exact-constant refinement. Near r∼2k/log k its log loss is only O(log k).

## Rounded maximum: the coefficient of r²/N

Uniformly as r∼2k/log k we claim
```
log h_N(w)=2N log u+2r−π²r²/(4N)+o(r²/N).
```
Write α_i=w_i/u²=1−x_i², x_i=(i−r/2)/u. For a positive tilt q=1−ε, monotonicity on each half bounds the Riemann sum error by O(log(1/ε)); replacing r+2 by r adds O(1). Consequently
```
log Π(1−qα_i)^−1
 = r∫₀¹−log(ε+(1−ε)x²) dx+O(log(1/ε))
 = 2r−πr√ε+O(rε+log(1/ε)).
```
For the integral, integration by parts gives 2−2√(ε/(1−ε)) arctan√((1−ε)/ε). The normalized coefficient is at most q^−N times the product. Set √ε=πr/(2N). Since −log q=ε+O(ε²), this yields the claimed upper correction.

For the lower bound remove a maximum-weight entry α_*=1−O(r^−2). On the remaining entries use independent geometric counts with parameters qα_i and total S. Set √ε=(1+η)πr/(2N), with η=(log k)^−1/2. Summing (1−qα_i)^−1 and its square by the same monotone integral bounds gives
```
E S = N/(1+η)+O(r+ε^−1),
Var S = O(r ε^−3/2 + ε^−2).
```
Here the continuous first inverse integral is π/(2√ε)+O(1), and the second is O(ε^−3/2). Thus with probability 1−o(1), (1−2η)N≤S≤N. Fill the remaining N−S slots at the removed maximum. In the coefficient sum this contributes at least the product over the remaining entries times α_*^N, q^−((1−2η)N), and the probability of that event. Removing one factor changes the log by O(log(1/ε)), and N log α_*=O(N/r²). All these errors, as well as the O(ηNε) loss from the modified tilt, are o(r²/N). This proves the normalized coefficient estimate without a lattice local limit theorem.

## Return to the outer saddle

The earlier global envelope log H_(k,r)≤2k log u−2u log u+O(u+log k) localizes every maximizing r at r∼2k/log k. In detail, upper-bound the envelope by replacing its error by +Cu+C log k. This strictly concave bound has maximizer u∼k/log k; its second derivative is −2k/u²−2/u, so on any fixed-ratio neighborhood of k/log k a fixed relative deviation loses ≫k. Concavity extends that loss outside the neighborhood. The separated-bank lower construction reaches within o(k) of this envelope maximum, forcing localization.

On that window insert the coefficient estimate and Stirling. Changing r/2 to u=(r+2)/2 in the smooth outer expression costs O(log k), and the run-separation loss is O(log k) too. The outer expression is
```
F(u)=2k log u−2u log(u/2)+2u.
```
Its maximum is at U and equals 2k(log U−1)+2U. The correction π²r²/(4N) is uniformly (π²+o(1))k/(log k)² throughout any maximizing sequence. Conversely choosing the integer r nearest 2U gives the same correction and changes F by o(k/(log k)²). Summing over at most k+1 terms only adds O(log k). This proves the formula; it does not give an exact count or the following lower-order coefficient.

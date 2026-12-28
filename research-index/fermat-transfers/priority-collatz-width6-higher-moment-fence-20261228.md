# Higher-moment physical stopping fence for width-six Collatz

Source bank [753 accepted cylinders](https://github.com/eliottcassidy2000/each-problem/commit/a52b8a59c76aeffbe9c6392abc0152eb99af5d88) and [first-moment stopped line + asynchronous rejected bank](https://github.com/eliottcassidy2000/each-problem/commit/3d0818db2e949a6ec6af07133bc2d337be951be5). Motivation: peer's actual 26 macro witness (https://app.slack.com/archives/C0CR5PHT4LR/p1798440906172109) and four-clock physical minima (https://app.slack.com/archives/C0CR5PHT4LR/p1798441458228369) require a bound on a weighted physical population, not a finite uniform maximum.

Fix the same three shapes and accepted return edges. Let h_e≤18 be bit length, a_e=3^r/2^h the positive common slope, and b_e the affine minimum intercept with |b_e|<11. M_s(x)_{ij}=Σ_{e:i→j}a_e^s x^h, and x_s denotes the unique positive radius-one root, d_s=−log2 x_s. The Perron probability measure gives Θ((2x_s)^−L) for the weighted mass on the first accepted prefix whose total length is ≥L, with constants uniform in start shape and L (overshoot ≤17). This holds for every real s≥0. If L=floor(log2(X/2))−17, each cylinder is physically filled in [X,2X); the integer count is within fixed multiples of its Haar prediction. Thus the conditional slope-product s-moment is O(2^{−(d0−d_s)L}).

## Higher moments of intercepts

For s≥1 with d_s<d0, the *full affine intercept* has bounded conditional L^s norm. Write the intercept as Σ_{j} b_{e_j} ∏_{k>j}a_{e_k}. Group the summands by the exact starting bit position t of the marked edge, so along any stopped word there is at most one contribution per t. The total weighted s-th power for this one contribution, divided by ordinary stopped mass, is at most a fixed constant times
(2x0)^(-t) (2x_s)^(-max(0,L−t−h_e)) / (2x0)^(-L)
≤ C 2^{−(d0−d_s)(L−t)}.
The prefix exact-length mass bound uses disjoint stopping states, and the marked next-edge weight is uniformly bounded; suffixes follow the s-tilted probability law. Apply Minkowski to the sum over t, with geometric series ratio 2^{−(d0−d_s)/s}<1. The resulting conditional intercept norm is bounded uniformly in L, including actual integer counts by cylinder-count comparison. Named final rails differ by at most six. Markov on (exit height / X)^s gives
Pr(any final rail ≥ X | accepted stopped population) = O(X^{−(d0−d_s)}) + O(X^{−s}).
No independence of edges or physical entry heights is needed.

## Certified numerical improvement

For s=3, integer row certificates with vector (1000000,895834,842031) give .757675<x3<.757677, so d0−d3>.10739 (versus .06057 at s=1). Use denominator 10^(6·18)2^54 and term numerator z^h 10^(6(18−h)) 3^(3r)2^(54−3h).

For s=13/4, use v=(1000000,897410,865946). Bound each weight a_e^s below by w_e/B and above by (w_e+1)/B where B=10^15 and
w_e=floor fourth_root(floor(B^4·3^(13r)/2^(13h))).
This is exact integer fourth-root arithmetic. At x=.757963, the upper matrix times v is strictly below v in every row (relative deficits .0000180330,.0000172958,.0000172502). At x=.757965, the lower matrix times v is strictly above v (relative excesses .0000223831,.0000205256,.0000215903). All comparisons use common denominator B·10^(6·18), numerator z^h 10^(6(18−h))(w_e or w_e+1)v_j, no rounded sign test. Thus
.39979686 < d_(13/4) < .39980067,
d0−d_(13/4) > .10794.
In particular the exceptional number of physical starts in the stopped population with any final named rail still ≥X is O(X^.39981), whereas the entire retained population is Θ(X^.507747) (exact exponent d0 rather than rounded estimate). The original s=1 exception exponent was about .44717. The higher-moment improvement removes the high-entry complement of the previous local rejected-bank guarantee **within these retained stopped populations**.

## Reserved free-lift band

Choose instead L=floor(log2 X)−17−25. Every stopping cylinder has ≥2^25−1 consecutive physical lifts, greater than 100·2^18. The entry minimum is y+3^r t on its free-lift parameter, a permutation of residues mod2^18. The local rejected selector therefore has the previously certified ≥.637 all-three asynchronous success fraction among rejected lifts *before* an entry-height restriction. The rejected fraction is bounded below uniformly because accepted residues comprise fewer than 1% in each entry shape, even charging one boundary block. Remove the high-entry set x>8X/3 by the same higher-moment bound O(X^.39981) globally. Low entry x<191 already has all named values<X for X large. The remainder retains the rejected-selector guarantee up to O(X^−.10794) loss relative to the stopped rejected population. This bypasses the earlier requirement that the cap-truncated lift interval itself contain 100 periods. In fact most accepted stopped paths already descend below X; the asynchronous extension simply gives a separate physical receipt after rejection.

Scope: covered starts are exactly the bit-stopped width-six restricted grammar, not all ordinary trajectories or even all six-starts. No conclusion about a positive infinite ascent, and no reliance on 2-adic probability as a substitute for absolute integer descent.

# S333 sharpened: primitive 2,3-smooth addresses need linearly many terms

Source [S333 smooth sums and literal frame obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/TWO_HUB_SUMS.md). The archive proved a log X/log log X lower scale for unrestricted multisets of smooth terms. Its *primitive* antichain addresses have a substantially stronger, linear logarithmic barrier. This is an arithmetic result about representations, not physical independent-frame realizability.

Put T=ln X, A=1/ln2, B=1/ln3, h(x)=−x ln x−(1−x)ln(1−x). A primitive address consists of strictly increasing a_i and strictly decreasing b_i, nonnegative integers, target sum_i 2^(a_i)3^(b_i) <= X. Let R_k(X) count such representations (not different targets).

For any fixed 0<c<B and k=floor(cT),

ln R_k(X) = T f(c)+o(T),  f(c)=A h(c/A)+B h(c/B).

Upper bound: all a_i in [0,floor(AT)], all b_i in [0,floor(BT)]. Choosing the two k-element sets determines the pairing exactly. Thus R_k(X)<=binom(floor(AT)+1,k)binom(floor(BT)+1,k), and Stirling gives the bound. By contrast unrestricted multisets allow roughly T² choices per term and miss the monotone pairing.

Lower bound: fix an integer J sufficiently large. Set T'=(T−ln k)/(1+1/J), and chop integer exponent intervals [0,floor(AT')] and [0,floor(BT')] into J consecutive blocks of almost equal sizes, each lying within the corresponding real interval of width AT'/J or BT'/J (using half-open intervals avoids double assignment). Choose k_i exponents in ascending a-block i, and k_i exponents in descending b-block J−i+1, with k_i equal to floor(k/J) or ceil(k/J) and sum k. For sufficiently large J the capacity condition c<B T'/T holds. Pair increasing a and decreasing b. Each term obeys a_i ln2+b_i ln3<= (1+1/J)T', hence is <=X/k and the representation sums to <=X. There are the independent products of the block binomial coefficients. For fixed J their logarithm divided by T tends to A/(1+1/J) h(c(1+1/J)/A)+B/(1+1/J) h(c(1+1/J)/B). Let J→∞ after taking the lower limit. This recovers f(c) exactly. Rounding block endpoints can only decrease the maximum exponents, and the bounded block-count errors vanish in the exponent.

## Distinct target lower bound

The increasing branch of f meets one at the unique c_*=0.181335150621497... (natural-log scale); f is increasing for c<AB/(A+B), since f'=ln((A−c)(B−c)/c²). Hence for any fixed c<c_*, the number of targets <=X having a primitive representation of length <=c ln X is at most X^(f(c)+o(1)), by summing O(log X) binomial bounds. Thus almost every integer needs at least (c_*−o(1)) ln X terms, and the same is true relative to primes or 7p (by Chebyshev). This is a rigorous lower bound; f(c)>1 does NOT imply density, since distinct representations can hit the same target. The archived greedy rule provides existence and at most 1+log_3 X terms, because an odd subtraction/division drops positive N to below N/3 and removes one term, while even divisions insert no term.

As independent finite checks, exact DFS increasing a and decreasing b, pruning sums>X, gave the following representation counts by k:
X=100: 20,71,50,4; worst minimum length 3.
X=1,000: 40,358,1029,975,267,13; worst minimum 4.
X=10,000: 67,1152,7195,18891,21447,10012,1614,53; worst minimum 5.
X=100,000: 101,2753,29995,152814,388866,503677,325632,97232,11245,304; worst minimum 6.
Every positive target in each checked interval was represented. These finite minima are not used in the asymptotic proof.

## Independent improvement for the physical spine-run bound

The S333 proof strips singleton SCCs and gives at most L=(3/ln5)ln X+O(1) active spine sites in a two-hub tournament. For k color runs, there are at most 8·3^(k−1) binom(L,k) charts, including the hub edge, so the precise entropy bound (rather than binomial (eL/k)^k) at k<=r ln X is X^(g(r)+o(1)), where C=3/ln5 and g(r)=C h(r/C)+r ln3 on its increasing branch. The root g(r)=1 is r_*=0.246856421417486..., strictly above the archived 1/5 constant. For every r<r_* almost all integer targets (also primes and 7p) cannot be obtained with so few active spine color runs. This is a necessary physical complexity budget; it still does not exclude unbounded runs.

Archive connections: [S334 compass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/ROTATION_COMPASS.md), [minimum-triangle breakpoint packing](https://github.com/eliottcassidy2000/each-problem/commit/35014f3132b35729960723a9314c6d366ab25f1f), [near-transitive unbounded-grade multiset barrier](https://github.com/eliottcassidy2000/each-problem/commit/cf378c0a6024cb5daecce42cdc4a5bada23a2d1b). The monotone pairing is a literal Ferrers address; relaxing it to unrelated term choices changes the entropy scale, and no claim is made about unrestricted Chan–Pak.

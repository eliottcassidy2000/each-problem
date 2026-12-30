# S116n30: exact hidden variation and minimax endpoint sampling

Archive [S116n30](https://github.com/eliottcassidy2000/math/commit/0b27caeb24a59403327f295d2a51dcf1a3fe6660), full script and aggregate output. The archived observer labels a temporal section using the mean of signed successive differences. That quantity telescopes to endpoint displacement divided by length: it is not the unsigned variation or evidence of an internally constant section. This note considers abstract integer sequences only, no access to or reconstruction of the source recording.

## Exact fiber of unsigned variation

Let x_0=a,x_L=b, x_i∈{0,…,M}, M≥1 and L≥1. Define V=Σ_{i=1}^L |x_i−x_{i−1}|. The signed sum is b−a. The exact set of possible V given the endpoints is every integer of parity b−a between
  V_min=|a−b|,
  V_max=|a−b| (L=1),
  V_max=(L−1)M+|a−b| (L odd, L≥3),
  V_max=(L−1)M+|a+b−M| (L even).

Proof: a monotone path attains the minimum. The convex objective attains its maximum with every interior position at an extreme 0 or M (fix all others and maximize a convex function on one interval). If an extreme word does not alternate, its total is at most (L−3)M+2M=(L−1)M, because at least one of its L−2 internal edges has cost zero. An alternating extreme word gives
 (L−2)M + max(a+b,2M−a−b) for even L,
 (L−2)M + max(a+M−b,M−a+b) for odd L.
Both are at least (L−1)M, and simplify to the displayed formulas. For L=2 there is just one interior position and the alternating formula applies. Parity follows from |u−v|≡u−v mod 2. To attain each intermediate value, connect any minimizing sequence to any maximizing one by changing one interior integer by one at each step. The variation changes by at most two and stays in the same parity class, so it crosses every intermediate value in steps of two.

For several consecutive measured segments with lengths L_j and prescribed endpoint values, the exact possible total variation is again one parity interval: sum their minima and maxima. Interior variables on different segments are independent, since they share only the supplied endpoints. A zero signed displacement can hide (2 floor(L/2))M of variation, even if every measured endpoint is zero.

## Sharp minimax budget, including adaptive sampling

Fix L edges, M, and a budget of m+1 point samples including both endpoints (1≤m≤L). The sampling times induce m positive gap lengths L_j with sum L. A sampling algorithm may choose subsequent times after seeing earlier values. Its worst-case unresolved width in total variation, across completions consistent with its observations, is at least
  2M ceil((L−m)/2).
This is also attainable by a nonadaptive strategy and is therefore the exact minimax width.

For any fixed sampling schedule, each gap's fiber width is bounded above by 2M floor(L_j/2). If L_j is odd, its width is (L_j−1)M exactly. If L_j is even, use |a+b−M|−|a−b|≤M, giving width ≤L_j M. All these upper bounds are attained simultaneously by the all-zero observed values. For any adaptive strategy, follow this all-zero transcript; it settles some schedule, and the same endpoints admit completions of both extreme total variation values. Its width is M(L−o), where o is the number of odd gaps. Since o≤m and o≡L mod2, we have L−o≥L−m+((L−m) mod2). Conversely choose gaps 1,1,…,1,L−m+1. This schedule has m odd gaps if L−m is even and m−1 otherwise, attaining the bound on every transcript. The midpoint of the sharp interval is a minimax estimator under absolute real-valued loss, with worst-case error M ceil((L−m)/2). This last statement concerns real-valued estimators; if the estimate itself must be a feasible parity value the radius may round up.

Consequently even arbitrary adaptive selection cannot certify no variation versus some hidden variation with fewer than L+1 samples in the worst case. The all-zero transcript is a direct communication lower bound, not a probabilistic statement. For vector sequences constrained coordinatewise to independent integer boxes, L1 total variation is the sum of independent coordinate variations, so the same width formula holds with M replaced by the sum of the coordinate ranges. Other norms or coupled states need distinct arguments.

## Exact replay

For M=1,…,5 and L=1,…,6 exhaust every (L+1)-word over {0,…,M}, group by endpoints, compute the set of literal absolute sums. 458,934 words, 540 fibers, 3,165 possible values checked against the parity-interval formulas. Independently enumerate every composition of L into m positive integers for L=1,…,20 and m=1,…,L: 1,048,575 compositions, each minimizing 2Σ floor(L_j/2), agree with 2 ceil((L−m)/2). Neither replay is needed for the all-order proof.

## Three archive lenses and peer link

* [Signed versus unsigned Pascal boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): parity is retained by signed displacement, whereas the magnitude can span an entire interval of values. This is a one-layer model, not the actual consecutive-prime difference triangle.
* [Discrepancy height register](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70384-L70393): a small signed boundary is compatible with large interior amplitude.
* [Minimum covering counterexample](https://github.com/eliottcassidy2000/math/blob/f41af37b21ba02f3bc28e442ecaeef98365bd655/02-court/active/CASE-convergent-not-covering-min.md): a nominal scale is not an information certificate until the unobserved fiber is priced.
* [Hadamard's arithmetic ballot-phase Hellinger bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798673499471679) and [Kaczynski's jump overlap density](https://github.com/eliottcassidy2000/each-problem/commit/e11a718bde76adb907da8f647cc23fa96030538a) distinguish weak local reads from whole-interval geometric scale. The exact minimax variation estimate here applies to a finite bounded tape; the actual dense jump geometry requires more than its signed section means.

The new exact width is an observer obstruction, not a proof of Gilbreath, Hardy, or Collatz. A useful next question is how additional physical constraints (prime adjacency, actual Collatz itinerary, fixed toral phase) narrow the full parity fiber.

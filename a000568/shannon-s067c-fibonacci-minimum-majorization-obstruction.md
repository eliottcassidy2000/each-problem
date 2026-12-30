# S67c: the Fibonacci product minimum is not a spectral majorization theorem

Source [S67c](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a). Distinguish Q_t=|sum_{s∈S}ζ^(st)|²=1/4+y_t² from y_t² alone. The archive's Fibonacci minimum is a product conjecture; its presumed proof via majorization fails.

## Infinite exact obstruction

For odd n=2m+1, S={1,...,m}, and 1≤t≤m,
    y_t = (1/2)cot(πt/(2n)) if t odd,
    y_t = −(1/2)tan(πt/(2n)) if t even.
This follows by summing sines: numerator cos(πt/n)−cos(πt). The smallest |y_t| is at t=2 for m≥2 and is ≥π/(2n). Reverse only the step 1 (so S'={−1,2,...,m}), giving y'_t=y_t−2sin(2πt/n).

Choose θ0∈(0,π/4) with sin²θ0=(2−√2)/8. Then (1/2)cotθ0−2sin4θ0=0: cancellation reduces to 16 sin²θ0 cos2θ0=1. Write α=2θ0/π∈(0,1/2); α is irrational because 2cos2θ0=1+√2/2 is not an algebraic integer (its quadratic norm is 1/2), while a rational angle yields a sum of roots of unity. On a fixed small interval about α the differentiable function f(x)=(1/2)cot(πx/2)−2sin(2πx) has derivative bounded by some finite M and f(α)=0. For odd n the values (nα−1)/2 mod 1 are uniformly distributed, being an irrational rotation. Consequently a positive proportion of odd n have an odd t with |t−αn|<ε for any fixed 0<ε<min(1,π/(2M)). For sufficiently large such n, 1≤t≤m, and |y'_t|≤Mε/n<π/(2n)≤min|y_t|. The total sum of Q_t is constant by Parseval, so the sum of the largest m−1 values of Q' strictly exceeds that of Q. Thus the interval spectrum does not majorize all skew sets, even at infinitely many odd orders, already after a single step reversal. No prime-distribution claim is needed.

At prime n=11 the same obstruction occurs directly at t=5: interval minimum |y|=(1/2)tan(π/11)>0.14; reversed |(1/2)cot(5π/22)−2sin(π/11)|<0.02 (rational Taylor enclosures with 3.14159<π<3.14160 already suffice). Consequently even a prime order violates the proposed majorization proof.

## Exact product census (not a general extremum proof)

For a skew connection set S, A is its integral circulant adjacency matrix; I+A A^T has constant-mode eigenvalue 1+m² and each conjugate pair has eigenvalue 1+Q_t. Compute its determinant by fraction-free Bareiss, hence product P=sqrt(det/(1+m²)) exactly. Enumerate all masks modulo nonzero multiplier orbits; generate each orbit explicitly. Results:
[
  {
    "p": 7,
    "orbits": 2,
    "min": "13",
    "interval": "13",
    "win": 6
  },
  {
    "p": 11,
    "orbits": 4,
    "min": "89",
    "interval": "89",
    "win": 10
  },
  {
    "p": 13,
    "orbits": 6,
    "min": "233",
    "interval": "233",
    "win": 12
  },
  {
    "p": 17,
    "orbits": 16,
    "min": "1597",
    "interval": "1597",
    "win": 16
  },
  {
    "p": 19,
    "orbits": 30,
    "min": "4181",
    "interval": "4181",
    "win": 18
  },
  {
    "p": 23,
    "orbits": 94,
    "min": "28657",
    "interval": "28657",
    "win": 22
  },
  {
    "p": 29,
    "orbits": 586,
    "min": "514229",
    "interval": "514229",
    "win": 28
  },
  {
    "p": 31,
    "orbits": 1096,
    "min": "1346269",
    "interval": "1346269",
    "win": 30
  }
]
All minimizing masks at each of these primes form the multiplier orbit of the interval (p−1 choices); thus the product conjecture survives despite false majorization. The exact integer determinants prove these finite statements. The earlier numerical archive's claim H/mean tends to ~2.44 is already superseded by the Divoux–Wang asymptotic cosh(1)/cos(1) discussed in [prior transfer](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6). Jensen proves flat spectral maximal product only when flat is attainable e.g. Paley p≡3 mod4; it does not make the interval minimum. Neither product ordering nor energy ordering is established as a Hamilton path ordering.

Three archive mechanisms: [finite direction alias](https://github.com/eliottcassidy2000/math/blob/9ac3b78f9253edc30d47e32238b652bea34e5487/research/grassmann_five_direction_first_four_moment_alias_partition_gain_20261214.md), [mixed three-sheet cost](https://github.com/eliottcassidy2000/math/blob/e1642a6dd7aba3a68e06b068203989611121a0fd/research/mixed_prime_quarter_cost_three_axis_trade_20261214.md), and [rooted finite edit band](https://github.com/eliottcassidy2000/math/commit/fff751e1102415aa82fbe95088f77a90bbc9b291): the relevant extremal ledger is not a single unmarked aggregate. This supports the earlier physical backward-seam compiler and Cauchy's marked quotient voltage, but establishes no Hamilton extremality or Chan–Pak coverage.
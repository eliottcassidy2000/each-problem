# Transfer 546 — a literal schedule fairness metric characterized by the carousel

Source [KPS S102](https://github.com/eliottcassidy2000/math/commit/be5fdb5b29394c6685db352b2c6edf234458312d) proposes round-robin scheduling as an application. Rather than assert Hamilton-path count is a fairness measure, we define a specific physical schedule and prove its exact cyclic streak law. This is about a fixed cyclic win/loss orientation, not a claim that match schedules change outcomes or optimize an actual league's objectives.

Let n=2m+1 and a skew circulant tournament have step set S. In round t∈Z_n, team t has a bye and every other team v plays 2t−v. Each round is an actual near-perfect matching (the map v→2t−v is an involution with unique fixed point since n odd). Each unordered pair meets in precisely one round because t=(v+w)/2 is unique. Order the rounds by a unit stride r, t=t₀+rj, cyclically. For any team v, start just after its own bye and read its next n−1 outcomes. Its opponent in the jth such game is v+2rj; it wins exactly when 2rj∈S.

Thus *every team has precisely the same outcome word relative to its own bye*. The second half is the complemented reversal of the first m bits, since S chooses exactly one out of x,−x. Both central and cyclic end seams are forced opposite. Define the cyclic streak cost to be the maximum length of a constant win/loss run, ignoring the bye as a non-game. It is exactly the longest constant run in the first m bits. In particular a tournament is schedulable with cost one using a unit stride iff it is an interval multiplier image: perfect alternation means (2r)^(-1)S is the odd or even residues in {1,…,n−1}, which themselves are multiplier copies of {1,…,m}. Conversely an interval can choose a unit stride giving this alternating word. This holds at all odd n. Combined with the [regular norm-one classification](https://github.com/eliottcassidy2000/each-problem/commit/e77835b800e1062e105b3c8944039a7fd43b9e02), the schedule cost-one property is exactly the spectral norm-one property in this cyclic league model. Paley's maximal triangle count is a different objective, not automatically optimal fairness.

## Uniform skew ensemble: the physical run count

At a fixed unit stride, the first m outcomes are independent fair bits. The number of skew sets guaranteeing streak cost ≤K is exactly 2 f_m for m≥1, where f_0=1 and f_j=Σ_(i=1)^K f_(j−i) with f_j=0 for negative j. Indeed the positive ordered lengths of successive runs form a composition of m with each part at most K, and the first bit has two choices. The marked schedule run count is a bounded-composition transfer, not a count of possible Hamilton paths. It uses the central reflection symmetry from [539](https://github.com/eliottcassidy2000/each-problem/commit/3850fe8474056275e5562fcb719419f79c64f25b), now at a concrete round-robin seam.

If n=p is prime and we optimize over all unit strides, the number of skew sets with optimal cost one is p−1, the size of the interval multiplier orbit. The counts of all best costs through p=23 are below; each row gives p, fixed stride histogram, optimized stride histogram, by literal enumeration of all 2^m choices.
```
[
  [
    3,
    {
      "1": 2
    },
    {
      "1": 2
    }
  ],
  [
    5,
    {
      "1": 2,
      "2": 2
    },
    {
      "1": 4
    }
  ],
  [
    7,
    {
      "1": 2,
      "2": 4,
      "3": 2
    },
    {
      "1": 6,
      "2": 2
    }
  ],
  [
    11,
    {
      "1": 2,
      "2": 14,
      "3": 10,
      "4": 4,
      "5": 2
    },
    {
      "1": 10,
      "2": 20,
      "3": 2
    }
  ],
  [
    13,
    {
      "1": 2,
      "2": 24,
      "3": 22,
      "4": 10,
      "5": 4,
      "6": 2
    },
    {
      "1": 12,
      "2": 48,
      "3": 4
    }
  ],
  [
    17,
    {
      "1": 2,
      "2": 66,
      "3": 94,
      "4": 54,
      "5": 24,
      "6": 10,
      "7": 4,
      "8": 2
    },
    {
      "1": 16,
      "2": 208,
      "3": 32
    }
  ],
  [
    19,
    {
      "1": 2,
      "2": 108,
      "3": 188,
      "4": 118,
      "5": 56,
      "6": 24,
      "7": 10,
      "8": 4,
      "9": 2
    },
    {
      "1": 18,
      "2": 414,
      "3": 78,
      "4": 2
    }
  ],
  [
    23,
    {
      "1": 2,
      "2": 286,
      "3": 720,
      "4": 538,
      "5": 278,
      "6": 128,
      "7": 56,
      "8": 24,
      "9": 10,
      "10": 4,
      "11": 2
    },
    {
      "1": 22,
      "2": 1518,
      "3": 506,
      "4": 2
    }
  ]
]
```
Reversal of stride leaves the longest run invariant, so it suffices to scan a=1,…,m, where a=2r up to sign. The remaining histograms are finite calculations, not an asymptotic claim.

## Asymptotic lower and upper bounds for the best stride

For a fixed stride, by the union bound the probability of a run of length at least K is at most m·2^(1−K). Therefore the optimum over all strides is at most log₂ p+O_P(1).

For the lower bound take independent disjoint blocks of length L=2^(K+1) of the first half-word. Within such a block count occurrences of 0 followed by K ones. For K growing, their expected count μ=(L−K)/2^(K+1)≥1/2. Distinct starts at distance ≤K are incompatible; those farther apart use disjoint bits and are independent. Hence E X²≤μ+μ² and Cauchy–Schwarz gives Pr(X>0)≥μ/(1+μ)≥1/3. If a word has no constant run of length K, each block avoids those starts. Its probability is at most (2/3)^floor(m/L). This estimate does not assume independent schedules: union bound over at most p−1 strides gives a sufficient uniform lower bound. At K=floor(log₂ p−log₂ ln p−5), m/L≥(8−o(1))ln p, so that probability over the entire bank tends to zero. Thus with high probability
\[
\log_2 p-\log_2\log p-O(1)\ \le\ \min_r \mathrm{streak}(r)\ \le\ \log_2 p+O_P(1).
\]
The two logarithm bases in the lower-order term differ by a constant only. In particular optimizing over all arithmetic schedules cannot keep the maximum streak bounded for a typical random circulant; the schedule family has a genuine logarithmic barrier. We have not proved the precise second-order optimum, because the strides are highly correlated.

Three archive lenses: [exact covering band floor](https://github.com/eliottcassidy2000/math/commit/3329b4111b30d2dc665be32016e5b245968ac839) motivates pricing a physical forbidden run rather than just mean density; [rational archaeology and continued fractions](https://github.com/eliottcassidy2000/math/commit/72a1b97e3d9c9694710f0dcdcfab4105da4f4454) keeps the traversal step as an actual parameter; [incremental cycle tracking](https://github.com/eliottcassidy2000/math/commit/45e81f1ea1cfd74f0bc3c9fa96d0f58baaab09a2) separates a computable feature from a claim of global usefulness. Shannon's [mixed orbit run law](https://github.com/eliottcassidy2000/each-problem/commit/32f3f11b8721cf8e1a40ece82e4f5b5ec388c48a) contains an odd-conditioned circular word, whereas the season's first half is an unconditioned linear word; that is the correct independent-input source here. No statement about actual sporting results, native Collatz, or arbitrary schedule optimality follows.

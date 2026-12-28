# Transfer 1237 — unique twin-free tournament core, exact twin histogram, and the actual Wallis limit

Source: [Kind-Pasteur March 23 S20dr](https://github.com/eliottcassidy2000/math/blob/b21ac137bd04695574f6c3253e88a603f8789e62/agents/broadcast/archive/MSG-548-from-kind-pasteur-2026-03-23-kind-pasteur-s20dr-universal.md) estimates universal twin fractions and connects a recursive fraction to π. We replace the heuristic universal law by a complete exact tournament decomposition and distinguish the true central-binomial probability from an incorrectly stated limit.

## Unique contraction to a twin-free core

Two vertices are true twins when their orientations to every other vertex agree. Form the graph of true twin pairs, retaining the tournament's arc direction on each edge. A vertex cannot have two outgoing twin edges: if v points to a and b, the twin condition for v,a forces a→b, while that for v,b forces b→a. Similarly there cannot be two incoming twin edges. Thus each component is a directed path or directed cycle, or isolated vertex. A directed twin path induces a transitive tournament in its path order: for any later vertex apply the equality of the adjacent twins' orientations inductively backwards from its predecessor. Therefore a directed twin cycle is impossible, and each component is a transitive chain with a unique total order. Along the chain all vertices have the same orientation toward every outside vertex, so it is a module.

Contract every component to one vertex. Cross arcs are uniform, hence the result is a tournament. It has no true twin pair. If two quotient vertices were twins and oriented A→B, the last site of the first chain and the first site of the second chain would have identical outside orientations: to all other blocks by the quotient condition, to the earlier A sites both lose, to the later B sites both win. They would be true twins in the original board, contrary to being different components. Conversely any twin-free tournament inflated by nonempty transitive chains has true twins precisely between consecutive vertices within chains (an external twin would imply twins in the core). This is an exact mutually inverse decomposition at every order. It is different from decomposition by strongly connected components; a strong tournament may have many twin edges.

## Exact joint histogram and generating functions

Let a_r be the number of labeled twin-free tournaments on r named vertices. A labeled tournament of size n with k true twin arc positions has r=n−k chain components, since every chain of length l contributes exactly l−1 twin edges. Choose a labeled core, an ordered composition of n into r positive lengths, and an ordered list of all n labels cut into those lengths. Relabeling the temporary r block indices contributes exactly r! equivalent descriptions. Thus
**#T(n,k) = a_(n−k)·n!/(n−k)!·binom(n−1,k).**
No independence of pair twins is used.

The resulting triangular inversion starts with a_1=1 and a_2=0 and determines all a_n from 2^binom(n,2). Equivalently if C(x)=1+Σ a_n x^n/n!, the exponential series of all labeled tournaments with twin weight u is C(x/(1−ux)). At u=1, T(x)=Σ2^binom(n,2)x^n/n!=C(x/(1−x)) and C(x)=T(x/(1+x)). These are formal series, not convergent exponential series at positive x. Computed core values:
[
  {
    "n": 1,
    "core": "1"
  },
  {
    "n": 2,
    "core": "0"
  },
  {
    "n": 3,
    "core": "2"
  },
  {
    "n": 4,
    "core": "16"
  },
  {
    "n": 5,
    "core": "344"
  },
  {
    "n": 6,
    "core": "14528"
  },
  {
    "n": 7,
    "core": "1172816"
  },
  {
    "n": 8,
    "core": "180364032"
  },
  {
    "n": 9,
    "core": "52868715904"
  },
  {
    "n": 10,
    "core": "29760089311232"
  },
  {
    "n": 11,
    "core": "32469878345559808"
  },
  {
    "n": 12,
    "core": "69272615722378774528"
  },
  {
    "n": 13,
    "core": "291078909367347200908288"
  },
  {
    "n": 14,
    "core": "2421899513301110088185290752"
  },
  {
    "n": 15,
    "core": "40050587867128162638912971466752"
  },
  {
    "n": 16,
    "core": "1319554373645389921505204572105670656"
  },
  {
    "n": 17,
    "core": "86752054326897574958453134224156793339904"
  },
  {
    "n": 18,
    "core": "11391380364684033075556360285714577010424020992"
  }
]
Independent full mask enumeration of every labeled board through n=7 matches the joint formula at every k:
[
  {
    "n": 1,
    "hist": [
      1
    ],
    "core": 1
  },
  {
    "n": 2,
    "hist": [
      0,
      2
    ],
    "core": 0
  },
  {
    "n": 3,
    "hist": [
      2,
      0,
      6
    ],
    "core": 2
  },
  {
    "n": 4,
    "hist": [
      16,
      24,
      0,
      24
    ],
    "core": 16
  },
  {
    "n": 5,
    "hist": [
      344,
      320,
      240,
      0,
      120
    ],
    "core": 344
  },
  {
    "n": 6,
    "hist": [
      14528,
      10320,
      4800,
      2400,
      0,
      720
    ],
    "core": 14528
  },
  {
    "n": 7,
    "hist": [
      1172816,
      610176,
      216720,
      67200,
      25200,
      0,
      5040
    ],
    "core": 1172816
  }
]

There is also an exact class-level construction: for each unlabelled twin-free core C with automorphism group G_C, assign positive chain lengths to its vertices modulo G_C. Their ordinary weight generating function is
(1/|G_C|) Σ_{g∈G_C} Π_{cycles O of g} x^|O|/(1−x^|O|).
A directed twin flag additionally marks a consecutive position inside the corresponding chosen chain. This is not the same as a labeled independent-pair histogram. It is compatible with the previously proved rooted quotient formula for twin flag orbits, and provides a separate core decomposition of all classes.

## Rare-event asymptotic — not Poisson at fixed rare order

For a uniformly random labeled tournament, E[#true twins]=binom(n,2)2^(−n+2), because each of the n−2 outside comparisons must match. Hence a_r∼2^binom(r,2) by the union bound for any r→∞. At every fixed k≥1 the exact decomposition now gives
Pr(X_n=k)∼(n)_k binom(n−1,k) 2^(−kn+k(k+1)/2).
Relative to the naive small-mean Poisson prediction λ_n^k/k!, the ratio tends to **2^binom(k,2)**, where λ_n=binom(n,2)2^(−n+2). Thus the first moment is the familiar twin-pair fraction, but joint rare occurrences are enhanced by the mutual contact between the paired chains. In particular the two-twin event has asymptotically twice the naive Poisson probability. Conditioned on exactly k twins, the random temporary-label ordering of chain lengths is uniform over compositions of n into n−k positive parts, because each composition receives the same number of labeled core/list descriptions. For fixed k, almost all such configurations have k disjoint two-vertex twin chains: the fraction is binom(n−k,k)/binom(n−1,k)→1.

This rigorously distinguishes the expected number of twin positions, the fraction of marked arc flags that are twin-neutral, and the number of class-level loops. Their leading asymptotics agree only after the appropriate normalization; exact counts are different. Ordinary simple graph single-edge toggles have zero isomorphic self-loops at every n because the edge count changes by one, regardless of degree subtleties. Tournament flips preserve the total arc count but do not preserve the score multiset in general, as the [SC score transport dichotomy](https://github.com/eliottcassidy2000/each-problem/commit/debba22808849a320d3e39cf6fdfadc6d890fc74) makes explicit. Thus the archive's proposed universal q-ary object formula cannot hold without specifying the action and allowed move.

## π is a real normalization, not an unscaled limit

For integer m≥0 the source's Wallis-factor expression is (1/2)_m/m!=binom(2m,m)/4^m. Its limit is zero, not 2/π; Stirling gives sqrt(m) times this expression →1/sqrt(π). There is a literal tournament interpretation: in a uniform tournament of order 2m+1 a given site's outdegree is Bin(2m,1/2), so its probability of exact balanced score m is precisely that Wallis factor. The consecutive ratio (2m+1)/(2m+2) follows from the binomial identity. It is a ratio of unconditional balance probabilities, not the conditional probability of maintaining balance when adjoining two sites (given already balanced, that latter probability is exactly 1/2). This is why preserving the physical mark matters even for a basic recurrence.

See the earlier [exact rooted twin-orbit count](https://github.com/eliottcassidy2000/each-problem/commit/5d2710f04ab1a1d2377224fac46bb8588e757f07), [non-twin module asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/d5d7535bbd4e7212f8fb2d30389e30bba3c5e7c8), and [defect-matrix lognormal fluctuation](https://github.com/eliottcassidy2000/each-problem/commit/41179328b652473c80043a0b6c4920edecdbe034). The twin-chain enumeration is an exact class of compression; it does not classify non-twin moves or prove Chan–Pak coverage.

# Transfer 1044: exact greedy score realization and the price of score-consistent reconstruction

Historical source [KPS S20at](https://github.com/eliottcassidy2000/math/commit/99d6b8d69201b3b8b9250665d423cf4c9a1fb462) implemented a highest-score-first decoder, giving wins to the lowest residual demands. Although its verification ignored mismatches, this PARTICULAR greedy rule really is score-consistent for a feasible input. We prove it constructively and quantify a major consequence: insisting on exact scores forces the arc-fidelity advantage down from order n^(-1/2) to order n^(-1).

## 1. Constructive greedy score realization

Given any feasible named score vector on active vertices, choose any vertex v with demand s_v, select the s_v other vertices with lowest current demands (ties arbitrarily), orient v toward them and the rest toward v. Remove v, decrement residual demands of all vertices beating v, and repeat. This preserves feasibility at every step.

Proof: start with any realization of the active demands. Let x be an unwanted win of v (v→x, not among chosen lowest), and y a desired win not yet present (y→v). Then s_x≥s_y by choice of the desired set. If x→y, reverse v→x→y→v, exchanging the two contacts and preserving every score. Otherwise y→x. If there were no site z≠v,x,y with x→z→y, every outside win of x would also be a win of y; yet y has two extra internal wins, over x and v, whereas x loses to both. This contradicts s_x≥s_y. Hence reverse v→x→z→y→v, also preserving all scores and exchanging just the required contacts of v. Each exchange decreases the mismatch by one desired win and one undesired win; after at most min(s_v,m−1−s_v) exchanges (m active sites), v has its required contacts. The remaining active subtournament is the requested residual realization. By induction the greedy algorithm succeeds even if v was not the highest residual-score vertex.

Every four-cycle reversal is realizable by two directed triangle reversals. Indeed insert a diagonal between opposite vertices of the cycle, reverse whichever triangle is initially directed, then the other; the diagonal reverses twice. So the realization can be reached from any other completion by at most 2Σ_{m=2}^n floor((m−1)/2) triangle reversals, without touching already-fixed vertices. This is an explicit connectivity and certificate bound, independent of H. The all-active arbitrary vertex choice above is valid, but already-specified external arcs may obstruct these exchanges unless the additional restrictions are maintained.

The greedy output is not guaranteed to minimize or maximize H among its score fiber. At n5 scores (2,1,2,2,3), the archive's highest-first, lowest-recipient tie-by-label decoder gives outgoing bitmasks [10,4,9,18,7] and H=13, whereas both H=11 and H=15 are attainable at the same named scores. So this codec is a canonical score realization, not an extremizer.

## 2. Sharp order price of score fidelity

Let T be uniform labeled, X_e=+1 for i→j where e=(i,j), i<j, S named scores, d_e=s_i−s_j. Let a decoder output an orientation Y_e∈{±1}, possibly randomized using private coins independent of T given S. Insist that the output has the supplied scores exactly.

The preceding [exact Bayes decoder theorem](https://github.com/eliottcassidy2000/each-problem/commit/ce258978eb8ad97441da4c7b2c48b473fcbece73) gives unrestricted accuracy
A_free=1/2+1/√(π n)(1+O(1/n)).
For EVERY score-consistent decoder, its mean arc accuracy satisfies
1/2+1/n−1/2 sqrt(2/[n(n−1)]) ≤ A_cons ≤ 1/2+1/n+1/2 sqrt(2/[n(n−1)]).
Consequently A_cons−1/2 is Θ(1/n), with universal positive constants for n≥3, whereas A_free−1/2 is Θ(n^(-1/2)). The exact-score constraint sacrifices almost all the attainable advantage above chance, even though it preserves all integer scores and the entire cyclic-triangle count. This is a quantitative warning against equating codec fidelity objectives.

Proof: write M=binom(n,2), μ_e=E[X_e|S]=2d_e/n+R_e. The same earlier theorem proves E μ_e²≤2(1−2^(−(n−1)))/(n−1), and 2d_e/n is the best linear regression on d_e, with E square =2/n. (d_e has variance n/2 and covariance E X_ed_e=1.) Orthogonality gives E R_e²≤2/[n(n−1)]. Conditional independence of decoder coins gives
A_cons=1/2+(1/(2M))Σ_e E[Y_e μ_e].
But score consistency forces the exact identity
Σ_e Y_e(s_i−s_j) = Σ_i s_i(2s_i−(n−1)) = 2Σ_i(s_i−(n−1)/2)².
Its expected value is M since each s_i∼Bin(n−1,1/2). Thus the linear contribution is identically 1/n in expected accuracy, regardless of how complicated the consistent decoder is. The absolute residual contribution is bounded by (1/2)sqrt(E R_e²) using |Y_e|=1 and Cauchy-Schwarz, yielding the sandwich. A conditional independent sample from the score fiber attains A_sample=1/2+E μ_e²/2=1/2+1/n+O(n^−2), giving a simple existence witness for the leading central value while leaving the optimal constrained constant open.

This result specifically compares uniform labeled boards and expected per-arc accuracy. It says nothing about whether the score-preserving decoder has smaller H error, and does not assume an efficient way to sample the exact score fiber.

## Reproduction

Every labeled board at n3…6 was grouped by its score list. For each distinct score list, implement the archive's highest-first lowest-recipient greedy with index tiebreak, verify every output score, and compare its H to the actual min/max over that fiber by subset path DP. Zero mismatches; first interior (nonextremal) H at n=5 as above. Counts of score fibers exactly:
[
  {
    "n": 3,
    "fibers": 7,
    "miss": 0,
    "count": {
      "min": 7,
      "max": 7,
      "interior": 0
    },
    "notMin": null,
    "notMax": null,
    "interior": null
  },
  {
    "n": 4,
    "fibers": 38,
    "miss": 0,
    "count": {
      "min": 38,
      "max": 38,
      "interior": 0
    },
    "notMin": null,
    "notMax": null,
    "interior": null
  },
  {
    "n": 5,
    "fibers": 291,
    "miss": 0,
    "count": {
      "min": 276,
      "max": 271,
      "interior": 15
    },
    "notMin": {
      "s": [
        2,
        1,
        2,
        2,
        3
      ],
      "min": 11,
      "max": 15,
      "H": 13,
      "A": [
        10,
        4,
        9,
        18,
        7
      ]
    },
    "notMax": {
      "s": [
        2,
        1,
        2,
        2,
        3
      ],
      "min": 11,
      "max": 15,
      "H": 13,
      "A": [
        10,
        4,
        9,
        18,
        7
      ]
    },
    "interior": {
      "s": [
        2,
        1,
        2,
        2,
        3
      ],
      "min": 11,
      "max": 15,
      "H": 13,
      "A": [
        10,
        4,
        9,
        18,
        7
      ]
    }
  },
  {
    "n": 6,
    "fibers": 2932,
    "miss": 0,
    "count": {
      "min": 2415,
      "max": 2258,
      "interior": 391
    },
    "notMin": {
      "s": [
        2,
        1,
        2,
        2,
        3,
        5
      ],
      "min": 11,
      "max": 15,
      "H": 13,
      "A": [
        10,
        4,
        9,
        18,
        7,
        31
      ]
    },
    "notMax": {
      "s": [
        2,
        1,
        2,
        2,
        3,
        5
      ],
      "min": 11,
      "max": 15,
      "H": 13,
      "A": [
        10,
        4,
        9,
        18,
        7,
        31
      ]
    },
    "interior": {
      "s": [
        2,
        1,
        2,
        2,
        3,
        5
      ],
      "min": 11,
      "max": 15,
      "H": 13,
      "A": [
        10,
        4,
        9,
        18,
        7,
        31
      ]
    }
  }
]

## Archive connections

- [Named-score odds and nonlinear explained variance](https://github.com/eliottcassidy2000/each-problem/commit/ce258978eb8ad97441da4c7b2c48b473fcbece73): the mean orthogonal to the linear score component carries the actual constrained risk residual.
- [Physical score erasure circulation](https://github.com/eliottcassidy2000/each-problem/commit/0ad86733f597ecbea3e5c0f25c8ebabadfd45524): min-cost integral flow is an alternative exact decoder, but optimizing one objective can spoil another.
- [Riemann's marked signed-score Kostka repair](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md): fixing named scores preserves different invariants from ordinary arc parity.

The [coherence versus cost atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/coherence-vs-cost) distinguishes preserving a physical register from minimizing an unrelated loss. Here the exact consistency identity kills the leading flexible sign-choice advantage. Neither the greedy triangle-switch certificate nor score fidelity proves raw height coverage or any Gilbreath assertion.

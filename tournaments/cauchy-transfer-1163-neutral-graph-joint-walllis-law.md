# Joint score-neutral marks: gradient orientations, Wallis constants and universal bipartite realization

Transfer 1163 from [Opus S198](https://github.com/eliottcassidy2000/math/commit/423aa57e90f4d7c044c711750e93501f13f0b694), the hidden-circle and election-tie analogy. This replaces informal independence claims with an exact joint event law for arbitrary named neutral arcs, extending the single-pair Wallis probability and [earlier variance asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/05e4c9d595007c7bdea9a01a1d8d8d0010dc505b).

Let T be a fair labeled n-tournament. For a fixed simple undirected graph F on h named vertices, let E_F be the event that every F edge is a score-neutral single reversal (each tested on the original board, not performed jointly). A directed arc u→v is neutral exactly when d_u=d_v+1. Thus the event imposes an integer height gradient, not independent pair ties.

Define g(F) to be the number of integer-valued functions on V(F) vanishing at one specified root in each connected component, with |height(u)−height(v)|=1 on each F edge. These count exactly the orientations of F induced by an integer height gradient (arcs downwards), because each such orientation determines the relative heights uniquely. In particular forests have g(F)=2^|E(F)|, odd cycles have g=0, and C_(2r) has g=C(2r,r). F is bipartite iff g(F)>0.

For a fixed internal tournament on those h vertices, let t_v be its internal score. If its F orientation does not admit the gradient, contribution is zero. Otherwise choose the unique normalized gradient z_v. The outside wins X_v are mutually independent Bin(l,1/2), l=n-h, since their edge sets to spectators are disjoint. For each component C, E_F requires X_v=a_C+z_v-t_v. Hence exact finite formula:

Pr(E_F)=2^(-binom(h,2)) sum_{valid internal T_h} product_{components C} sum_a product_{v in C} 2^(-l) binom(l,a+z_v-t_v),

with out-of-range binomial zero. No independence assumption on the original marked score events.

## All fixed patterns: Gaussian normalization times a cycle-gradient factor

Let the component sizes be s_1,...,s_c. As n→infinity with F fixed,

**Pr(E_F) ~ [g(F)/2^|E(F)|] (2/(pi n))^((h-c)/2) / sqrt(product s_i)**

whenever g(F)>0; otherwise it is identically zero. Proof: for any fixed shifts delta_v, the binomial local CLT and its Gaussian tail bound yield sum_a product_v b_l(a+delta_v) ~ (2/(pi l))^((s−1)/2)/sqrt(s) for a component of size s. Uniformity is automatic for the finite bank of internal orientations. The fraction of valid internal boards is g(F)/2^|E(F)|, since unmarked edges are unconstrained there. Substitute l=n-h. A two-edge wedge gives 2/(pi sqrt(3)n), and a two-edge matching gives 1/(pi n), recovering the differing contributions to the physical Wallis fluctuation. A named even cycle contributes an extra central-binomial orientation factor; for a square that factor is 6/16.

## Exact disjoint-pair covariance, including its sign

For disjoint pairs let k=n-4, p_j=4^(-k) C(2k,k+j). Across their four between-pair edges, the two score differences are U+V and U−V, with U,V independent differences of fair Bernoulli bits. The joint probability is (p_0²+2p_1²+p_0 p_2)/4. The marginal is (3p_0+4p_1+p_2)/8. Using p_1/p_0=k/(k+1) and p_2/p_0=k(k−1)/[(k+1)(k+2)] (zero at k=0,1), the exact covariance is

p_0² [7−8k(k+1)] / [16(k+1)²(k+2)²].

It is positive at n=4, strictly negative for every n>=5, and asymptotic to -1/(2pi k³). This sharpens the earlier O(n^-3) disjoint term; despite leading-order factorization, disjoint named neutral events are not independent.

## A universal induced neutral-pattern realization

The marked neutral graph of any tournament is bipartite, coloring each vertex by score parity. Conversely, every bipartite graph F on h sites occurs as the **induced** neutral graph on h marked vertices of some tournament of order 2h. Take any bipartition X,Y, desire degree t+1 on X and t on Y. Internally orient precisely the desired X–Y edges downwards X→Y, other cross edges Y→X, and within sides arbitrarily. Then t=h−1 works: each vertex requires between 0 and h extra wins to attain its desired score; assign these arbitrarily against h spectator vertices, independently for each marked vertex. Orient among spectators arbitrarily. Between same-side vertices degrees tie and no neutral arc is possible; cross-side arcs are neutral exactly when oriented X→Y. Thus every induced bipartite pattern is realized, and no nonbipartite one can ever occur. This is a concrete universal graph carrier for the score-preserving flip positions, not a claim about the connected score fiber or Chan-Pak.

## Integer replay

Sum the finite formula via exact binomial counts, with denominator 2^(binom(h,2)+h(n-h)). The internal valid count is additionally reported. All entries below are exact; no probability simulations.

```json
[
  {
    "name": "edge",
    "n": 4,
    "num": "12",
    "den": "32",
    "validInternal": 2
  },
  {
    "name": "edge",
    "n": 7,
    "num": "504",
    "den": "2048",
    "validInternal": 2
  },
  {
    "name": "edge",
    "n": 10,
    "num": "25740",
    "den": "131072",
    "validInternal": 2
  },
  {
    "name": "edge",
    "n": 20,
    "num": "18150270600",
    "den": "137438953472",
    "validInternal": 2
  },
  {
    "name": "wedge",
    "n": 4,
    "num": "8",
    "den": "64",
    "validInternal": 8
  },
  {
    "name": "wedge",
    "n": 7,
    "num": "2020",
    "den": "32768",
    "validInternal": 8
  },
  {
    "name": "wedge",
    "n": 10,
    "num": "686816",
    "den": "16777216",
    "validInternal": 8
  },
  {
    "name": "wedge",
    "n": 20,
    "num": "348648492628368",
    "den": "18014398509481984",
    "validInternal": 8
  },
  {
    "name": "matching",
    "n": 4,
    "num": "16",
    "den": "64",
    "validInternal": 64
  },
  {
    "name": "matching",
    "n": 7,
    "num": "15520",
    "den": "262144",
    "validInternal": 64
  },
  {
    "name": "matching",
    "n": 10,
    "num": "41050944",
    "den": "1073741824",
    "validInternal": 64
  },
  {
    "name": "matching",
    "n": 20,
    "num": "20556043542381326400",
    "den": "1180591620717411303424",
    "validInternal": 64
  },
  {
    "name": "square",
    "n": 4,
    "num": "0",
    "den": "64",
    "validInternal": 24
  },
  {
    "name": "square",
    "n": 7,
    "num": "2016",
    "den": "262144",
    "validInternal": 24
  },
  {
    "name": "square",
    "n": 10,
    "num": "4300992",
    "den": "1073741824",
    "validInternal": 24
  },
  {
    "name": "square",
    "n": 20,
    "num": "1448536987654569984",
    "den": "1180591620717411303424",
    "validInternal": 24
  },
  {
    "name": "triangle",
    "n": 4,
    "num": "0",
    "den": "64",
    "validInternal": 0
  },
  {
    "name": "triangle",
    "n": 7,
    "num": "0",
    "den": "32768",
    "validInternal": 0
  },
  {
    "name": "triangle",
    "n": 10,
    "num": "0",
    "den": "16777216",
    "validInternal": 0
  },
  {
    "name": "triangle",
    "n": 20,
    "num": "0",
    "den": "18014398509481984",
    "validInternal": 0
  },
  {
    "name": "star",
    "n": 4,
    "num": "0",
    "den": "64",
    "validInternal": 64
  },
  {
    "name": "star",
    "n": 7,
    "num": "4080",
    "den": "262144",
    "validInternal": 64
  },
  {
    "name": "star",
    "n": 10,
    "num": "9429336",
    "den": "1073741824",
    "validInternal": 64
  },
  {
    "name": "star",
    "n": 20,
    "num": "3509288098626804672",
    "den": "1180591620717411303424",
    "validInternal": 64
  }
]
```

Finite realizability can fail despite a positive asymptotic constant (square and star at n=4); the spectator realization supplies an explicit sufficient size. The atlas's joint-switch legality card motivates keeping the named graph before summing orientation weights. The result is not a circle-problem bound or a proof that global score/H inference is lossless.

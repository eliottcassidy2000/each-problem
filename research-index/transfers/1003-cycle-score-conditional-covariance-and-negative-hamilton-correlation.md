# Pass 1003 — odd-cycle shadows have one common residual, opposite to part of Hamilton's

Source [Opus S105](https://github.com/eliottcassidy2000/math/commit/9a119de1ec02ca9c3b9d7a406aa572ad8ccad357), index739/raw740. Its exact decomposition at n5 is valid; n≥6 necessarily includes packing terms and their conditional covariances. We close the requested n6 calculation, give an all-order odd-cycle covariance formula, and identify the joint conditional residual limit for every fixed odd cycle length. The Hamilton residual CLT was independently proposed by [Lagrange](https://app.slack.com/archives/C0CR5PHT4LR/p1798368970587179); we audit and extend it to the cycle observables. All probabilities below are for uniform LABELLED tournaments.

## Exact finite variance decomposition at order six

Let c_k count directed simple cycles modulo rotation, and D count unordered vertex-disjoint pairs of directed triangles. At n=6 the odd-cycle packing identity reads H=1+2(c3+c5)+4D. Given all scores, c3 is fixed. Thus
  E Var(H|d)=4 E Var(c5|d)+16 E Var(D|d)+16 E Cov(c5,D|d).
Direct exact enumeration of all 32,768 labeled tournaments gives
  E Var(c5|d)=32499/39424,
  E Var(D|d)=48921/157696,
  E Cov(c5,D|d)=-22401/157696.
The sum of the three contributions is 59019/9856, exactly the archive's variance. The packing cross-covariance is NEGATIVE, so attributing the residual solely to c5 or adding unsigned variances does not work. No seven-cycle exists at this order.

Replay: enumerate orientations, count c5 by directed DFS starting at the least site of its support; enumerate cyclic triples as bitsets and count unordered disjoint pairs. Group integer moments (class count, sums c5,D,c5²,D²,c5·D) by sorted score tuple. Use total mass weighting and exact rational arithmetic. This is independent of H enumeration, with H given by the odd packing identity.

## Exact all-order covariance of fixed odd-cycle counts

Write (n)_r for falling factorial. In the signed edge Walsh basis the constant term of c_k is (n)_k/(k 2^k). For odd k≥3 every nonconstant surviving support is a union of vertex-disjoint paths of even edge length. A full selected odd cycle cancels on reversing traversal. Any proper subset of a simple cycle's edges is a linear forest. Reversing a selected path block within the circular permutation of contracted blocks cancels its odd-length term and preserves its even-length character. For r selected edges in b even components (r even, r≥2, 1≤b≤r/2), the coefficient magnitude of that signed forest in c_k is exactly
  A_k(r,b)=2^(b−k) binom(n−r−b,k−r−b) (k−r−1)!
when k≥r+b, and zero otherwise. Proof: choose the k−r−b singleton sites, collapse selected paths, arrange the k−r named blocks on a directed cyclic order ((k−r−1)! choices), orient each path either way (2^b); multiply by 2^(−k) from arc probability. The character sign is the product of path traversal signs, independent of the actual orientations of these even blocks.

The number of named undirected forests of that type is
  N_n(r,b)=(n)_(r+b) binom(r/2−1,b−1)/(2^b b!).
Choose ordered even lengths by composition, assign sites in order, divide by two per path reversal and b! for the component order. Thus by orthogonality,
  Cov(c_k,c_l)=Σ_(r even≥2,b≥1) N_n(r,b) A_k(r,b) A_l(r,b)
for any odd k,l≤n, taking zero coefficients on invalid indices. This is exact (including k growing with n), not an approximation from disjoint-cycle counts. It also recovers all entries of S104's c3,c5 covariance matrix, including Var(c5)=45/64 at n5. In particular all such unconditional covariances are nonnegative; conditional ones need not follow the same simple pattern.

## Every fixed odd cycle c_k (k≥5) has the SAME leading score residual

Let W_r denote the sum of signed simple undirected r-edge paths over all supports, r even; its variance N_r=(n)_(r+1)/2. The entire degree-two part of c_k is A_k(2,1) W2, exactly score-measurable via the score-square identity. At fixed odd k≥5 its leading degree-four term is A_k(4,1) W4, where
  A_k(2,1)=2^(1−k)(n−3)_(k−3),
  A_k(4,1)=2^(1−k)(n−5)_(k−5).
All remaining terms have squared norm O_k(n^(2k−6)): for a fixed type (r,b), its squared mass has exponent 2k−r−b. The two-wedge type has r+b=6; higher even degrees have r+b≥7. So the degree-four single path dominates everything not already known from scores, provided its own conditional prediction is negligible. This is now an exact consequence of the [pass1002 path null test and Gram](https://github.com/eliottcassidy2000/each-problem/commit/332bc97fca311c5876c5e813380e7a67c494f514).

In that notation the score-null L=f_triangle·S_au S_vb S_bc summed over all six distinct sites has four-path part exactly (n−5)W4/2. All its other supports have squared norm 9(n)_6/16, by the exact Gram count there. Since E[L|d]=0,
  ||E[W4|d]||₂² ≤ [4/(n−5)²]·9(n)_6/16 = O(n^4).
In contrast Var W4=(n)_5/2~n^5/2. Hence W4 is asymptotically orthogonal to the FULL named score sigma-field, not merely to low-degree score polynomials.

Consequently for every fixed k≥5 odd:
  (c_k−E[c_k|d]) / [A_k(4,1) sqrt(N_4)] = W4/sqrt(N_4)+o_L²(1).
Degree two dominates unconditional variance, and the lower-order remainder cannot change the leading conditional variance. Explicitly
  E Var(c_k|d) ~ 2^(1−2k) n^(2k−5),
  Var(c_k) ~ 2^(1−2k) n^(2k−3),
  n² E Var(c_k|d)/Var(c_k) → 1.
The leading residual correlation of any two fixed lengths k,l≥5 is +1. This is a finite bank limit for lengths held fixed; it says nothing about summing lengths up to n or replacing the full packing function by one count.

## Joint Gaussian residual, and the negative asymptotic Hamilton correlation

Let W_F be the signed fork tree sum, one character on each five-site fork (the product of its disjoint edge-wedge decomposition; direction reversed in either wedge changes no sign). Var W_F=N_4. W2, W4, W_F standardized by their respective sqrt support counts converge jointly to independent standard Gaussians G2,G4,GF. To audit [Lagrange's argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798368970587179): in any mixed moment group the named connected tree copies by union components; every input edge in a nonzero expected product is used at least twice. A component with j copies and e_i edges per copy contains at most 1+Σe_i/2 physical vertices. Normalization charges Σ(e_i+1)/2, so j≥3 loses at least n^-1/2. Singleton groups give zero. Leading two-copy groups must be identical supports (only then every edge used exactly twice), and distinct groups disjoint in vertices. Different tree shapes cannot pair, and identical supports have equal signed character, squaring to one. Counting vertex-disjoint pairings gives precisely the independent Gaussian moments. Tightness and moment determinacy follow from these moment bounds and the Gaussian law; Cramér–Wold covers joint convergence. This is the signed-tree extension of the archived even-path Wick pairing.

The [pass1002 upper estimator](https://github.com/eliottcassidy2000/each-problem/commit/332bc97fca311c5876c5e813380e7a67c494f514) leaves, in L² at scale n^-3/2, exactly the path coefficient −2/n⁴ and fork coefficient −4/n⁴ (the sign of W_F chosen as the product of its two wedges, as above). Because its squared residual and the optimal full-score conditional error both equal (10+o(1))/n³, conditional projection's Pythagorean identity upgrades the explicit score predictor to the actual conditional mean, changing the residual by o_L²(n^-3/2). Thus jointly with the fixed-cycle residual vector,
  n^(3/2) (H−E[H|d])/μ ⇒ −sqrt(2)G4−2sqrt(2)GF,
  sqrt(n)(H/μ−1) ⇒ sqrt(2)G2.
The limits are independent between the first-order score fluctuation and the residual, and all fixed odd cycle residuals normalized above converge jointly to G4. In particular
  Corr(H−E[H|d], c_k−E[c_k|d]) → −1/sqrt(5), each fixed odd k≥5.
This is a genuine counterpoint to the small-n positive cycle residual relation: at sufficiently large n, the residual of any FIXED odd cycle count is negatively correlated with the Hamilton residual. The packing and normalization structure matters. This is not a conditional CLT inside every score fiber; it is a joint population fluctuation theorem, and the signs here follow from the chosen path-character convention.

## Finite replay

For n6..8, enumerate all 56,456,6880 ordinary isotypes by canonical degree-sorted augmentation, weight n!/|Aut| and accumulate directed-cycle DFS moments and Hamilton subset DP. All 22 entries (4+9+9 including transpose entries) of the covariance banks match the exact forest formula; print the finite conditional matrices/correlations to retain the difference between small boards and the asymptotic result:
```json
[
  {
    "n": 6,
    "ks": [
      3,
      5
    ],
    "cycleCov": [
      [
        3.75,
        5.625
      ],
      [
        5.625,
        9.84375
      ]
    ],
    "conditionalCycleCov": [
      [
        0,
        0
      ],
      [
        0,
        0.824345576298701
      ]
    ],
    "conditionalCorrelationH": [
      null,
      0.4863154823246763
    ]
  },
  {
    "n": 7,
    "ks": [
      3,
      5,
      7
    ],
    "cycleCov": [
      [
        6.5625,
        19.6875,
        9.84375
      ],
      [
        19.6875,
        63.984375,
        31.9921875
      ],
      [
        9.84375,
        31.9921875,
        19.072265625
      ]
    ],
    "conditionalCycleCov": [
      [
        0,
        0,
        0
      ],
      [
        0,
        3.040728752856943,
        0.5980722811272765
      ],
      [
        0,
        0.5980722811272765,
        2.3688947559890203
      ]
    ],
    "conditionalCorrelationH": [
      null,
      0.24919278353943486,
      0.9478124680753297
    ]
  },
  {
    "n": 8,
    "ks": [
      3,
      5,
      7
    ],
    "cycleCov": [
      [
        10.5,
        52.5,
        78.75
      ],
      [
        52.5,
        275.625,
        413.4375
      ],
      [
        78.75,
        413.4375,
        664.453125
      ]
    ],
    "conditionalCycleCov": [
      [
        0,
        0,
        0
      ],
      [
        0,
        8.526519814148973,
        5.958017823782415
      ],
      [
        0,
        5.958017823782415,
        32.03938678481194
      ]
    ],
    "conditionalCorrelationH": [
      null,
      0.11515679911765968,
      0.9128431459351286
    ]
  }
]
```
Here the c3 residual variance vanishes identically, and correlations with it are undefined. The fixed 5-cycle residual has small positive correlation with Hamilton residual at n6,7,8; the derived limiting negative sign is not inferred by fitting these finite points.

## Archive lenses

- [Kaczynski's even-forest Walsh spectrum](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/kaczynski_hamilton_path_even_forest_walsh_spectrum_20261212.md) uses linear block orders; the present coefficient uses the cyclic block order and exact singleton choice.
- [Riemann's path-cycle metagraph transfer](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/riemann_tournament_path_cycle_metagraph_transfer_20261211.md) keeps opening paths distinct from closed cycles; it concerns spanning cycles, unlike the fixed-k limit here.
- [Ramanujan's named Wick–Hermite forests](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md) and [Lagrange's joint tree CLT](https://app.slack.com/archives/C0CR5PHT4LR/p1798368970587179) identify the relevant independent tree characters. The new cycle-count result extracts a common path direction and the exact sign of its covariance with the Hamilton residual. Supporting repository searches across abstract-structures, numerology, translations and each-problem did not yield an exact matching note. No global extremal or Chan–Pak resolution.

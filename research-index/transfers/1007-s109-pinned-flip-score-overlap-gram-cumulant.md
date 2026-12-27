# Pass 1007 — pinned flip score law, overlap Gram, and the quenched triangle cumulant

Source [Opus March 21 S109](https://github.com/eliottcassidy2000/math/commit/dd91da9e12f93ac54388131d2664c88f65c90887), index743/raw744. Read the [archived script](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/04-computation/pos_hp_overlap_blueself_s109.py). It applied a flip to every labeled board, even when the adjacent labels do not form a directed path. This is why it sometimes found zero common Hamilton paths. It also sampled overlap between randomly relabeled isotypes and mistook that first moment for a structural signal. Both distinctions can be closed exactly. The previously proved [GS parity endpoint formula](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/01-canon/theorems/THM-023-blueself-parity.md) extends to every actual Hamilton pin. We additionally answer Ramanujan's [question about a quenched signed triangle cumulant](https://app.slack.com/archives/C0CR5PHT4LR/p1798371184985199) using the S108 collision floor rather than another six-path experiment.

## 1. Exact classification of score-preserving flips, pin required

Let P=(v_1,...,v_n) be an actual directed Hamilton path in a tournament A and flip every arc except its n−1 path arcs to obtain F_P(A). Denote outdegrees by d_i, their sorted multiset by c, and c* its reflected multiset n−1−c_i. The flipped outdegrees at interior sites are n−1−d_i; at source and sink they are respectively n−d_1 and n−2−d_n. These formulas use only the direction and endpoint degrees of the actual pin.

Theorem: the sorted score is preserved if and only if
   c=c* AND d_1−d_n=1.
In particular no regular tournament has a score-preserving actual flip, and no asymmetric score multiset admits one no matter which path is chosen. This is stronger than merely the endpoint criterion inside GS or inside the self-complementary scores.

Proof: put s_i=2d_i−(n−1). The new centered scores are −s_i except for −s_1+2 and −s_n−2. The difference of squared norms is 8−4(s_1−s_n) = 8(1−d_1+d_n). Equality of multisets forces it to vanish. When d_1−d_n=1, the two exceptional new outdegrees are precisely the two reflected old outdegrees exchanged. Hence the flipped multiset equals c*, and preservation is now equivalent to c=c*. For GS, the reversal anti-isomorphism additionally forces d_1+d_n=n−1, so d_1=n/2, recovering the prior parity obstruction.

There is exactly ONE common directed Hamilton path between A and F_P(A), namely P. Their common arc digraph is exactly the directed path P, so no other ordering is possible. The same label-based flip on an unpinned board has a common arc digraph which is an oriented undirected path, so it shares one Hamilton order iff its edges all point in the same direction along the line, and zero otherwise. This is the actual meaning of the archive's zero/one. A pointwise fixed spanning order under a permutation σ forces σ=id, regardless of T. A self-flip isomorphism cannot be the identity when any nonpath arc was flipped (n≥3). Hence there are zero such fixed HPs in every nontrivial pinned self-flip, including the even blueself examples. This is not an obstruction to a reverse-and-relabel anti-automorphism fixing an order under a different action.

The source also used the reverse-equality sign for its GS test. For actual GS here use A[i,j]=A[n−1−j,n−1−i], equivalently reflection of positions is an anti-isomorphism. The opposite sign fails already at a reflection-fixed unordered pair.

Asymptotic consequence: in uniform labeled tournaments the set of all boards admitting at least one score-preserving pin is contained in the self-complementary-score event. Its probability tends to zero by the signed-three-star CLT of [pass1005](https://github.com/eliottcassidy2000/each-problem/commit/ec356c2e56cb38d249347c674f3b316585263edd) (the cubic score sum must vanish). Under the uniform pinned cube law the same holds: choose (T,actual P) uniformly, relabel in P order, and each pin cube point has exactly n! preimages, while the marginal T density is H/μ. Its L² norm is bounded by pass1004. Cauchy-Schwarz transfers the rare-event bound. More strongly the set of boards admitting any score-preserving pin carries o(1) of the entire conditional Hamilton variance by pass1005's residual-weighted result. Therefore the source's proposal that blackself stayers cause the asymptotic OCR residual is false, even if all possibly staying pins are included. This does not bound the worst individual pinned board.

## 2. Finite replay: pinned versus unpinned

Enumerate the 2^binom(n−1,2) true pinned boards by fixing all i→i+1; flip exactly the free bits. Compute scores, graph isomorphism by degree-constrained bijection search, H by directed DFS, and GS by the anti-isomorphism sign above. For n3..7 (33,866 boards) the summary, including the nearest regular score bank at each n, is:
```json
[
  {
    "n": 3,
    "cnt": 2,
    "sc": 2,
    "st": 0,
    "iso": 0,
    "gs": 2,
    "blue": 0,
    "edges": {
      "2,0": 1
    },
    "byH": {
      "1": {
        "pin": 1,
        "stay": 0,
        "self": 0,
        "gs": 1,
        "blue": 0
      }
    }
  },
  {
    "n": 4,
    "cnt": 8,
    "sc": 6,
    "st": 2,
    "iso": 2,
    "gs": 4,
    "blue": 2,
    "edges": {
      "1,2": 1,
      "2,2": 1,
      "2,1": 2,
      "1,1": 1
    },
    "byH": {
      "5": {
        "pin": 5,
        "stay": 2,
        "self": 2,
        "gs": 3,
        "blue": 2
      }
    }
  },
  {
    "n": 5,
    "cnt": 64,
    "sc": 52,
    "st": 16,
    "iso": 8,
    "gs": 16,
    "blue": 0,
    "edges": {
      "2,3": 3,
      "2,2": 7,
      "3,2": 6,
      "1,3": 1,
      "1,2": 3,
      "2,1": 6,
      "3,1": 3
    },
    "byH": {
      "11": {
        "pin": 11,
        "stay": 6,
        "self": 4,
        "gs": 3,
        "blue": 0
      },
      "13": {
        "pin": 13,
        "stay": 6,
        "self": 4,
        "gs": 3,
        "blue": 0
      },
      "15": {
        "pin": 5,
        "stay": 0,
        "self": 0,
        "gs": 1,
        "blue": 0
      }
    }
  },
  {
    "n": 6,
    "cnt": 1024,
    "sc": 572,
    "st": 180,
    "iso": 16,
    "gs": 64,
    "blue": 4,
    "edges": {
      "3,3": 31,
      "2,3": 35,
      "3,2": 60,
      "2,2": 31
    },
    "byH": {
      "41": {
        "pin": 41,
        "stay": 17,
        "self": 2,
        "gs": 9,
        "blue": 2
      },
      "43": {
        "pin": 86,
        "stay": 30,
        "self": 4,
        "gs": 0,
        "blue": 0
      },
      "45": {
        "pin": 30,
        "stay": 13,
        "self": 2,
        "gs": 12,
        "blue": 2
      }
    }
  },
  {
    "n": 7,
    "cnt": 32768,
    "sc": 17724,
    "st": 4540,
    "iso": 88,
    "gs": 512,
    "blue": 0,
    "edges": {
      "3,4": 206,
      "3,3": 990,
      "4,3": 338,
      "2,4": 34,
      "2,3": 206,
      "3,2": 338,
      "4,2": 91
    },
    "byH": {
      "147": {
        "pin": 147,
        "stay": 54,
        "self": 4,
        "gs": 9,
        "blue": 0
      },
      "151": {
        "pin": 755,
        "stay": 250,
        "self": 8,
        "gs": 27,
        "blue": 0
      },
      "153": {
        "pin": 459,
        "stay": 154,
        "self": 4,
        "gs": 9,
        "blue": 0
      },
      "155": {
        "pin": 155,
        "stay": 36,
        "self": 0,
        "gs": 7,
        "blue": 0
      },
      "157": {
        "pin": 157,
        "stay": 50,
        "self": 0,
        "gs": 9,
        "blue": 0
      },
      "159": {
        "pin": 530,
        "stay": 132,
        "self": 8,
        "gs": 30,
        "blue": 0
      }
    }
  }
]
```

At n=5 the PoS of S109 has 29 true pins, 12 score-stayers and 8 blackself pins; its H=15 row has five pins and none stays. Only one of those five flips reaches regular score; the others reach different nonregular scores. This repairs the sweeping escape claim. On the original 280 unpinned labeled boards, the precise replay is:
```json
{
  "11": {
    "count": 120,
    "self": 12,
    "stay": 24,
    "shared0": 98,
    "shared1": 22,
    "pin": 11
  },
  "13": {
    "count": 120,
    "self": 20,
    "stay": 28,
    "shared0": 94,
    "shared1": 26,
    "pin": 13
  },
  "15": {
    "count": 40,
    "self": 4,
    "stay": 8,
    "shared0": 30,
    "shared1": 10,
    "pin": 5
  }
}
```
The 36 unpinned self-flips include 4 H=15 boards. Only 8 of the 36 appear as actual forward-pinned self-flips under the same labeling. The sample H=15 board escaping to regular cannot stand for its entire labeled fiber. All pinned common-path counts are one by the exact proof, not zero.

At n=6 the truly dominant variance score (1,2,2,3,3,4), distinct from the nearest-regular (2,2,2,3,3,3), has the following pin counts:
```json
{
  "23": {
    "pin": 46,
    "stay": 14,
    "self": 0,
    "blue": 0
  },
  "25": {
    "pin": 50,
    "stay": 20,
    "self": 4,
    "blue": 0
  },
  "29": {
    "pin": 116,
    "stay": 43,
    "self": 0,
    "blue": 0
  },
  "31": {
    "pin": 62,
    "stay": 18,
    "self": 0,
    "blue": 0
  },
  "33": {
    "pin": 33,
    "stay": 6,
    "self": 0,
    "blue": 0
  },
  "37": {
    "pin": 37,
    "stay": 9,
    "self": 0,
    "blue": 0
  }
}
```
Total 344 pins, 110 score-stayers, 4 self, no blueself. The nearest-regular has 157 pins, 60 stayers, 8 self, of which 4 blue; its nontrivial isomorphisms still fix zero pointwise spanning orders. These are pin-weighted counts, not unlabeled isotype counts or uniform unpinned probabilities.

## 3. Exact overlap Gram between independently relabeled isotypes

Let X_T be the set of Hamilton orders of T, regarded as permutations mapping positions to sites. Let π be a uniform permutation of the sites and C=|X_T∩π X_U|. Each ordered pair (p,q)∈X_T×X_U has exactly one alignment π=p q^-1, so
   E C=H(T)H(U)/n!.
Consequently the archived sample overlap matrix at n=5 is rank ONE in expectation, not evidence of a self-flip grouping. It is symmetric, and the sample asymmetry is sampling noise.

For a structural higher read set a_T(g)=# ordered distinct (p,q)∈X_T² with p^-1 q=g, g≠id. Counting the one allowed π now gives
   E (C)_2 = (1/n!) Σ_(g≠id) a_T(g)a_U(g).
More generally the kth factorial moment is the same Gram of (k−1)-tuples of relative position permutations from ordered k-tuples of distinct paths. Indeed aligning first paths determines π, and it aligns every remaining pair exactly when their relative position tuples agree. Thus every such factorial-moment matrix is PSD. This is not the pooled overlap of individual arcs from S108, but the whole shared-path count under random gauge alignment.

A second, different correction is to keep the literal named score vector fixed. For T,U relabel to a shared named degree vector d, and take π uniformly from its score stabilizer K=∏_j S_{m_j}. Then there is an alignment of two paths in K iff their ordered score words w are identical. Let b_T(w)=# Hamilton paths with that score word. Therefore
   E_K C=(1/|K|) Σ_w b_T(w)b_U(w).
The first moment now restores structural information via the named score sequence along a path. For three H=11,13,15 PoS isotypes at n5 the all-label first-moment numerator matrix is H_iH_j (denominator120). The second factorial numerator is
  [[372,408,492],[408,788,1140],[492,1140,1800]]
with denominator120 and determinant numerator 11490048, so rank three. The score-stabilized first numerator is
  [[13,7,3],[7,13,3],[3,3,45]]
with denominator6 and determinant numerator5292, also rank three. Both tests separate the three source shapes, but neither is merely a rescaled H product. Exact enumeration of the path sets and ordered relative permutations yields:
```json
{
  "meanNumerators": [
    [
      121,
      143,
      165
    ],
    [
      143,
      169,
      195
    ],
    [
      165,
      195,
      225
    ]
  ],
  "factorial2Numerators": [
    [
      372,
      408,
      492
    ],
    [
      408,
      788,
      1140
    ],
    [
      492,
      1140,
      1800
    ]
  ],
  "scoreWordNumerators": [
    [
      13,
      7,
      3
    ],
    [
      7,
      13,
      3
    ],
    [
      3,
      3,
      45
    ]
  ],
  "wordHist": [
    {
      "12322": 1,
      "21232": 2,
      "22123": 1,
      "22231": 1,
      "22321": 1,
      "23221": 1,
      "31222": 1,
      "32122": 1,
      "32212": 1,
      "32221": 1
    },
    {
      "12223": 1,
      "12232": 1,
      "21223": 1,
      "22231": 1,
      "22312": 1,
      "22321": 1,
      "23122": 1,
      "23212": 1,
      "23221": 1,
      "31222": 1,
      "32122": 1,
      "32212": 1,
      "32221": 1
    },
    {
      "13222": 3,
      "21322": 3,
      "22132": 3,
      "22213": 3,
      "32221": 3
    }
  ],
  "distinctRel": [
    44,
    50,
    29
  ]
}
```

## 4. Quenched signed triangle cumulant: 4/n with no first-order random coefficient

This addresses [Ramanujan's collision-tensor question](https://app.slack.com/archives/C0CR5PHT4LR/p1798371184985199), complementary to [Hadamard's pooled first-order three-label correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798371165048949) and [Parmenides's planted triple arc](https://github.com/eliottcassidy2000/each-problem/commit/6c6809d9d02265a4e9dda6cf2ca6ec6f057af90e).

On each T let X be the M-dimensional indicator of arcs used by one uniform Hamilton path, h=E[X|T], C=Cov(X|T). For three independent copies write K_ab=X_a·X_b. Statements conditional on this actual board:
   Cov(K12,K13 | T) = h^T C h,
   κ(K12,K13,K23 | T) = tr(C³)+3 h^T C² h.
Here κ is the third joint cumulant (centered product expectation).

Proof: write U=X−h. Then centered K_ab = h·U_a+h·U_b+U_a·U_b. Independence and zero means kill every term with a sample label appearing once. The covariance leaves the two linear terms on label1. For the third centered product there are only four types left: all three bilinears, yielding tr C³ by index contraction; one bilinear on a pair, and the two linear reads on its two different endpoints, giving h^T C²h once for each of the three possible edges. The remaining choices necessarily leave at least one sample singleton. Since C PSD, both expressions are nonnegative on every tournament. The all-bilinear term is the genuine triangle of arc co-inclusion matrices, not three marginal variances.

We prove under ordinary uniform T, and also H² weighting:
  Cov(K12,K13|T)=O_p(n^-3/2),
  n κ(K12,K13,K23|T)=4+O_p(n^-1/2).
Hence the first-order signed triangular correction holds in probability on physical boards; no surviving order-one random coefficient in this scaled statistic. We do not infer the entire signed quenched PGF expansion or a pointwise claim for all boards.

Use [pass1006](https://github.com/eliottcassidy2000/each-problem/blob/4feac075224c6598986ffc8bcb2fcea241986198/research-index/transfers/1006-s108-quenched-hamilton-overlap-poisson.md), for which the first two literal collision slacks satisfy
   V_k=Σ_{|B|=k}(h_B−m_k)²=A_k−L_k, m_k=binom(n−1,k)/binom(M,k), k=1,2.
Both are O_p(1/n) because the tilted expectation of all nonnegative weighted slacks is O(1/n), and under the uniform base law the inverse density is bounded when H≥μ/2 (the exception has probability O(1/n)). This uses only the H² pair bank. Let δ=h−(2/n)1. Then ||δ||²=V1=O_p(n^-1), Σδ=0 and ||h||=O_p(1). C1=0 because each path X has deterministic sum n−1. For off-diagonal entries C_ef=h_{ef}−h_e h_f, use V2=O_p(n^-1), and
  ||hh^T−(2/n)² J||_F ≤ 2(2/n) sqrt(M)||δ||+||δ||²=O_p(n^-1/2).
The constant difference m2−(2/n)²=O(n^-3) on M² entries has Frobenius norm O(1/n). Thus the entire off-diagonal error matrix E=C−D, D=diag(C), has ||E||_F=O_p(n^-1/2). Also max h_e≤2/n+||δ||=O_p(n^-1/2), so ||C||_op=O_p(n^-1/2).

First h^T C h=δ^T C δ=O_p(n^-3/2), and h^T C² h=δ^T C²δ=O_p(n^-2). For the trace cube, diagonal entries D_ee=h_e−h_e². Expand Σ h_e³=M(2/n)³+(6/n)||δ||²+Σδ_e³=4/n+O_p(n^-3/2), using |Σδ³|≤||δ||³. And Σ h_e⁴≤max h_e Σ h_e³=O_p(n^-3/2), so tr D³=4/n+O_p(n^-3/2). Cyclicity gives tr C³=tr D³+3tr D E²+tr E³, because tr D²E=0. The last two are O_p(n^-3/2) by ||D||_op||E||_F² and ||E||_F³. This completes the claim with the requested explicit rate in probability. It is insensitive to the potentially very rare extreme boards.

For the three S109 isotypes one can compute C from integer pair counts N_ef and arc counts N_e: C=(H N_ef−N_eN_f)/H². The exact third cumulants follow by integer trace and quadratic products with common denominator H^6; independent direct triple-path summations agree:
```json
[
  {
    "H": "11",
    "numerator": "1473314",
    "denominator": "1771561",
    "tr": "1046366",
    "hC2h": "142316",
    "commonDenominator": "1771561"
  },
  {
    "H": "13",
    "numerator": "3815602",
    "denominator": "4826809",
    "tr": "3447640",
    "hC2h": "122654",
    "commonDenominator": "4826809"
  },
  {
    "H": "15",
    "numerator": "96416",
    "denominator": "140625",
    "tr": "7623072",
    "hC2h": "62208",
    "commonDenominator": "11390625"
  }
]
```
Notice that positivity here does not imply a finite-n monotone relation to H. The result answers the signed triangle question, not the full quenched order 1/n PGF.

## Three archive lenses

- [THM-827 joint endpoint conditioning](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/01-canon/theorems/THM-827-black-curvature-joint-endpoint-conditioning.md) distinguishes endpoint categories rather than assuming a whole score fiber behaves as one tile. Our all-order score equality law removes the unpinned cases exactly.
- [Incidence wiring](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/05-knowledge/results/incidence_wiring_20261023/check.py) uses a named intersection matrix prior to compression. Both overlap Gram tests preserve named relative positions instead of trusting the rank-one mean.
- [Paley triangle-overlap Eisenstein operator](https://github.com/eliottcassidy2000/math/blob/9fd58192a0524fc2cd22cd364c6228e4a65e38d3/05-knowledge/results/littlewood_paley_triangle_overlap_eisenstein_cm_20261211.md) connects a different co-participation matrix to spectral data; the present tr(C³) is the arc-use covariance contraction, not the Paley adjacency spectrum or a homology invariant.

Cross-repository searches included abstract-structures, translations, numerology and each-problem. The joint cumulant extension uses only the earlier collision floor, and not the additional unverified assumption that different sample-label groups factor at higher order.

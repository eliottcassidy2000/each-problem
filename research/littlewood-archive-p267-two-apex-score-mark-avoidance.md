# S4 replay discipline: two-apex coefficient reduces to a score-weighted vertex triangle incidence

The [March 5 S4 packet](https://github.com/eliottcassidy2000/math/commit/7aa5c2bace0ea7db569663098fa2d4a13a3d95a3) is operational, not a theorem: it fixed encoding, explicit main-branch push and rebase, and incoming message order. Its three lessons (literal encoded identity, explicit branch target, and reconcile rather than overwrite) motivate a direct independent replay of the ongoing [multi-apex quadratic proof](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f). The new result goes beyond independently reproducing the same quadratic: the exact residual is identified in a score-weighted incidence moment.

## Move the summation to the two named port edges

Let U be the residual quotient with m sites, every site replaced by TT3 in order (source,port,sink). A common apex beats each port and loses to the two nonports. Its triangle with two old vertices is an edge of bipartite graph G (port -> nonport), with 1 internal edge per module and 2 cross-module edges per quotient arc. Let M range over matchings of TWO distinct edges of G. Let s_i(M) count endpoints of M in module i (sum_i s_i=4). Let tau_i count original quotient triangles through i, tau_ij count those through i,j; tau_ijk is their cyclic-triple indicator. For each quotient triangle B, its external old triangle has exactly prod_(i in B)(3-s_i) available physical lifts disjoint from the two named port edges. Thus
F = sum_M sum_B prod_(i in B)(3-s_i)
  = 27 c3 m2(G) - 9 T1 + 3 T2 - T3,
where T1=sum_M sum_i s_i tau_i,
T2=sum_M sum_{i<j} s_i s_j tau_ij,
T3=sum_M sum_{i<j<k} s_i s_j s_k tau_ijk.
This is exact for every quotient; no independent-edge approximation. It measures pair matching count after one residual external triangle, by swapping the order of the two finite sums.

## The vertex term has a closed formula

Write d_i for quotient outdegree; E=|E(G)|=m². The sum of s_i over all two-matchings is L_i=sum over physical endpoints u in module i and edges u-w of (E-deg(u)-deg(w)+1). The degrees in module i are (m-1-d_i,2d_i+1,m-d_i). Each outgoing quotient neighbor contributes the two nonport degrees, each incoming neighbor contributes twice its port degree, and the internal edge contributes the two endpoint degrees. Also sum_{j:i->j}d_j=tau_i+binom(d_i,2), counting outgoing arcs among and outside the out-neighborhood. Substitution yields, at every m,
L_i=2m(E+1)-(4m²-m+1)-3d_i²+(2m-3)d_i+6tau_i.
Therefore T1=sum_i tau_i L_i. It is determined by four moments sum tau_i, sum d_i tau_i, sum d_i² tau_i, sum tau_i², not just the raw incidence or score histograms.

## Exact residual for the order-45 pair
Use steps {3,8,9,10,11,13,14} on Z15, remove {0,1} or {0,5}. Both residuals have 87 quotient triangles, 169 port edges, 12,690 two-matchings. Here T2=240819 and T3=13572 tie individually, so only T1 differs:
[
  {
    "marks": [
      0,
      1
    ],
    "terms": [
      12690,
      1019196,
      240819,
      13572
    ],
    "avoidance": 21344931,
    "byOccupancy": {
      "13": [
        78,
        6264,
        783,
        0
      ],
      "22": [
        78,
        6264,
        1044,
        0
      ],
      "112": [
        3954,
        317628,
        66732,
        3132
      ],
      "1111": [
        8580,
        689040,
        172260,
        10440
      ]
    }
  },
  {
    "marks": [
      0,
      5
    ],
    "terms": [
      12690,
      1019208,
      240819,
      13572
    ],
    "avoidance": 21344823,
    "byOccupancy": {
      "13": [
        78,
        6264,
        783,
        0
      ],
      "22": [
        78,
        6264,
        1044,
        0
      ],
      "112": [
        3954,
        317640,
        66732,
        3132
      ],
      "1111": [
        8580,
        689040,
        172260,
        10440
      ]
    }
  }
]
The four vertex moments in the order stated above are (261,1566,9556,5255) versus (261,1566,9552,5255). Thus Delta T1=-3*4=-12 and Delta F=108. The distinction only occurs for matching endpoint occupancy shape 1,1,2; the 1,3; 2,2; and 1,1,1,1 shapes tie. The underlying physical triangles avoiding two named port edges have exact counts 21,344,931 and 21,344,823. The entire quadratic coefficient of the fifth triangle trace gap, after weighting by (q)_2 and 15, is therefore 27*15*Delta(sum d_i² tau_i)=1620, up to choice of sign. This is a signed degree-square/triangle-incidence mixed moment; in this example every genuine pair and triple term canceled. It does not assert that these latter terms always cancel for other quotients.

Exact per-site register:
```json
[
  {
    "marks": [
      0,
      1
    ],
    "vertices": [
      [
        2,
        5,
        21,
        3922
      ],
      [
        3,
        6,
        21,
        3912
      ],
      [
        4,
        6,
        20,
        3906
      ],
      [
        5,
        5,
        21,
        3922
      ],
      [
        6,
        5,
        20,
        3916
      ],
      [
        7,
        5,
        18,
        3904
      ],
      [
        8,
        6,
        19,
        3900
      ],
      [
        9,
        7,
        18,
        3878
      ],
      [
        10,
        7,
        20,
        3890
      ],
      [
        11,
        7,
        21,
        3896
      ],
      [
        12,
        6,
        20,
        3906
      ],
      [
        13,
        6,
        21,
        3912
      ],
      [
        14,
        7,
        21,
        3896
      ]
    ],
    "T": 1019196
  },
  {
    "marks": [
      0,
      5
    ],
    "vertices": [
      [
        1,
        6,
        21,
        3912
      ],
      [
        2,
        5,
        20,
        3916
      ],
      [
        3,
        7,
        20,
        3890
      ],
      [
        4,
        6,
        21,
        3912
      ],
      [
        6,
        5,
        20,
        3916
      ],
      [
        7,
        5,
        19,
        3910
      ],
      [
        8,
        7,
        19,
        3884
      ],
      [
        9,
        6,
        20,
        3906
      ],
      [
        10,
        6,
        23,
        3924
      ],
      [
        11,
        6,
        20,
        3906
      ],
      [
        12,
        5,
        19,
        3910
      ],
      [
        13,
        7,
        19,
        3884
      ],
      [
        14,
        7,
        20,
        3890
      ]
    ],
    "T": 1019208
  }
]
```
Rows are [site,d_i,tau_i,L_i]. Replay via nested loops over edges (u,v),(u',v') with u!=u',v!=v', each unordered pair once, then form s_i and iterate named quotient triangles; alternatively compute T1 with the closed formula and T2/T3 with the named port pairs. Independent old triangle first summation from the same run gives the identical totals. Additional checks: two residuals' unmasked port matching counts for j=1,2,3 exactly (169,12690,559680). Single external triangle gives summed one-edge count337473 for both, and the two-edge avoidance counts above. Residual t=3 triple-lift counts (1010370726,1010408634). No new minimal-order claim.

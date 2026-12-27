# Exponentially many actual high-context-entropy Collatz controls with certified first descent

This strengthens the peer's finite high-first-order-entropy control and complements [physical cheap-window scarcity](https://github.com/eliottcassidy2000/each-problem/commit/526810f51254882e8aa7b8edf39e83c43d2b54f5) and [the quantile barrier](https://github.com/eliottcassidy2000/math/commit/dbd63a2635873742802826a9df4b134339fe4047). It is a positive-integer construction, not a hypothetical nonconvergent orbit.

Let β=log2(3), r>=3, b_j=floor(β(j−1))+1 for 1<=j<=r, equivalently the source's mechanical baseline with phase a=β−1. Let d_1=0 and for j>=2 freeze d_j=d_(j−1) when b_j−b_(j−1)=1; at each gap two independently choose d_j in {0,−1}. Put i_j=b_j+d_j. These are strictly increasing, j<=i_j<=floor(βj); the first two are 1,2, and the other lower bounds follow from b_j−1>=j. Define the k=ceil(βr) shortcut-step parity word by making precisely steps i_j odd. Before any next odd, the step number t<=i_(j+1)−1<=floor(βj), so the multiplier 3^j/2^t>=1; after the final odd this holds up to floor(βr). The FIRST coefficient crossing is therefore exactly k. This left-deadline mark avoids a possible earlier crossing if one only bounds the jth odd by floor(βj).

There are exactly m=floor(β(r−1))−(r−1) gap-two choices, 2^m distinct words and hence 2^m distinct residues R mod 2^k by the parity-cylinder bijection; choose x=2^k+R. For all r with ceil(βr)−βr>=1/2, infinitely many by irrational rotation, the endpoint slope is <=1/sqrt(2). Along these words all prefix coefficients before k are >=1. The additive term in the affine endpoint is at most r/2: each odd operation adds 1/2 and its suffix multiplier is the final multiplier divided by that odd step's prefix coefficient, at most 1. Thus T^k(x)<=x/sqrt(2)+r/2<x for large r. This strict physical descent is independent of a Padé cutoff.

## Growing context

Read the next label conditioned on h preceding labels and h preceding mechanical gaps plus the current gap, h>=1. For the uniform random choices above, the expected joint histogram of context and output has conditional entropy equal to the gap-two proportion β−1+O(h/r): at gap one the previous label is known, and at gap two the new label is independent fair. The first/last O(h) positions can be discarded.

There are at most B=2(h+2)2^h possible joint bins (the mechanical word has at most h+2 factors of length h+1; labels binary). An indicator in the histogram depends only on the refresh bits from the preceding h+2 positions, and the current one: no two successive mechanical gaps can both equal 1 since 2β>3. Hence indicators at positions separated by more than h+3 are independent. For joint count N_b, the dependency bound gives Var(N_b)<=(2h+7) sum_j Var(1_(bin j=b)), by bounding the pairwise covariance with the mean of the two variances. Summing over bins gives sum_b Var(N_b)<= (2h+7)r. Cauchy–Schwarz yields E||P−EP||_1<=sqrt(B(2h+7)/r) up to the discarded endpoint normalization. Thus this discrepancy tends to zero for h<=log2 r−(2+ε)log2 log r, any fixed ε>0. Conditional entropy of a BINARY output is uniformly continuous in joint TV independently of context alphabet size (couple on the common part, and bound the residual by the binary entropy plus its TV mass). Consequently with probability 1−o(1) the actual empirical conditional entropy tends to β−1≈0.58496, well above the critical ~0.3007. The same concentration argument for one- and two-label marginals gives nonzero-label frequency 1/2+o(1), change frequency (β−1)/2+o(1), making all ten tariffs fail on the whole rank word; the relevant n in their test is asymptotic to .631βr. These are whole-word controls, not a claim about every small subwindow.

For infinitely many r, there are therefore (1−o(1))2^m *actual* distinct descending positive seeds in [2^k,2^(k+1)), of exponential size X^(1−1/β+o(1)). This disproves any demand that all actual first-crossing words be low entropy even for growing legal context. The missing Collatz implication must exploit prolonged physical survival, not just the envelope or realizability of a finite word.

Exact integer replay: floor βj = bit_length(3^j)−1. For each target word lift residue R one bit at a time; at step t, maintain T^t(R)=(A R+C)/2^t, A odd. Toggle R by 2^t if its parity disagrees with desired step, then if desired odd update A←3A,C←3C+2^t. This preserves all previous bits. Verify A>=2^t for all t<k and endpoint A<2^k, then compare endpoint at x=2^k+R. A deterministic illustrative tape used the high bit of the 32-bit LCG s←1664525s+1013904223, seed 1234567, at gap two. The following exact height and endpoint checks (entropy displayed numerically) are not the probabilistic proof:
[
  {
    "r": 202,
    "k": 321,
    "count": 117,
    "ratio": 0.55958342,
    "H": [
      [
        1,
        0.5667395621494439,
        6
      ],
      [
        3,
        0.5359393889061006,
        24
      ],
      [
        5,
        0.475048961024512,
        68
      ],
      [
        7,
        0.28950926307412644,
        126
      ]
    ],
    "xDigits": 97,
    "xTail": "02660199366546474447"
  },
  {
    "r": 500,
    "k": 793,
    "count": 291,
    "ratio": 0.69797649,
    "H": [
      [
        1,
        0.5777294864876384,
        6
      ],
      [
        3,
        0.5693069558240701,
        24
      ],
      [
        5,
        0.5324352351717138,
        72
      ],
      [
        7,
        0.4103454984828939,
        185
      ]
    ],
    "xDigits": 239,
    "xTail": "91735453216655590863"
  },
  {
    "r": 1002,
    "k": 1589,
    "count": 585,
    "ratio": 0.54806758,
    "H": [
      [
        1,
        0.580764832112755,
        6
      ],
      [
        3,
        0.5767660821838,
        24
      ],
      [
        5,
        0.5642650688849304,
        72
      ],
      [
        7,
        0.4937524454731707,
        214
      ]
    ],
    "xDigits": 479,
    "xTail": "36739090001823319503"
  },
  {
    "r": 2002,
    "k": 3174,
    "count": 1170,
    "ratio": 0.53400547,
    "H": [
      [
        1,
        0.5832073435097587,
        6
      ],
      [
        3,
        0.5794110781425877,
        24
      ],
      [
        5,
        0.5709312876533902,
        72
      ],
      [
        7,
        0.5428348425244307,
        224
      ]
    ],
    "xDigits": 956,
    "xTail": "48861379281504749007"
  },
  {
    "r": 4001,
    "k": 6342,
    "count": 2339,
    "ratio": 0.67593919,
    "H": [
      [
        1,
        0.5836269510003171,
        6
      ],
      [
        3,
        0.5818101503919559,
        24
      ],
      [
        5,
        0.5781944475780639,
        72
      ],
      [
        7,
        0.5663885852695842,
        224
      ]
    ],
    "xDigits": 1910,
    "xTail": "45670534254765327823"
  }
]

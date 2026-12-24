# S327: exact one-apex extrema simultaneously for every slot coefficient

Archive index 5385. Source: [optional-slot floor and activation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session327_clock_orbits_and_activation_20261114/OPTIONAL_SLOT_FLOOR.md) gives all-tournament bounds and a finite minimum catalogue through order eight. Its [raw clock scale](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session327_clock_orbits_and_activation_20261114/RAW_CLOCK_SCALE.md) uses a diameter-chain witness of order eleven. The following solves the extrema at ALL orders in the restricted strong one-apex grammar, including every Q coefficient, not only Q(2).

For r>=2 chain vertices, take any binary apex word with first bit 1 and last bit 0. The exact slot polynomial from S322 is
Q_w(z)=z^(r+1)+sum_(i<j,w_i=1,w_j=0) W_(j-i-1)(z),
W_d(z)=z^(r-d-1)[(z+1)^d+(z-1)^d].

Each W_d has nonnegative coefficients, as does W_(d+1)-W_d=z^(r-d-2)[(z+1)^d-(z-1)^d] for 0<=d<=r-3. The latter is zero exactly at d=0.

## Sharp coefficientwise extremizers and equality cases

* Minimum: w=1 0^a 1^b 0, where a+b=r-2 and |a-b|<=1. At r=4 all three sorted interior choices tie (1000,1010,1110); at other r these are exactly the balanced choices. Converse interchanges a,b.
* Maximum: w=1^k 0^(r-k), where |2k-r|<=1; these are the only maximizing words. Converse interchanges the two choices when r is odd.

Both statements are coefficientwise polynomial inequalities, hence also simultaneously bound every Q(z) at positive real z and every ordered nonempty-cover count F_m (use the forward differences at zero of each monomial, which are m! times Stirling numbers of the second kind).

Proof of minimum. Swap any interior adjacent inversion 10 into 01. The internal pair of weight W_0 disappears. An earlier 1 has its target 0 moved one site closer; a later 0 has its source 1 moved one site closer. All other inversion contributions are unchanged. Thus the polynomial decreases coefficientwise and strictly in H; every minimizer must have sorted interior. In that word, the only inversions are the extreme pair and those between the first 1 and the a close zeros, or the b close ones and the last 0. Its exact polynomial is
Q_min=z^(r+1)+W_(r-2)+sum_(d=0)^(a-1)W_d+sum_(d=0)^(b-1)W_d.
When a>=b+2, transferring one zero to the smaller side reduces by W_(a-1)-W_b, nonnegative and strictly positive except when a=2,b=0. This proves the stated equality cases (including small r).

Proof of maximum. Reverse the interior swap direction to sort descending; every change increases H strictly. In the sorted word, moving the frontier from k to k+1 replaces the inversions to the old zero at position k+1 by those from the new 1. Its increment is
sum_(d=0)^(r-k-2)W_d - sum_(d=0)^(k-1)W_d.
This is positive coefficientwise when r-k-1>k, zero when equal, and negative when the reverse holds. Hence the balanced descending cut is exactly maximal.

## A sharper physical raw-clock entry

For n=r+1=11, the minimum word is 1000011110. It gives (H,Q2)=(289,25412), not the earlier diameter-chain witness (355,29780). The source's all-tournament lower bound Q2>=41472 for every strong component of order >=12 remains valid. Thus the exact maximum possible strong-component order under raw budget X is eleven throughout the larger interval **[25412,41472)** (not just [29780,41472)). This is a literal one-apex witness, not a claim 25412 is the global minimum across all order-eleven tournaments.

At fixed z>=1, the leading extreme pair term gives the asymptotic Q_min ~ z*(z+1)^(r-2): both close-end sums grow only as O(z^r ((z+1)/z)^(r/2)), and the reversed-base term is negligible. For z=2, Q_min/3^r→2/9. For balanced descending maximum, divide by 3^r and use the two-sided geometric kernel: left ones and right zeros extend to arbitrarily long prefixes, thus Q_max/3^r→2. The finite active-word spectrum has exactly these two limiting endpoint scales, consistent with the [two-boundary random law](https://github.com/eliottcassidy2000/each-problem/commit/222cc9214f7adf4c36b1c61bf3d9a6e46e5fff91). Endpoint asymptotics do not imply a full actual numerical interval.

## Finite replay

{
  "checks": 65535,
  "o": [
    {
      "r": 2,
      "min": [
        3,
        12,
        33
      ],
      "max": [
        3,
        12,
        33
      ],
      "minwords": [
        "10"
      ],
      "maxwords": [
        "10"
      ]
    },
    {
      "r": 3,
      "min": [
        5,
        32,
        117
      ],
      "max": [
        5,
        32,
        117
      ],
      "minwords": [
        "100",
        "110"
      ],
      "maxwords": [
        "100",
        "110"
      ]
    },
    {
      "r": 4,
      "min": [
        9,
        84,
        411
      ],
      "max": [
        11,
        100,
        465
      ],
      "minwords": [
        "1000",
        "1010",
        "1110"
      ],
      "maxwords": [
        "1100"
      ]
    },
    {
      "r": 5,
      "min": [
        15,
        216,
        1431
      ],
      "max": [
        23,
        296,
        1791
      ],
      "minwords": [
        "10010",
        "10110"
      ],
      "maxwords": [
        "11000",
        "11100"
      ]
    },
    {
      "r": 6,
      "min": [
        25,
        548,
        4947
      ],
      "max": [
        51,
        948,
        7377
      ],
      "minwords": [
        "100110"
      ],
      "maxwords": [
        "111000"
      ]
    },
    {
      "r": 7,
      "min": [
        45,
        1416,
        17181
      ],
      "max": [
        107,
        2936,
        29691
      ],
      "minwords": [
        "1000110",
        "1001110"
      ],
      "maxwords": [
        "1110000",
        "1111000"
      ]
    },
    {
      "r": 8,
      "min": [
        81,
        3636,
        59379
      ],
      "max": [
        227,
        9412,
        124233
      ],
      "minwords": [
        "10001110"
      ],
      "maxwords": [
        "11110000"
      ]
    },
    {
      "r": 9,
      "min": [
        153,
        9624,
        207729
      ],
      "max": [
        467,
        29384,
        510219
      ],
      "minwords": [
        "100001110",
        "100011110"
      ],
      "maxwords": [
        "111100000",
        "111110000"
      ]
    },
    {
      "r": 10,
      "min": [
        289,
        25412,
        724443
      ],
      "max": [
        963,
        93012,
        2140593
      ],
      "minwords": [
        "1000011110"
      ],
      "maxwords": [
        "1111100000"
      ]
    },
    {
      "r": 11,
      "min": [
        561,
        69192,
        2567457
      ],
      "max": [
        1955,
        288632,
        8841267
      ],
      "minwords": [
        "10000011110",
        "10000111110"
      ],
      "maxwords": [
        "11111000000",
        "11111100000"
      ]
    },
    {
      "r": 12,
      "min": [
        1089,
        188244,
        9082131
      ],
      "max": [
        3971,
        900580,
        36931065
      ],
      "minwords": [
        "100000111110"
      ],
      "maxwords": [
        "111111000000"
      ]
    },
    {
      "r": 13,
      "min": [
        2145,
        525816,
        32698521
      ],
      "max": [
        8003,
        2770856,
        152294571
      ],
      "minwords": [
        "1000000111110",
        "1000001111110"
      ],
      "maxwords": [
        "1111110000000",
        "1111111000000"
      ]
    },
    {
      "r": 14,
      "min": [
        4225,
        1468388,
        117600747
      ],
      "max": [
        16131,
        8543988,
        631731777
      ],
      "minwords": [
        "10000001111110"
      ],
      "maxwords": [
        "11111110000000"
      ]
    },
    {
      "r": 15,
      "min": [
        8385,
        4186536,
        430415361
      ],
      "max": [
        32387,
        26094296,
        2593796931
      ],
      "minwords": [
        "100000001111110",
        "100000011111110"
      ],
      "maxwords": [
        "111111100000000",
        "111111110000000"
      ]
    },
    {
      "r": 16,
      "min": [
        16641,
        11935476,
        1574429379
      ],
      "max": [
        65027,
        79767172,
        10682551113
      ],
      "minwords": [
        "1000000011111110"
      ],
      "maxwords": [
        "1111111100000000"
      ]
    },
    {
      "r": 17,
      "min": [
        33153,
        34557144,
        5853551049
      ],
      "max": [
        130307,
        242269064,
        43647452379
      ],
      "minwords": [
        "10000000011111110",
        "10000000111111110"
      ],
      "maxwords": [
        "11111111000000000",
        "11111111100000000"
      ]
    }
  ]
}

All 65,535 active words through r=17 evaluated directly at z=1,2,3 by their inversion polynomial; the listed extrema and Q2 equality sets independently reproduce the formulas. Proof is by the swap identities, not extrapolation.

Three fresh roots: [optional-slot floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session327_clock_orbits_and_activation_20261114/OPTIONAL_SLOT_FLOOR.md), [equal-clock orbits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session327_clock_orbits_and_activation_20261114/EQUAL_CLOCK_ORBITS.md), [primorial phase pair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session327_clock_orbits_and_activation_20261114/PRIMORIAL_PHASE_PAIR.md). The [greedy minimal-Smith-prefix law](https://github.com/eliottcassidy2000/each-problem/commit/be60f8a2eaf2c35f8fa9782cd4ccb596c6b03be2) is a good parallel: one exchange extremizes a whole vector rather than one scalar. Here the vector is the coefficient spectrum and nonempty-slot response, not Smith factors. No general tournament minimum or Chan–Pak proof follows.

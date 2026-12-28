# Transfer 1223 — node profile collisions and information bound

[Kind-Pasteur S20da](https://github.com/eliottcassidy2000/math/commit/e29c54bcdabbf666be84cb9466b2ebef3aef4309), pinned raw 960/index 959. The n5/6 node profiles suggest a small collection of scalar statistics might distinguish all folded classes. The previous [coordinate audit](https://github.com/eliottcassidy2000/each-problem/commit/07a0b7d874b34067bf48a1374c35fe56a82bd97e) fixes the same grid-symmetry indexing bug in this source: its non-SC GS counts and zero GS counts on some SC classes cannot be correct.

Three exact redundancies:
1. Folded fixed-spine fiber f=H/|Aut| if SC, 2H/|Aut| otherwise. No contradiction to the ordinary fiber formula.
2. True GS weight is zero on NS and positive odd on SC, as in [the odd/even fiber analysis](https://github.com/eliottcassidy2000/each-problem/commit/24826f904bb219f486317e3184f6c005e94043a2). It is not equivalent to merely reading H/|Aut|.
3. c3=n(n²-1)/24-(n/2)Var(score) exactly with population variance. Degree = spine degree + rib degree + sea degree, and the same edge-type partitions are redundant by construction.

## Corrected finite census

Use the source's basic profile (H,SC,c3,Aut,deg,spine,rib,sea), with literal simple merged graph neighbors. The minimum feature sets at n5 and n6 reproduce the source exactly. At n7 it already fails: 272 classes, only 245 basic profiles. There is one triple collision and 25 doubletons. Extend by score orbit, correctly computed fiber, strict GS count, total oriented tiling silent events, triangle-preserving degree, step degree (|delta H|=2), level degree (delta H=0). Then 267 profiles remain; five doubletons persist (all NS). The five pairs are given below with the exact coding convention: each minimum bitstring is over the lex upper-triangle bits in high-to-low order after restricting vertex permutations to score-ordered representatives, then minimize over converse. To decode a key, zero-pad to binom(n,2) bits, read bit 1 as i->j for i<j. For instance keys 8200 and 4098 are nonconverse distinct classes, each H15, SC0, c3=4, aut1, degree19, spine0/rib2/sea17, score orbit 0,2,2,3,4,5,5, fiber30, GS0, loop count12, amber3, step2, level1. They cannot be separated by even the extended bound. No claim that these two particular boards are strong.

[
  {
    "n": 5,
    "classes": 10,
    "min": [
      "H",
      "spine"
    ],
    "basic": 10,
    "ext": 10,
    "basicDups": [],
    "extDups": [],
    "examples": []
  },
  {
    "n": 6,
    "classes": 34,
    "min": [
      "H",
      "deg",
      "spine"
    ],
    "basic": 34,
    "ext": 34,
    "basicDups": [],
    "extDups": [],
    "examples": []
  },
  {
    "n": 7,
    "classes": 272,
    "min": null,
    "basic": 245,
    "ext": 267,
    "basicDups": [
      [
        8200,
        4098
      ],
      [
        2065,
        4354
      ],
      [
        2056,
        4160
      ],
      [
        2177,
        8728
      ],
      [
        1169,
        1160
      ],
      [
        262309,
        65797
      ],
      [
        526865,
        264209
      ],
      [
        262306,
        139298
      ],
      [
        5380,
        135170,
        5248
      ],
      [
        8328,
        2309
      ],
      [
        264226,
        69637
      ],
      [
        133249,
        139409
      ],
      [
        8754,
        8337
      ],
      [
        397333,
        204817
      ],
      [
        32913,
        32904
      ],
      [
        526882,
        264200
      ],
      [
        331778,
        139364
      ],
      [
        1054849,
        1054981
      ],
      [
        198657,
        200709
      ],
      [
        296997,
        296994
      ],
      [
        41096,
        204834
      ],
      [
        3330,
        9296
      ],
      [
        41522,
        34880
      ],
      [
        200706,
        592129
      ],
      [
        397397,
        168066
      ],
      [
        296977,
        296968
      ]
    ],
    "extDups": [
      [
        8200,
        4098
      ],
      [
        2177,
        8728
      ],
      [
        8328,
        2309
      ],
      [
        8754,
        8337
      ],
      [
        3330,
        9296
      ]
    ],
    "examples": [
      [
        {
          "H": 15,
          "sc": 0,
          "c3": 4,
          "aut": 1,
          "deg": 19,
          "spine": 0,
          "rib": 2,
          "sea": 17,
          "score": "0,2,2,3,4,5,5",
          "fib": 30,
          "gs": 0,
          "loops": 12,
          "amb": 3,
          "step": 2,
          "level": 1
        },
        {
          "H": 15,
          "sc": 0,
          "c3": 4,
          "aut": 1,
          "deg": 19,
          "spine": 0,
          "rib": 2,
          "sea": 17,
          "score": "0,2,2,3,4,5,5",
          "fib": 30,
          "gs": 0,
          "loops": 12,
          "amb": 3,
          "step": 2,
          "level": 1
        }
      ],
      [
        {
          "H": 19,
          "sc": 0,
          "c3": 5,
          "aut": 1,
          "deg": 20,
          "spine": 0,
          "rib": 2,
          "sea": 18,
          "score": "0,2,2,4,4,4,5",
          "fib": 38,
          "gs": 0,
          "loops": 20,
          "amb": 1,
          "step": 1,
          "level": 0
        },
        {
          "H": 19,
          "sc": 0,
          "c3": 5,
          "aut": 1,
          "deg": 20,
          "spine": 0,
          "rib": 2,
          "sea": 18,
          "score": "0,2,3,3,3,5,5",
          "fib": 38,
          "gs": 0,
          "loops": 20,
          "amb": 1,
          "step": 1,
          "level": 0
        }
      ]
    ]
  }
]

Replay: enumerate all fixed-spine masks with actual chord reflection, canonicalize via permutations within equal-score groups, take the lower of T and converse canonical keys. On first encounter compute H by subset-endpoint DP and Aut by count of score-order permutations attaining the canonical minimum. Sum fibers and GS counts over masks. Build simple neighbor sets by flipping each free bit, count individual self-loop events separately. For each folded node count typed degrees, score-preserving edges via c3, step/level edges by H. Verify f=H/Aut*(1 if SC else 2), and GS positive odd iff SC. Group by basic and extended ordered columns. Exhaust all subsets of the eight basic columns for the minimum distinguishing set. Results include all 64+1024+32768 masks (n5..7).

## Pigeonhole barrier, even among strong tournaments

This separates a small-order empirical fingerprint from any global class identifier. Let M=binom(n,2). There are at least 2^M/(2n!) folded classes. The fraction of labeled tournaments not strongly connected is at most sum_{k=1}^{n-1} binom(n,k)2^{-k(n-k)}=o(1): a nonstrong board has a proper initial union of SCCs beating its complement; for k<=n/2 use binom(n,k)<=n^k and k(n-k)>=kn/2, then reflect the bound. Consequently at least (1-o(1))2^M/(2n!) strong folded classes.

The source's whole finite feature menu, after proper interpretation, has only exp(O(n log n)) possible values jointly: H, Aut, fiber, GS are at most n! or 2n!, the score multiset has at most binom(2n-1,n) possibilities, every degree or graph distance is <=M (the quotient edit graph diameter at most M), c3<=binom(n,3), loop count <=2n!*M, and all fixed-order sums/moments of neighbor H have size <=M(n!)^r for fixed r. Any fixed finite collection of such bounded integer features has only exp(O(n log n)) distinct profiles. Hence some common profile contains at least 2^{M-O(n log n)} pairwise inequivalent strong classes. More generally, covering all folded classes by q integer reads each with at most (n!)^C possible outcomes for fixed C demands q=Omega(n/log n), while polynomial-range reads require Omega(n²/log n); this is just the counting lower bound and does not imply existence of a matching algorithm.

The restriction to integer reads and bounded ranges is essential: a single arbitrary-precision encoding could pack all arcs into one real or integer. The argument is not a lower bound on an unrestricted graph-isomorphism oracle or on the full marked deletion deck.

## Archive and peer lenses

* [Finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8): a scalar score register helps typical fluctuation but can have huge fibers.
* [Invariant-cospectral twin separator](https://github.com/eliottcassidy2000/math/commit/30003192fbd196f5b86c93007adcbae8c42c3df5): finite twins motivate keeping the distinct scoring, adjacency and spectrum registers.
* [One-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183): compressing separate pair reads does not certify reconstruction.
* [Gauss's all-depth rooted count](https://github.com/eliottcassidy2000/each-problem/commit/8a7c09ad29efe534342f4a28a434c10b5eece789): a finite marked statistic may be exact while failing to supply the entropy of the new physical arcs.

No unrestricted Hamilton maximization or Chan–Pak theorem. This information barrier is a literal pigeonhole bound on the proposed finite profile, in the spirit of the user's arithmetic tensor geometry resource-budget theme.

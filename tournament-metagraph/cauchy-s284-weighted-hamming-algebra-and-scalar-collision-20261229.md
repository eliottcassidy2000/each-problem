# S284: exact weighted orbital algebra and invariant collisions

Source [S284](https://github.com/eliottcassidy2000/math/commit/f3ae31cc21b572fce00f22620cf1b7b9a80d1454) suggests a double-coset formula and says H, automorphism size, self-converse status mostly determine weights. Work in the full labelled tournament cube of dimension M=binom(n,2), not the fixed-spine chart; the latter has a related cube with only the spine-compatible reflection symmetry.

Let C,D be ordinary or converse-merged classes with labelled sizes l_C,l_D. For each r define W_r(C,D)=number of labelled ordered pairs of tournaments in C,D at physical Hamming distance r. Set L=diag(l_C). Then B_r=L^-1 W_r has row sum binom(M,r) and is the actual quotient of the Hamming distance-r operator. The class partitions are equitable: relabelling (and, for merged, all-bit complement) is a cube isometry transitive on each class. The ordinary quotient is not itself a 0-1 association scheme on classes, but the following is an **exact** algebra after the correct fiber normalization:
W_r L^-1 W_s = Σ_t p^t_rs W_t,
where p^t_rs=binom(t,(r-s+t)/2) binom(M-t,(r+s-t)/2), with nonintegral/out-of-range binomials zero. Indeed for a pair at distance t, choose which bits the intermediate tournament changes among the t differences and among M-t agreements. This is the standard binary Hamming intersection count. On each class-invariant function, applying and composing full cube distance operators is exactly composition of the matrices B_r. Multiplying on the left by L gives the displayed normalized rule.

In particular B_0=I, and
B_1 B_r=(r+1)B_(r+1)+(M-r+1)B_(r-1).
This determines every distance histogram W_r from W_1 and the fiber sizes, which are themselves determined by its row sums. So the one-step weighted metagraph contains all class-pair lifted distance histograms, though not the individual pair orbitals. The raw matrix products W_r W_s from older empirical scheme tests need not close, precisely because they multiply the hidden fiber sizes again. If the W_r span has linear dependencies there is no need for linear independence to apply this exact identity. None of this is a statement of edge-unweighted metric reconstruction.

## Double coset law

For ordinary classes fix x,y and stabilizers A,B in S_n. On each double coset A g B the distance d(x,gy) is constant. Its cardinality is |A||B|/|A∩gBg^-1|. Consequently
W_r(C,D)=n! Σ_{A g B: d(x,gy)=r} 1/|A∩gBg^-1|.
This follows by counting all g sending y to a target distance r and dividing by |B|, then multiplying by n!/|A|. Thus the unweighted number of restricted double cosets would be insufficient unless their stabilizer intersections are uniform. For converse-merged classes use the action of S_n times the central complement and the identical group-orbit proof, replacing n! by 2n!.

## Minimal explicit scalar collision, stable at all larger orders

Exhaustive ordinary-class checks at n=3..6 group unordered pairs of distinct classes by the unordered pair of triples (H, |Aut|, self-converse). Results:
[
  {
    "n": 3,
    "groups": 1,
    "collisions": 0,
    "positiveCollisions": 0,
    "example": [],
    "zeroExample": []
  },
  {
    "n": 4,
    "groups": 4,
    "collisions": 0,
    "positiveCollisions": 0,
    "example": [],
    "zeroExample": []
  },
  {
    "n": 5,
    "groups": 39,
    "collisions": 6,
    "positiveCollisions": 1,
    "example": [
      [
        "11:1:1|9:1:1",
        [
          {
            "x": 8,
            "y": 12,
            "w": 240,
            "t": 2,
            "h": [
              9,
              11
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              true,
              true
            ]
          },
          {
            "x": 10,
            "y": 12,
            "w": 120,
            "t": 1,
            "h": [
              9,
              11
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              true,
              true
            ]
          }
        ]
      ]
    ],
    "zeroExample": [
      [
        "1:1:1|9:1:1",
        [
          {
            "x": 0,
            "y": 8,
            "w": 120,
            "t": 1,
            "h": [
              1,
              9
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              true,
              true
            ]
          },
          {
            "x": 0,
            "y": 10,
            "w": 0,
            "t": 0,
            "h": [
              1,
              9
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              true,
              true
            ]
          }
        ]
      ]
    ]
  },
  {
    "n": 6,
    "groups": 372,
    "collisions": 100,
    "positiveCollisions": 3,
    "example": [
      [
        "11:1:0|9:1:0",
        [
          {
            "x": 8,
            "y": 12,
            "w": 1440,
            "t": 2,
            "h": [
              9,
              11
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              false,
              false
            ]
          },
          {
            "x": 8,
            "y": 25,
            "w": 0,
            "t": 0,
            "h": [
              9,
              11
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              false,
              false
            ]
          },
          {
            "x": 10,
            "y": 12,
            "w": 720,
            "t": 1,
            "h": [
              9,
              11
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              false,
              false
            ]
          },
          {
            "x": 10,
            "y": 25,
            "w": 0,
            "t": 0,
            "h": [
              9,
              11
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              false,
              false
            ]
          },
          {
            "x": 12,
            "y": 17,
            "w": 0,
            "t": 0,
            "h": [
              11,
              9
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              false,
              false
            ]
          },
          {
            "x": 12,
            "y": 21,
            "w": 0,
            "t": 0,
            "h": [
              11,
              9
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              false,
              false
            ]
          },
          {
            "x": 17,
            "y": 25,
            "w": 1440,
            "t": 2,
            "h": [
              9,
              11
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              false,
              false
            ]
          },
          {
            "x": 21,
            "y": 25,
            "w": 720,
            "t": 1,
            "h": [
              9,
              11
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              false,
              false
            ]
          }
        ]
      ]
    ],
    "zeroExample": [
      [
        "1:1:1|9:1:0",
        [
          {
            "x": 0,
            "y": 8,
            "w": 720,
            "t": 1,
            "h": [
              1,
              9
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              true,
              false
            ]
          },
          {
            "x": 0,
            "y": 10,
            "w": 0,
            "t": 0,
            "h": [
              1,
              9
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              true,
              false
            ]
          },
          {
            "x": 0,
            "y": 17,
            "w": 720,
            "t": 1,
            "h": [
              1,
              9
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              true,
              false
            ]
          },
          {
            "x": 0,
            "y": 21,
            "w": 0,
            "t": 0,
            "h": [
              1,
              9
            ],
            "a": [
              1,
              1
            ],
            "sc": [
              true,
              false
            ]
          }
        ]
      ]
    ]
  }
]
The first positive-positive count collision is n=5. Masks 8 and 10 each give strong self-converse tournaments of H=9, Aut order one; mask 12 gives a strong self-converse tournament of H=11, Aut order one. There are respectively two and one physical flips from 8 and 10 into class 12. Hence W_1 is 240 and 120, respectively, and the normalized weights differ by factor two. These are not collisions induced only by zero edges.

Add the same r singleton sources (ordinal padding) to all three five-site strong cores. H and Aut are unchanged; for r>0 all three become non-self-converse, and r=0 is the original example. A flip involving any new singleton either leaves the core unchanged or changes the SCC profile by merging into the core or creating another nontrivial SCC. It cannot create a different five-site strong core with exactly the same singleton padding. So the 2 versus 1 transition counts persist for every n>=5, while source/target scalar triples still agree. In the converse-merged graph the two source/target converse classes contribute equally, and a cross-sheet transition from a source-padded chart into a sink-padded chart with the same strong core size would require reversing every contact of a singleton across the core, impossible in one flip. The nonzero weights still have ratio two. Thus no deterministic function of these six scalar invariants can give the positive edge weights at any order n>=5.

Three archive lenses: [joint strong descent double cosets](https://github.com/eliottcassidy2000/math/commit/eeff5a34c14153c11ebc225d87ae72a7d986f671), [distance-one/two Krawtchouk shells](https://github.com/eliottcassidy2000/math/commit/a89f9d4a5bda9c76213e6a932ffc98b62afa339f), and [old broken Hamming scheme test](https://github.com/eliottcassidy2000/math/commit/30784f323cef6ceaa7284d9cb791ce97ede942bd). The [peer two-way sheet transport](https://github.com/eliottcassidy2000/each-problem/commit/1c9ffe54d0af8c453516c7f1742623bb21fc5fcf) similarly distinguishes correctly conditioned transitions from scalar totals. This is an exact weighted algebra and permanent scalar collision, not reconstruction of tournament classes or Chan-Pak/Gilbreath.

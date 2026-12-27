# S235 transfer: mirror resolutions retain a folded Hamilton register

Source: [S235 core transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session235_arc_pair_models_20261109/census/CORE_TRANSPORT.md). Companion [S234 reversing-involution test](https://github.com/eliottcassidy2000/each-problem/commit/82f231c6a1e79714f67fdcad519fd95f9e8af067). We use the complete archived core classification as input, and retain the individual orientation bit rather than only the weighted average.

## All-order mirror-resolution transform

Let D be a loopless semicomplete digraph of odd positive H with reversing involution tau. Delete the two arcs at each reciprocal pair to get E(D); this is isomorphism- and converse-equivariant. By the preceding fixed-path argument, tau has at most one fixed vertex. Its action on the set B of reciprocal unordered pairs has f fixed pairs and g exchanged pair-packets. Every fixed pair has its two vertices swapped. A tournament resolution exactly preserving tau chooses one of two orientations independently for each of the f+g packets, with the mirror direction forced at the second pair of an exchanged packet. Thus exactly 2^(f+g) named resolutions out of 2^(f+2g) preserve tau.

Call a Hamilton path mirror-fixed if applying tau and reversing the word returns the same path. Its form at even order 2m is

a_1,...,a_m,tau(a_m),...,tau(a_1),

where the first half consists of one chosen representative in each of the m vertex-pairs, in arbitrary order. At odd order 2m+1 the unique fixed vertex sits between the two halves. All arc tests occur in the first half and at the central contact; the second half is forced. Hence an exact m2^m-style subset-state dynamic program (m subsets and 2 signs per available endpoint, O(m^2 2^m) operations) counts fixed paths: state (used set of pairs,last signed representative), append one unused pair with either representative and weight its actual arc; at the end require the central arc to tau(last), or the arc to the fixed vertex for odd n. Initial states of one used pair have weight one. For m=0 the one-vertex path is fixed. This is not a count of all Hamilton paths, only the paths whose orbit under reverse-tau is singleton.

In a fixed path, every used reciprocal pair from a size-two packet is traversed with its partner; a fixed reciprocal pair can occur only at the even-order central step. Each used packet forces exactly one orientation bit (the other half agrees); the word uses no other orientation constraints. If u is the number of reciprocal arcs in this path, it uses ceil(u/2) packets. Summing the fixed-path count over the tau-preserving resolutions thus gives

    sum_R F_tau(R) = sum_{P fixed in D} 2^(f+g-ceil(u(P)/2)).

For the unrestricted resolutions, sum_R H(R)=sum_{P in D}2^(|B|-u(P)). Both identities follow by summing over the compatible orientation bits of each literal path. They are distinct transforms: a fixed path contributes two correlated arcs but only one mirror bit. The parity of F_tau(R) is odd for every mirror-preserving tournament resolution, by Redei and the path involution. In particular the weighted total is a sum of 2^(f+g) odd integers, not in general a single uniform fixed count.

## Exact converse-fixed source/decoded count

The three self-converse cores from S234 have (source H, decoded H, pair-packet type)=(7,1, one exchanged), (21,5,two fixed), (21,7,one exchanged). The complete marked fixed fibers over (7,1), (21,5), (21,7) respectively have OGFs x^4/(1-x^2), x^5/(1-x^2), x^5/(1-x^2) without loops, and 4x^4/(1-2x^2), 8x^5/(1-2x^2), 8x^5/(1-2x^2) allowing loops. All other self-converse H7/H21 joints vanish. The SCC order and its inverse decode justify this at every order. Two nontrivial SCCs with distinct source H cannot be paired under reversal.

## Literal replay and resolution bank

The records below include A, reversing permutation t, reciprocal pairs b in lexicographic order, W[u]=[all paths,mirror-fixed paths] and hist rows [resolution mask,H,preserves named t,F_t]. A set bit chooses the lower-numbered endpoint's outgoing direction. A non-preserving resolution's F_t is still defined as the number of its paths individually invariant under reverse-t, not an orbit count for that resolution. All padding singleton arcs preserve the path count and the mirrored singleton padding preserves the fixed-path count.

```json
[
  {
    "h": 7,
    "n": 4,
    "A": [
      [
        0,
        0,
        1,
        1
      ],
      [
        1,
        0,
        1,
        1
      ],
      [
        0,
        1,
        0,
        1
      ],
      [
        1,
        0,
        0,
        0
      ]
    ],
    "t": [
      2,
      3,
      0,
      1
    ],
    "b": [
      [
        0,
        3
      ],
      [
        1,
        2
      ]
    ],
    "W": {
      "0": [
        1,
        1
      ],
      "1": [
        2,
        0
      ],
      "2": [
        4,
        2
      ]
    },
    "hist": [
      [
        0,
        5,
        true,
        3
      ],
      [
        1,
        3,
        false,
        1
      ],
      [
        2,
        3,
        false,
        1
      ],
      [
        3,
        1,
        true,
        1
      ]
    ]
  },
  {
    "h": 21,
    "n": 5,
    "A": [
      [
        0,
        1,
        1,
        1,
        0
      ],
      [
        0,
        0,
        1,
        1,
        0
      ],
      [
        0,
        1,
        0,
        1,
        1
      ],
      [
        1,
        0,
        0,
        0,
        1
      ],
      [
        1,
        1,
        0,
        0,
        0
      ]
    ],
    "t": [
      3,
      2,
      1,
      0,
      4
    ],
    "b": [
      [
        0,
        3
      ],
      [
        1,
        2
      ]
    ],
    "W": {
      "0": [
        5,
        3
      ],
      "1": [
        12,
        0
      ],
      "2": [
        4,
        0
      ]
    },
    "hist": [
      [
        0,
        13,
        true,
        3
      ],
      [
        1,
        9,
        true,
        3
      ],
      [
        2,
        15,
        true,
        3
      ],
      [
        3,
        11,
        true,
        3
      ]
    ]
  },
  {
    "h": 21,
    "n": 5,
    "A": [
      [
        0,
        0,
        1,
        1,
        0
      ],
      [
        1,
        0,
        1,
        1,
        0
      ],
      [
        0,
        1,
        0,
        1,
        1
      ],
      [
        1,
        0,
        0,
        0,
        1
      ],
      [
        1,
        1,
        0,
        0,
        0
      ]
    ],
    "t": [
      2,
      3,
      0,
      1,
      4
    ],
    "b": [
      [
        0,
        3
      ],
      [
        1,
        2
      ]
    ],
    "W": {
      "0": [
        7,
        1
      ],
      "1": [
        10,
        0
      ],
      "2": [
        4,
        2
      ]
    },
    "hist": [
      [
        0,
        15,
        true,
        1
      ],
      [
        1,
        13,
        false,
        1
      ],
      [
        2,
        13,
        false,
        1
      ],
      [
        3,
        11,
        true,
        3
      ]
    ]
  }
]
```

For H=7 the mirror-preserving resolutions have (H,F)=(5,3),(1,1), so 4 fixed paths summed across the two resolutions; this is 2*1+2*1 from W. For H=21/decoded5 all four resolutions preserve t and have H=13,9,15,11, each with F=3. For H21/decoded7 the two named mirror resolutions have (15,1),(11,3), while the two nonpreserving choices have H13. In the first order-five board the mirror-fixed register cannot distinguish any resolution despite different H. In the other it distinguishes the two named mirror resolutions.

Census method: for each of the three explicit matrices enumerate all n! permutations, test the n-1 arcs, classify by reciprocal-arc usage and whether reverse(t(P))=P. Repeat for the four bit masks. The formula predicts exactly 4, 12, 4 fixed-path sums in the three cases; full unrestricted H sums are 12,48,52. These are literal finite checks on the archived catalog, not an independent classification.

Archive lenses: [apex-resolution histogram](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/lagrange-semicomplete-apex-resolution-histogram.md), [square-zero endpoint port](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/littlewood_hamilton_defect_endpoint_port_transfer_20261212.md), [harmonic octave resolution](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/harmonic_transformer_s144.py). Parallel to the [balanced guard construction](https://github.com/eliottcassidy2000/each-problem/commit/e05b673cdd2d0403877de7ae991f50381a42d76d), preserve a named signed contact rather than a scalar count. Chan–Pak remains open.

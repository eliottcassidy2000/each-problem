# Relative H2: correct quotient ranks and census

Source [Opus S43](https://github.com/eliottcassidy2000/math/commit/52e525137cb5a0c9f2a9652979444674dec77228). The archive's summary says all H2(T,T-v) vanish in the tested range. The actual [script](https://github.com/eliottcassidy2000/math/blob/52e525137cb5a0c9f2a9652979444674dec77228/04-computation/beta2_relative_correct.py) explicitly acknowledges it has not computed the relative boundary ranks and returns only absolute Betti values, relative chain dimensions, and Euler characteristic. It separately tests inequality of absolute H1 dimensions, not the inclusion map. We compute the genuine relative boundary instead.

For a distinct-vertex path chain complex let A_k(T) be allowed paths, J_k its forbidden boundary rows and D_k its full boundary matrix. Fix v. Let P_k retain the rows of D_k corresponding to *allowed* (k−1)-faces containing v. A chain in Ω_{k−1}(T) projects to zero in the quotient iff its components on those rows vanish, since Ω_{k−1}(T)∩A_{k−1}(T-v)=Ω_{k−1}(T-v). The rank of the true relative boundary is consequently

    rank d_k^rel = rank [J_k; P_k] − rank J_k.

Indeed this is the rank of P_k restricted to ker J_k; Ω_k(T-v) is already in that kernel and maps to zero in the relative target. (No subtraction of absolute boundary ranks.) And dim Ω_2^rel=|A_2(T)|−rank J_2(T)−|A_2(T-v)|+rank J_2(T-v). Therefore dim H2(T,T-v) is this dimension minus the displayed ranks for k=2 and 3.

## Minimal integral counterexample

Take a directed 3-cycle and append a sink v. Parent is contractible, since appending v cones every path. Child has H1=Z. In the relative complex, the three cone edges [a,b,v],[b,c,v],[c,a,v] sum to a nonzero 2-cycle, with no relative 3-chain (a 3-path ending at v would require a transitive directed 2-path on the child, which the directed triangle lacks). Hence H2(T,T-v)=Z. This is not a counterexample to **absolute** H2=0. Its mirror is a source over a directed triangle.

## Exact finite census

Use F2 bitset elimination on the raw stacked matrix above; root fixed at 0 without loss of symmetry. Retain the rank of the forbidden rows restricted to columns avoiding 0 as the child rank. Enumerate all 2^choose(n,2) labeled boards, count nonzero relative groups. Results:
[
  {
    "n": 3,
    "hist": {
      "0": 8
    },
    "oneWitness": null
  },
  {
    "n": 4,
    "hist": {
      "0": 60,
      "1": 4
    },
    "oneWitness": {
      "mask": 16,
      "arcs": [
        [
          1,
          0
        ],
        [
          2,
          0
        ],
        [
          3,
          0
        ],
        [
          2,
          1
        ],
        [
          1,
          3
        ],
        [
          3,
          2
        ]
      ],
      "omega2": 3,
      "r": [
        2,
        0
      ]
    }
  },
  {
    "n": 5,
    "hist": {
      "0": 856,
      "1": 168
    },
    "oneWitness": {
      "mask": 64,
      "arcs": [
        [
          1,
          0
        ],
        [
          2,
          0
        ],
        [
          3,
          0
        ],
        [
          4,
          0
        ],
        [
          2,
          1
        ],
        [
          3,
          1
        ],
        [
          1,
          4
        ],
        [
          3,
          2
        ],
        [
          4,
          2
        ],
        [
          4,
          3
        ]
      ],
      "omega2": 6,
      "r": [
        3,
        2
      ]
    }
  },
  {
    "n": 6,
    "hist": {
      "0": 26880,
      "1": 5888
    },
    "oneWitness": {
      "mask": 256,
      "arcs": [
        [
          1,
          0
        ],
        [
          2,
          0
        ],
        [
          3,
          0
        ],
        [
          4,
          0
        ],
        [
          5,
          0
        ],
        [
          2,
          1
        ],
        [
          3,
          1
        ],
        [
          4,
          1
        ],
        [
          1,
          5
        ],
        [
          3,
          2
        ],
        [
          4,
          2
        ],
        [
          5,
          2
        ],
        [
          4,
          3
        ],
        [
          5,
          3
        ],
        [
          5,
          4
        ]
      ],
      "omega2": 10,
      "r": [
        4,
        5
      ]
    }
  }
]

Full marked-pair counts are 16 at n=4, 840 at n=5, and 35328 at n=6. This matches the archived n=5 inequality count; the computation actually measures the quotient chain complex. All groups in this finite F2 census have dimension 0 or 1. The n=4 example is integral. The all-root relative-vanishing premise is false; using some good root or proving exactness of the connecting map remains necessary. This is consistent with the [cyclic-apex special case](https://github.com/eliottcassidy2000/each-problem/commit/0e02a26918893e535f2e18403dd4edc86b222695), where the relative H2 vanishes for a different root architecture.

Algorithm for reproducibility: build the allowed paths through length 3, give each possible deletion face a row index, and represent columns as bitsets. For J keep only forbidden rows, for the stack keep forbidden rows plus allowed rows containing v. Gaussian elimination: while x≠0, pivot on least set bit b=x&−x; XOR the existing pivot with leading b or retain x as the pivot. The child forbidden columns are the original J columns with v absent; row coordinates are inherited. Compute the dimension formula for each board. This is direct, characteristic-two exact, and doesn't presume absolute H2=0.

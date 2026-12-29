# S275: complement quotient and exact signed path memory

[Source S275](https://github.com/eliottcassidy2000/math/commit/b4eb3b6a1f7624dcb180a370ff184b624ecc52c8) corrects the terminology: all-bit complement is a pairing; one-bit flip is a move. In the full labelled tournament cube of dimension M=binom(n,2), complement has Hamming distance M, not 1 except n=2. For M>=3 the quotient F_2^M/<1> is a 2-cover by one-coordinate edges. Its generators have exactly the single binary relation sum_i e_i=0. A closed named flip walk lifts to the opposite sheet iff every coordinate was flipped an odd number of times. The shortest sheet-changing walk has length M. With physical Hamming distance d, folded distance is L=min(d,M-d); between distinct nodes there are L! geodesics for a unique shortest lift and 2L! for a tie. Fixed-spine chord complement is not necessarily full converse.

## Exact signed memory in the isomorphism quotient

Let C be ordinary tournament classes, c the converse involution, and P_ij count physical flips from one representative of i to class j. The count is independent of the representative and P_{ci,cj}=P_ij. Row sum is M and detailed balance with orbit sizes l_i gives l_i P_ij=l_j P_ji. Choose a plus class i for each nonfixed converse pair. Steps between paired classes give the 2x2 matrix [[P_ij,P_{i,cj}],[P_{i,cj},P_ij]], diagonalized in the symmetric and antisymmetric basis. Define s_ij=P_ij+P_{i,cj} and a_ij=P_ij-P_{i,cj}. For a prescribed sequence of paired merged classes starting on plus, total flip-word count is product s and terminal plus-minus count difference is product a. Terminal counts are the half sum and difference. If total is nonzero, conditional signed bias is product(a/s); half its absolute value is total variation from a fair terminal sheet. Changing plus conventions at an intermediate class reverses two signs and leaves their product unchanged. This is a weighted signed voltage rather than a deterministic sign edge.

For a path whose endpoints are paired but which passes through a self-converse class, the terminal bias is exactly zero: the outgoing row is converse-symmetric and the remaining transition product preserves this symmetry. The observer at a self-converse node has lost the old sheet entirely. The even block is the converse-merged quotient including fixed classes; odd block lives only on paired classes and both inherit weighted self-adjointness. No claim is made that named physical flips are recovered from such class observations. The labelled folded cube differs from this class quotient.

## Exact finite census

Enumerate the signed-permutation orbits of the full 2^M labelled cube and test coordinate flips of one representative per ordinary class. For every oriented source-target pair of paired merged classes (including loops) count the two kinds of one-step outcomes. Results:
[
  {
    "n": 3,
    "classes": 2,
    "fixed": 2,
    "paired": 0,
    "signedEdges": 0,
    "ambiguous": 0,
    "zero": 0,
    "examples": []
  },
  {
    "n": 4,
    "classes": 4,
    "fixed": 2,
    "paired": 1,
    "signedEdges": 0,
    "ambiguous": 0,
    "zero": 0,
    "examples": []
  },
  {
    "n": 5,
    "classes": 12,
    "fixed": 8,
    "paired": 2,
    "signedEdges": 4,
    "ambiguous": 0,
    "zero": 0,
    "examples": []
  },
  {
    "n": 6,
    "classes": 56,
    "fixed": 12,
    "paired": 22,
    "signedEdges": 183,
    "ambiguous": 15,
    "zero": 12,
    "examples": [
      [
        18,
        18,
        22,
        1,
        1
      ],
      [
        18,
        20,
        26,
        1,
        1
      ],
      [
        20,
        18,
        22,
        1,
        1
      ],
      [
        20,
        24,
        28,
        1,
        1
      ],
      [
        24,
        20,
        26,
        1,
        1
      ]
    ]
  }
]
At n=5 all available paired-to-paired steps have a deterministic sign. First ambiguous steps occur at n=6; e.g. mask 18 has exactly one flip into its own ordinary class and one into its distinct converse class (mask 22), using lexicographic pairs i<j with set bits reversing the transitive orientation. Thus staying at the same merged node can erase all sheet memory in a single step. There are 15 ordered ambiguous entries, 12 of which erase the bias entirely at n=6. These are ordinary isomorphism classes, not Hamilton count bins.

Three archive lenses: [Petersen signed covers](https://github.com/eliottcassidy2000/math/commit/31983b85d9de5317e0065d9f9c2445d7b07627c8), [two-cycle reflection voltage](https://github.com/eliottcassidy2000/math/commit/82cbba7857355729633a1439b2285814eff64ea3), [Paley two-sheet recurrence](https://github.com/eliottcassidy2000/math/commit/e080bc3aa7c04582e61483db1399637656432e3a). The [peer prime neutral-read exploration](https://github.com/eliottcassidy2000/each-problem/commit/a80955e240a478680e45a9d04bf4aa1d6f5cd7c1) retains literal contacts; here the extra retained endpoint is the ordinary converse sheet. No general Chan-Pak or Gilbreath result follows.

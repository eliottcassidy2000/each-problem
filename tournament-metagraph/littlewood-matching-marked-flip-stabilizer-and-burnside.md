# Matching-marked flip stabilizers: exact partition code and Burnside law

Source: [Opus S242](https://github.com/eliottcassidy2000/math/commit/cf8d7b3a2d1d85b9a4c0b57861fd5e77ba3d650f). This extends the single-arc reversal orbit question to a named matching, rather than assuming the archived factorial formula. The marks are individually named, and the underlying tournament is unlabelled away from them.

**Theorem.** Fix k disjoint named unoriented pairs in an n-vertex tournament; write p=n−2k. After taking marked isomorphism classes, reversing any subset of the k arcs defines an action of F₂^k. For a class T, its stabilizer is a direct sum of repetition codes on disjoint subsets of the k marks. Construct it as follows:

* Name the ends of each pair by the actual arc direction in T. Pin a mark to 0 if some unmarked vertex sees its two endpoints differently.
* For each pair of marks, inspect their 2×2 binary cross-contact matrix. Its row/column swap stabilizer is one of: the whole F₂² (two constant matrices); the row-only subgroup (two matrices); the column-only subgroup (two); the simultaneous-swaps subgroup (two checkerboards); or zero (eight). Translate these into no constraint, one pin, one pin, an equality, or two pins respectively.
* Form the graph of equality constraints and propagate all pins. Each unpinned connected component yields exactly one independent nonzero flip generator, namely its indicator. In particular, simultaneous flips may survive without either individual flip surviving.

**Proof.** An isomorphism between T and its marked flip at subset S swaps exactly the endpoints in S, and fixes the other marked endpoints. Its permutation τ on the unmarked sub-tournament is an automorphism of that tournament. All automorphisms of tournaments have odd order: a nontrivial involution would exchange the endpoints of a directed edge. Raise the isomorphism, viewed as a permutation, to the odd order of τ. Each pair flip commutes with this permutation action on unordered edges, so the same odd power still carries T to its S-flip, and now fixes all unmarked vertices. Thus the pure product of marked transpositions works if and only if an arbitrary marked isomorphism works. The incident-edge and cross-contact conditions above are exactly the remaining requirements. Enumeration of the 16 two-by-two matrices proves the list (a matrix invariant under both row and column swaps is constant; simultaneous swap alone gives a checkerboard). The equalities and pins are precisely a repetition-code decomposition. QED.

**Exact fixed-class counts.** Define R(N,r) as the number of tournaments with r individually named distinct vertices, up to isomorphisms fixing those names, with no constraints on the named vertices' mutual arcs. For a specified j-element subset S of the k marks,
[
 F_{n,k}(j)=2^{inom j2-(k-j)}R(n-j,2k-j).
]
Pure endpoint swaps force each toggled pair to have identical contacts to every remaining singleton; contract that pair. Between two toggled pairs the two independent orientation bits are the diagonal and off-diagonal entries (four choices), rather than the two choices for the edge of the contracted tournament. This contributes one extra binary bit per pair of contracted marks. The internal orientation of each untoggled marked pair is fixed by naming its source and target; fixing the k−j named arcs reduces R by exactly 2^{k−j}, since independently reversing those arcs commutes with the unmarked permutation action. The internal orientation of each contracted pair is canonical under expansion. This gives a bijection with the stated constrained objects. In particular the total cube-orbit count (not the number of edges of the simple unmarked metagraph) is
[
 2^{-k}sum_{j=0}^k inom kj F_{n,k}(j).
]
For k=1 the nontrivial fixed count is R(n−1,1), not (n−2)!. For k=2, nontrivial joint fixed count is 2R(n−2,2); the individual fix counts are R(n−1,3)/2.

**Random named matchings.** On a uniformly random labelled board with k marked internal orientations held fixed, probability that a specified subset of j marks stabilizes the class equals
[
 2^{-jp-2j(k-j)-2inom j2}.
]
Indeed each contact with a singleton costs one bit if that mark is toggled, each cross matrix between a toggled and an untoggled mark costs two bits, and each cross matrix between two toggled marks costs two bits. The constraints are on disjoint random blocks. Consequently the expected Hamming weight enumerator of the stabilizer is `sum_j binom(k,j) 2^(-jp-2j(k-j)-j(j-1)) z^j`. This records a joint orbit statistic rather than assigning independent probabilities to the individual flips.

**Exact replay.** Enumerate all orientations of unmarked edges while fixing each marked edge from endpoint 2i to 2i+1. For each mask s, swap those endpoints and test equality of every nonmark arc. Record the log₂ stabilizer size and count fixed tests by weight. The exhaustive histograms (indexed by dimension 0..k) and fixed-test totals are:
```json
[
  {
    "k": 1,
    "p": 0,
    "boards": 1,
    "hist": [
      0,
      1
    ],
    "fix": [
      1,
      1
    ]
  },
  {
    "k": 1,
    "p": 1,
    "boards": 4,
    "hist": [
      2,
      2
    ],
    "fix": [
      4,
      2
    ]
  },
  {
    "k": 1,
    "p": 2,
    "boards": 32,
    "hist": [
      24,
      8
    ],
    "fix": [
      32,
      8
    ]
  },
  {
    "k": 2,
    "p": 0,
    "boards": 16,
    "hist": [
      8,
      6,
      2
    ],
    "fix": [
      16,
      8,
      4
    ]
  },
  {
    "k": 2,
    "p": 1,
    "boards": 256,
    "hist": [
      192,
      56,
      8
    ],
    "fix": [
      256,
      64,
      16
    ]
  },
  {
    "k": 2,
    "p": 2,
    "boards": 8192,
    "hist": [
      7168,
      960,
      64
    ],
    "fix": [
      8192,
      1024,
      128
    ]
  },
  {
    "k": 3,
    "p": 0,
    "boards": 4096,
    "hist": [
      3312,
      680,
      96,
      8
    ],
    "fix": [
      4096,
      768,
      192,
      64
    ]
  },
  {
    "k": 3,
    "p": 1,
    "boards": 262144,
    "hist": [
      237440,
      23104,
      1536,
      64
    ],
    "fix": [
      262144,
      24576,
      3072,
      512
    ]
  }
]
```

Connections: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [fixed-sign orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b). The [semilinear orientation census](https://github.com/eliottcassidy2000/each-problem/commit/a06498bbf54e491ad4ba9328c7eba3d05213ef94) uses the same obstruction from a physical flip of a pair. Unlike the unlabelled metagraph or the full Chan–Pak problem, here marks remain fixed throughout; forgetting them may introduce additional collisions.

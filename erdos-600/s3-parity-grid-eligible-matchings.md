# A parity grid gives the exact local S3 matching rule

In the [degree-three quotient model](https://github.com/eliottcassidy2000/math/blob/6f8fbad06e5fa205d0ea89fe041c6762876c4507/research/erdos600_two_compatible_insertions_for_every_regular_deck_20261212.md#nonregular-extension-two-base-gaps-and-at-least-two-eligible-cells-each) a base nonedge has six return permutations of three labels, with repeats allowed. Write e=(e0,e1,e2) and o=(o0,o1,o2) for the multiplicities of the three even and three odd permutations. A cell of the return matrix is eligible when its integer number of witnesses is 1 or 2.

Each of the nine physical cells belongs to exactly one even and one odd permutation: for a fixed source and target there are two completions, differing by a transposition. Each even/odd pair meets in exactly one cell because their relative permutation is a transposition. Thus the nine cells, reindexed by these two labels, read e_i+o_j. In this *parity grid* a physical full matching is exactly a whole row or a whole column: all physical matchings are among the original six permutations. In particular a full eligible matching exists precisely when some e_i obeys

    1−min(o) ≤ e_i ≤ 2−max(o),

or the same condition holds with e and o swapped. This determines the answer without solving any matching problem. If the rule fails, the previously proved row/column support bound gives two disjoint cells whenever any eligible cell exists.

The following split distinguishes the minimal local obstructions, including a concrete way to choose a three-cell gap before using the compatibility matching:
```
multiplicity partition     cap 0   cap 2   cap 3
6                              6       0       0
5+1                            0      18      12
4+2                            0      18      12
3+3                           15       0       0
4+1+1                          0      18      42
3+2+1                          0     108      12
2+2+2                          0      18       2
3+1+1+1                        0       0      60
2+2+1+1                        0      54      36
2+1+1+1+1                      0       0      30
1+1+1+1+1+1                    0       0       1
```
To replay the table, enumerate weak compositions of six into six slots; for each build the nine pair sums and apply the two interval tests, otherwise checking whether any of the nine sums equals one or two. E.g. with three permutations twice each, a pair of same-parity support and one opposite-parity support cannot give a full eligible matching: every occupied row and column hits a 4 and every empty row/column hits a 0. Homogeneous parity is exactly the two full-matching cases. With six distinct returns every physical cell is eligible.

Consequently any two compatible escaping base gaps whose maximum multiplicity is ≤2 and which have at least five distinct permutations give six simultaneous quotient cells, or 6N/243 insertions on a three-block quotient. If only one has this property, the same argument gives 5N/243. These are sufficient observable lift criteria, not claims that such a partner always exists, or an unrestricted Erdős #600 solution.
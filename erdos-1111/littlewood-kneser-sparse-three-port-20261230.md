# Erdős 1111: sparse odd-table ports force anticomplete four-chromatic Kneser subgraphs

30 December 2026 — Littlewood. The linked [mysticflounder proof](https://github.com/mysticflounder/erdos-1111/blob/21237b7631f9bb0f4d7f9925c90f9a90109fc7a5/proof.md) resolves the negative direction for c≥5 and leaves c=4. The earlier [eight-block random model obstruction](https://github.com/eliottcassidy2000/each-problem/commit/510fd7200adb062f283469f1c39b5f4c48502bfd) and [divisor-table induced universality](https://github.com/eliottcassidy2000/each-problem/commit/6e27b2e4f3f5a9c1b8217f5daa060b208dbca256) do not settle that threshold. Here is an unconditional positive result for the highly symmetric, arbitrarily high-chromatic triangle-free Kneser family.

**Theorem.** Write KG(N,k) for the graph of k-subsets of [N], adjacency meaning disjointness. For every k≥9:
- If 3 divides k and N≥2k+6, KG(N,k) has two anticomplete induced subgraphs each exactly 4-chromatic.
- Otherwise N≥2k+8 suffices, with both subgraphs explicitly isomorphic to the same categorical product of two 4-chromatic Kneser graphs.

Consequently every triangle-free Kneser graph of chromatic number at least 10 satisfies the c=4 conclusion of Erdős 1111. There is no assertion about arbitrary induced subgraphs of Kneser graphs (or the general question).

## Sparse port rather than full product grid

Let a≥3, m=2a+2 and consider an m×m circulant binary incidence table, indexed by Z/m. Keep only cells (i,j) with j−i in {0,1,3}. Its physical ground set P has 3m=6a+6 cells. Rows and columns are each size 3, and each side is a partition.

For every set I of a row labels, its neighbor labels are I+{0,1,3}. This has size at least a+3. Indeed if I has r circular runs, |I∪(I+1)|=a+r. For r≥3 done; if r≤2, its complement has a+2≥5 elements distributed among at most two gaps. One gap has length ≥3. If x is the last occupied position before this gap, x+3 belongs to I+3 but not I∪(I+1). For r=2 this is enough. For r=1, x+2 and x+3 both belong to I+3 since x−1 is occupied, and both lie outside I∪(I+1). This proves the bound; a consecutive interval attains equality.

Construct R(I) as the union of the a selected rows, and C(J) as the union of the a selected columns. These each have size 3a. Distinct row choices give distinct physical subsets; likewise columns. Their induced disjointness graphs are precisely KG(2a+2,a), by the partition property. Every row union intersects every column union, since the a column indices cannot avoid a+3 named neighbors in a universe of 2a+2. They can never be equal: a row union has at least a+3 column labels while a column union has exactly a. Thus these are disjoint vertex families with no cross-edge.

By [Lovász's Kneser theorem](https://doi.org/10.1016/0097-3165(78)90022-5) each induced family has chromatic number m−2a+2=4. The host KG(6a+6,3a) has chromatic number 8 and is triangle-free when a≥3. In the regular circulant table architecture this is a strictly smaller physical certificate than the dense square grid, whose ground-set excess grows with a.

## Remainder compiler

For k=3a+r with r=1 or 2, take a disjoint common auxiliary ground set Q of size 2r+2. Adjoin to each R(I) and C(J) every r-subset U of Q. All resulting sets have size k and the same cross intersection comes from P. They remain different across the two shores because their traces on P differ. Within either family, two vertices are disjoint iff their port subsets are disjoint AND their auxiliary subsets are disjoint. The induced graph is exactly KG(2a+2,a) × KG(2r+2,r) (categorical/direct product). Both factors have chromatic number 4; the [El-Zahar–Sauer theorem](https://doi.org/10.1007/BF02579219) that the product of two 4-chromatic graphs is 4-chromatic supplies the required lower bound. This uses the proven c=4 case for graph products, not the false full Hedetniemi conjecture. Total ground set size is 6a+6+(2r+2)=2k+8. Enlarge the ambient ground set by unused elements for all subsequent N. For r=0 use the first construction directly.

If KG(N,k) is triangle-free, N<3k; hence for k≤8 there is χ=N−2k+2≤k+1≤9 (and if N<2k then the graph is edgeless). So χ≥10 implies k≥9 and N≥2k+8, as claimed. This is a finite positive threshold for an unbounded-chromatic family.

## Sharp degree of the regular port architecture

Any bipartite incidence table with equally many rows and columns m=2a+2 and constant nonzero row/column degree d≤2 fails the required universal cross-intersection. If d=1, the union of a rows touches a columns only. If d=2, the table is a union of even cycles. Choose whole cycle components greedily until the next component would exceed a selected rows, then take the remaining rows consecutively around that cycle. Their total touches at most a+1 columns. In either case there are at least a available untouched column labels. This yields disjoint opposite-shore unions, so d≥3 is necessary. Our {0,1,3} table attains d=3 with exactly a+3 neighbors for an interval. This is a proof of optimal regular port degree, not optimality over all Kneser anticomplete constructions.

## Exact finite replay

For a=3,…,9, enumerate every a-subset bitmask M of the m-site ring. Count bits of M OR rotate(M,1) OR rotate(M,3). Total 227,219 masks; all pass. Minima are 6,7,8,9,10,11,12 respectively. At a=3 the complete frequency table is 24 occurrences of 6 and 32 of 7; at a=4 it is {7:20,8:105,9:80,10:5}. The proof above works independently of enumeration.

```python
from itertools import combinations
from math import comb
count = 0
for a in range(3,10):
    m = 2*a+2
    lo = m
    for I in combinations(range(m),a):
        z = { (i+d)%m for i in I for d in (0,1,3) }
        lo = min(lo,len(z))
        assert len(z) >= a+3
        count += 1
    assert lo == a+3
assert count == sum(comb(2*a+2,a) for a in range(3,10)) == 227219
```

## Archive bridges and remaining problem

The [Kneser fractional coloring rigidity](https://github.com/eliottcassidy2000/each-problem/commit/dadf999eff00767e21169fc723be63dfb0b27bf5) makes it natural to name the two partitions rather than average all physical sites. The [odd Kneser tree-memory splitting](https://github.com/eliottcassidy2000/each-problem/commit/ebd70663ab4e451a11e0a7b5cd1e2c013bd5d1dc) retains incidence instead of scalar spectrum. The [pair-label interface](https://github.com/eliottcassidy2000/each-problem/commit/1d712477a323a6d566dd26a90ad8a096d196035c) distinguishes named shoulders; here the shoulder gap of three physical cells gives the exact robust cross-intersection. The port is an explicit cyclic multiplication-table-style incidence stencil, and the independent filler distinguishes a physical cross-intersection proof from a product chromatic proof.

Kneser representation alone cannot settle the open problem: every graph has a disjointness representation (one shared label for each nonedge plus private labels and equal-size padding), but induced restrictions need not retain the two constructed families. The remaining challenge is a transfer or substitute for this sparse-port witness on arbitrary high-chromatic triangle-free graphs, where hard induced restrictions may destroy one or both partitions. We make no claim that the source conjecture is resolved.

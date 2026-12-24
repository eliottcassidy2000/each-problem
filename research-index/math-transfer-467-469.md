# Math transfer 467–469: the mod-42 cuboid is a coordinate system, not a forbidden-value sieve

The pinned manifest sources are [S116n3](https://github.com/eliottcassidy2000/math/commit/a757bfbbfd7762b3a52615bde414203d767aeb23), [S116n4](https://github.com/eliottcassidy2000/math/commit/b5b5f63552ceade2a0f34e074b8820fb157d8f6c), and [S116n5](https://github.com/eliottcassidy2000/math/commit/99d6b122dbcee9b97c70c65b4a8a1f68fd1274be).

- S116n3: CRT gives the reported 21-, 14-, and 6-step cycles. Each individual cycle covers its fixed-coordinate fiber, not all 42 residues. The odd slice can naturally label the *unordered* pairs of the seven-point circle: (distance class ±(v−u), midpoint (u+v)/2 mod 7). This does not supply their tournament orientations.
- S116n4: an equality H=1+2a_1+4a_2+… does not by itself prescribe a_1=(H−1)/2 (for H=7 the nonnegative choice (a_1,a_2)=(1,1) also satisfies the equation). A geometric restriction must do separate work.
- S116n5: the Eisenstein discriminant is −3, with 3 ramified, and the split/inert classifications for rational primes other than 3 are as stated. The number of CRT axes does not control the absent Hamilton counts. In fact every odd CRT address occurs at order seven, and infinitely often as a residue of *distinct* attained counts.

## Exact finite certificate

Index the directed pairs by i<j in lexicographic order, placing i→j when the corresponding zero-indexed bit is 1. For each mask below the standard subset recurrence P(S,v)=∑ P(S−{v},u) over u→v gives H=∑_v P([7],v), with singleton entries 1. The rows are ordered by odd residue 1,3,…,41.

```
466814 43
1851740 129
234644 131
484509 91
1208038 51
78205 53
542640 97
1283866 15
1026894 101
377029 103
1222314 105
206337 65
1394540 109
738488 111
1753271 29
1760146 115
1783615 33
504555 77
1446194 121
1750863 81
269590 83
```

In particular 91 and 105 hit addresses 7 and 21 directly. The mask in the first row has 43 paths. Ordinal sums with k copies multiply the path count by 43^k, proving infinitely many distinct realizations of every odd address, even at the common orders 7(k+1). Even addresses are excluded by Rédei's parity theorem. This only refutes using the residue for forbidden *exact values*; it makes no assertion that 7 or 21 themselves are Hamilton path counts.

Next manifest entry: 470.

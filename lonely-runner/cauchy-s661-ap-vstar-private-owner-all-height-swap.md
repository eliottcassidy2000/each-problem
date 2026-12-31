# S661: complete all-height AP/Vstar one-runner reattachment via private owner cells

The [actual S661 strategy atlas](https://github.com/eliottcassidy2000/math/commit/fd9c87ff40e9670e159a3d22c1835e7cbb3ffb6f) proposes paired deletion derivatives. The [actual AP/Vstar source](https://github.com/eliottcassidy2000/math/blob/22c580d70f20a35514cd120b183f17fd00bc8d16/04-computation/lrc_n14_carry_conservativity_s611.py#L54-L65) specifies the two 13-runner banks. At h=1/14, we give a fully exact, ALL-HEIGHT single-speed reattachment classification for both. For Vstar in particular, bounded carry probes are unnecessary.

Let P_i be the strict safe set for the bank after deleting speed v_i, i.e. times at which every other runner has distance >h. It is a finite union of disjoint open intervals. Since the original bank has M=h, these are exactly its private owner windows away from boundary collisions (the deleted runner was the only possible obstruction). For a replacement w to keep M<=h, its closed bad set must cover every P_i interval. Bad components each have length 2h/w, separated by positive safe gaps, so any connected private interval of length L implies w<=2h/L. Use the longest private component. No large-speed search is needed and all integer replacements, including repetitions, are included.

## Exact table
Each row is deleted speed, number of private open intervals in [0,1], longest interval length, cap, and the COMPLETE list of positive integer replacements with no strict-safe time at h.

```
AP=(1,...,13)
1  2  1/28    4   [1]
2  2  11/728  9   [2]
3  4  1/84   12   [3]
4  4  9/1232 19   [4]
5  8  1/140  20   [5]
6  4  5/1848 52   [6]
7  6  3/208   9   [7]
8  4  2/147  10   [8]
9  6  1/91   13   [9]
10 4  4/637  22   [10]
11 10 1/112  16   [11]
12 4  1/245  35   [12,24]
13 12 1/168  24   [13]

Vstar=(1,2,3,4,5,6,7,8,9,10,11,13,24)
1  4  3/112   5   [1]
2  2  11/728  9   [2]
3  4  1/84   12   [3]
4  4  9/1232 19   [4]
5  8  11/1680 21  [5]
6  4  1/176  25   [6]
7  6  17/1008 8   [7]
8  8  11/2352 30  [8]
9  6  1/91   13   [9]
10 4  4/637  22   [10]
11 10 1/112  16   [11]
13 12 1/112  16   [13]
24 4  1/245  35   [12,24]
```
Both listed nontrivial replacements interchange the two known floor banks, because their primitive 1/14 times are safe. Every other positive integer replacement is strictly loose. Every deletion has positive strict-safe measure, so both are irredundant floor obstructions. The AP branch independently agrees with the earlier single-swap theorem; the Vstar full-height branch is the new complementary classification. Common scaling preserves this result whenever the replacement is also scaled; a nonintegral divided speed is a separate question.

## Exact replay
Use rational interval clipping, starting C=[(0,1)]. For each retained integer v intersect each open cell (a,b) with every ((j+h)/v,(j+1-h)/v), j=floor(av),...,floor(bv), keeping strictly positive lengths. After removing one runner, compute cap=floor(2h/max cell length). For each w=1..cap clip once more; the listed successful replacements are exactly those leaving C empty. This matches the displayed tables using Python Fraction and strict comparison, without time grid approximation. Endpoint equalities are never counted as strict-safe.

The underlying higher derivative is exact: if P(S) is safe measure after deleting S, and mu(B) is measure of times having exactly bad-owner set B, then P(S)=sum_{B subset S}mu(B), recoverable by Boolean Mobius inversion. The private owner interval is the B={i} case, retaining its actual connected components rather than only total mass. This is why a derivative's measure alone is weaker than the marked cell bank.

Three lenses: [marked projection kernel](https://github.com/eliottcassidy2000/each-problem/commit/6bfc353778a16ec5ae51fb229729cb23e8a80ac2), [fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md), [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). This closes every integer one-runner edit of either specified floor bank, not arbitrary simultaneous carries or general LRC14.

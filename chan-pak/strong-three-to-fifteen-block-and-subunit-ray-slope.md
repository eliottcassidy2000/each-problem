# Fourteen vertices realize 3^15 Hamilton paths

Extends the [forbidden-prime ray work](https://github.com/eliottcassidy2000/each-problem/commit/01f12d822b62ef7c60b25615931485e485f61271). Outneighbor bitmasks: [14794,11984,4267,11650,5613,6219,6284,12576,11878,1277,4325,5780,778,7796]. The exact Hamilton count is 14,348,907 = 3^15. Reachability from 0 in both directions is 16383. The thirteen-vertex exponent-13 block (alternate witness) is [426,3952,3123,2566,4873,6936,4029,1598,1676,5125,4153,6033,463].

The search used the weighted apex cut and Gray updates; only the literal certificates are needed. The terminal-count vector for the 14-site block is [852437,820623,1127158,1042570,732908,1101404,1417586,1474783,782880,761494,1115273,951729,1413379,754683].

## Consequence for 7 times a power of 3

For base exponent 2, respectively 3, start from the order-8 H=63, respectively the order-7 H=189 witness. The peer's apex bank and the two blocks above supply additional exponent/size pairs 1/3, 7/9, 8/10, 10/11, 11/12, 13/13 and 15/14. Join blocks in order, with every cross arc forward, so Hamilton counts multiply. Use these starter lists (only the first factor includes 7); the surplus is 15 times the size minus 14 times the exponent.

| residue mod 15 | starter exponents | starter total | surplus |
|---|---|---|---|
| 0 | 2,13 | 15 | 105 |
| 1 | 3,13 | 16 | 76 |
| 2 | 2 | 2 | 92 |
| 3 | 3 | 3 | 63 |
| 4 | 3,1 | 4 | 94 |
| 5 | 3,1,1 | 5 | 125 |
| 6 | 3,7,11 | 21 | 126 |
| 7 | 3,8,11 | 22 | 127 |
| 8 | 3,7,13 | 23 | 113 |
| 9 | 3,8,13 | 24 | 114 |
| 10 | 3,7 | 10 | 100 |
| 11 | 3,8 | 11 | 101 |
| 12 | 3,11,13 | 27 | 102 |
| 13 | 3,10 | 13 | 88 |
| 14 | 3,11 | 14 | 89 |

For every k>=13, its starter total is no larger than k; append (k-total)/15 copies of the new block. This gives H=7*3^k on **at most floor((14k+127)/15) vertices**, with no large-parameter search. The ordered combination need not be strong. No optimality or prime Hamilton-count coverage follows.

## Independent replay

```python
from functools import cache
def verify(a, h):
    n = len(a)
    F = (1 << n) - 1
    for i in range(n):
        assert 0 <= a[i] <= F and not (a[i] >> i & 1)
        for j in range(i+1,n):
            assert (a[i] >> j & 1)+(a[j] >> i & 1)==1
    for rows in (a, [F^a[i]^(1<<i) for i in range(n)]):
        reached = 1
        for _ in range(n):
            old = reached
            for i in range(n):
                if old >> i & 1:
                    reached |= rows[i]
        assert reached == F
    @cache
    def end(mask,i):
        if mask == 1 << i:
            return 1
        prev = mask ^ (1<<i)
        return sum(end(prev,j) for j in range(n)
                   if (prev>>j&1) and (a[j]>>i&1))
    assert sum(end(F,i) for i in range(n)) == h

verify([14794,11984,4267,11650,5613,6219,6284,12576,11878,1277,4325,5780,778,7796],3**15)
verify([426,3952,3123,2566,4873,6936,4029,1598,1676,5125,4153,6033,463],3**13)
```

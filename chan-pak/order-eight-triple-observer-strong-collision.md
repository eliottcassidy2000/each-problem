# The three arithmetic observers first collide on a strong eight-site pair

Let F_T(x) count directed Hamilton paths in a labeled tournament by their number of ascents. Let ω be a primitive cube root and τ a root of h=x³−x²−x−1. [The three-observer dictionary](https://github.com/eliottcassidy2000/each-problem/commit/8822124e335c38c31bde998931738e674f411b26) proves injectivity on actual polynomials through order seven: a nonzero difference there must be a constant multiple of (x−2)(x²+x+1)h, whose constant coefficient is 2, whereas the absolute constant difference is at most 1. The sole possible eight-site difference, up to sign, is x(x−2)(x²+x+1)h. **It is realized.**

Here are the row masks (bit j means an arc to j, labels 0,…,7):
```
A = [186,100,201,146,166,76,153,34]
B = [154,212,153,34,232,71,141,40]
F_A: [0,2,24,145,219,100,10,1]
F_B: [0,0,21,141,220,101,12,0]
```
Thus H(A)=501, H(B)=495. Both share F(2)=8732, F(ω)=31+98ω and F(τ)=611+956τ+1090τ². Both are strong: one Hamilton directed cycle in A is 0,1,2,3,4,5,6,7,0; B has a directed cycle on all the vertices by the replay below. The difference is exactly the required kernel polynomial. This answers realizability and establishes the least order even if one only allows strong witnesses at that order. It separates the observer triple from the polynomial; it does not imply an unrestricted Hamilton spectrum.

The [forced ascending-side reduction](https://github.com/eliottcassidy2000/each-problem/commit/b4b5c44fd82537840444a951e4a9f8fe97e318b4) places A in a fixed 13-cube: both parity-decreasing one-ascent paths must occur along with the all-ascending path. Enumerating that side exactly and searching for the corresponding shifted low profiles produced B. Only the pair itself is needed for the existence theorem. Independently checked by plain permutation enumeration:
```python
from itertools import permutations
boards = [
 [186,100,201,146,166,76,153,34],
 [154,212,153,34,232,71,141,40],
]
want = [[0,2,24,145,219,100,10,1], [0,0,21,141,220,101,12,0]]
for rows, expected in zip(boards, want):
    F = [0]*8
    cycle = None
    for p in permutations(range(8)):
        if all(rows[i]>>j&1 for i,j in zip(p,p[1:])):
            F[sum(i<j for i,j in zip(p,p[1:]))] += 1
            if rows[p[-1]]>>p[0]&1:
                cycle = p
    assert F == expected and cycle is not None
    assert sum(c*2**i for i,c in enumerate(F)) == 8732
    assert [sum(F[i] for i in range(k,8,3))-sum(F[i] for i in range(2,8,3))
            for k in (0,1)] == [31,98]
    for i in range(7,2,-1):
        for k in (1,2,3): F[i-k] += F[i]
    assert F[:3] == [611,956,1090]
```

The same separation persists at every larger order if strong connectivity is not required: prepend transitive source vertices with new larger labels, each of which gives only a descent to the next path vertex. For a strong lifting mechanism the exact named interface is still a separate question.

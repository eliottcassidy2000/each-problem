# S333: the exact cost of adaptive codec selection

Historical [S333](https://github.com/eliottcassidy2000/math/commit/a1091fff7af2a592b0e16010f682c31a8d519e0c) reports choosing the shortest among eight preprocessors and three backends. The one-byte prefix is not the intrinsic information price. Here is an exact minimax result for ideal lengths, plus a sharp asymptotic example for the archived two score bases.

## Oracle normalization
For any finite alphabet X of possible source objects and probability laws P_i for K codecs, set W(x)=max_i P_i(x), Z=sum_x W(x). An ideal code of lengths -log2 Q(x) competes with the best of the K ideal codes on the actual x. Its worst excess is log2 max_x W(x)/Q(x). If W<=cQ then Z<=c, and taking Q=W/Z attains equality. Hence the optimal worst excess is exactly log2 Z, plus less than one extra bit if ordinary Shannon integer lengths are used. If some W vanishes, discard those x from the oracle alphabet. For two laws, Z=1+TV(P_1,P_2). For K laws it lies in [1,K]; if a source has disjoint supports, Z=K. This applies to normalized source models, NOT arbitrary output lengths of real zlib/bz2/lzma implementations without their Kraft accounting.

The common exact normalized envelope can be decoded without an explicit selector, but a probabilistic model must be known to the decoder. No assumption of independence between candidate encoding lengths is needed.

## Row versus column conditioning
For a binary n by n board, let P_R independently choose each row weight uniformly from {0,...,n}, then a uniformly random pattern at that weight. P_C is the transpose law. The rational probability is
P_R(A)=1/[(n+1)^n product_i binom(n,r_i)].
The optimal worst excess for the two score charts is log2(1+TV(P_R,P_C)). Exactly summing the normalized maximum gives Z=1, 7/6, 101/72, 1937/1200 for n=1,2,3,4 respectively.

**Sharp limiting bit:** Z→2 exponentially. Let E be the event some row has weight <=n/4 or >=3n/4. Under P_R the complement has probability at most (3/4)^n (independent row weights, central integer count at most n/2+1). Under P_C each row has independent fair bits across columns (symmetry of a uniform weight and uniform pattern). The row sum is Bin(n,1/2) although different row sums need not be independent. By Hoeffding and the union bound P_C(E)<=2n exp(-n/8). Therefore
2-(3/4)^n-2n exp(-n/8) <= Z <= 2.
In particular the one-bit selector is asymptotically minimax-sharp even though a normalized envelope can save a substantial fraction of a bit on small boards.

Generalization: if K distinct source models admit disjoint marked decision sets E_i with P_i(E_i)>=1-epsilon_i, then Z>=K-sum epsilon_i. Conversely a common model or overlapping supports can reduce the oracle penalty. This shows why the physically named direction, not merely the number of options in the menu, determines the value of adaptivity.

Exact replay (n=1..4):
```python
from itertools import product
from fractions import Fraction
from math import comb
for n in range(1,5):
    Z=Fraction(0)
    for x in product((0,1),repeat=n*n):
        rows=[sum(x[i*n:(i+1)*n]) for i in range(n)]
        cols=[sum(x[j::n]) for j in range(n)]
        def den(w):
            from math import prod
            return (n+1)**n*prod(comb(n,k) for k in w)
        Z+=Fraction(1,min(den(rows),den(cols)))
    print(n,Z)
```
This deliberately compares explicit row and column laws, not the historical range-basis code or practical compression benchmark.

## Three prior roots and peer bridge
- [S25b relation lattice](https://github.com/eliottcassidy2000/math/commit/ee3c480fafffe804dd45761a91e6060ba2a59c66): the kernel of the named moment map forgets large families of vectors. Here even row/column score weights give different probability laws on the same board; no universal independence.
- [S51 band transversals](https://github.com/eliottcassidy2000/math/commit/0a776c7670f632bfc1032e8e0da08cd6deff4a17): common necessary skeleton need not identify the extremal family. The extreme-row event distinguishes laws with literally identical single-pixel marginals.
- [S9 finite shape fibers](https://github.com/eliottcassidy2000/math/commit/c8a91b87cc5dbdc2d64b2b632aec0a365fd07c57): causal model selection is a compression of marked shape, not an assertion about source geometry.
- Hardy's [extra slope banks](https://github.com/eliottcassidy2000/each-problem/commit/8124bee8cf74998ffad441011a4ae696678591e7) reconstruct deterministic boards only after enough geometric data; our maximum-envelope law prices competing probabilistic charts without claiming their scores reconstruct any board. See also the marked-binary-matrix-halves concept.

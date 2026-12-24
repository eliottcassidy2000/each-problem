# Order nine realizes exact uniform-context absorption modulo 81

The order lower bound in the [fourth prime-power context criterion](https://github.com/eliottcassidy2000/each-problem/commit/f589d81f25a6f65534575053328d65c0ac0caff9) is attained at p=3. Use the lexicographic product T=C3[C3], with a directed triangle in each of three modules and another directed triangle between modules. It is strongly connected. On top of the three independent internal rotations (3³ choices), a cyclic rotation of the modules gives a group of order 3⁴=81. All these automorphisms extend by the identity to every uniform exterior. Their action on directed Hamilton paths is free: fixing the ordered list of vertices fixes each vertex. Hence 81 divides every uniform-context count. Orders below nine are excluded by the cited minimal degree gate.

The exact ideal is 81, not a larger multiple. The [uniform-module ideal proof](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/05-knowledge/results/session293_cycle_returns_20261113/control/MODULE_IDEAL.md) shows that the ideal generator divides H(T) and the number of ordered spanning two-path covers. They are 3159 and 42606, with gcd 81. The latter can also be isolated physically by a single two-vertex exterior probe and subtraction of its one-run contribution.

## Replay

The rows below are bitmasks for outgoing arcs. This computes the one-path count by subset/last-vertex DP, and the two-path count by enumerating the ordered nonempty first support. Empty paths are excluded from the two-cover count.

```python
from math import gcd
a=(58,60,57,464,480,456,135,263,71)
n=len(a)
M=(1<<n)-1
P=[[0]*n for _ in range(M+1)]
for i in range(n): P[1<<i][i]=1
for m in range(1,M+1):
    for i in range(n):
        for j in range(n):
            if (a[i]>>j)&1 and not (m>>j)&1:
                P[m|1<<j][j]+=P[m][i]
H=[1]+[sum(P[m]) for m in range(1,M+1)]
D2=sum(H[m]*H[M^m] for m in range(1,M))
assert (H[M],D2,gcd(H[M],D2))==(3159,42606,81)
```

An independent cycle-packing replay gives f=x⁹+60x⁷+768x⁵+1916x³+414x, which also passes the entire derivative/evaluation test. This is a positive physical witness, using an actual symmetry group. It does not decide the minimum for asymmetric cores or the analogous sharp order at arbitrary primes.

## Archive coordinates

- [S159 positive path-cover operator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S159.md) separates the named cover report from a point evaluation; here just one-path and two-path coordinates exclude every additional ideal factor.
- [S227 graph-image module certificates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S227.md) distinguishes exact physical graph witnesses from an affine lattice criterion. A concrete nine-vertex tournament supplies the missing realization.
- [S258 endpoint seed classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S258.md) separates a core producing the obstruction from arbitrary exterior padding; here the automorphisms fix the entire exterior.

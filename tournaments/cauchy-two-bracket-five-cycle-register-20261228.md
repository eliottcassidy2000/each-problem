# Two winner bracketings read the five-cycle count

Follow-up to [the four-input pentagon register](https://github.com/eliottcassidy2000/each-problem/commit/d1c814e0e58ee69b132510b659b57180fbc3cf05).

Define x*y to be the winner of the tournament arc. For each five-element set B, let D(B) count its 120 ordered inputs on which

    a*(b*(c*(d*e))) != a*((b*(c*d))*e).

**Theorem (finite exact local register).** The number c5(B) of directed spanning cycles modulo rotation is determined by D(B):

| D | c5 | labeled orientations |
|---:|---:|---:|
|0|0|320|
|36|0|40|
|45|3|40|
|47|1|120|
|48|1|120|
|49|0|120|
|53|2|120|
|62|1|120|
|70|2|24|

The following complete enumeration is an exact finite proof: the ten unordered pairs are independently oriented, all 120 orders are tested, and each directed cycle appears five times. The counts sum to 1024, so no labeled orientation is omitted. Independently replayed using direct array lookup for the two bracketings.

```python
from itertools import combinations, permutations
from collections import Counter
E = list(combinations(range(5), 2))
P = list(permutations(range(5)))
out = Counter()
for m in range(1 << 10):
    w = {}
    for i, (u, v) in enumerate(E):
        x = u if (m >> i) & 1 else v
        w[u, v] = w[v, u] = x
    def z(x, y):
        return x if x == y else w[x, y]
    D = R = 0
    for a,b,c,d,e in P:
        D += z(a,z(b,z(c,z(d,e)))) != z(a,z(z(b,z(c,d)),e))
        R += all(w[u,v] == u for u,v in
                 ((a,b),(b,c),(c,d),(d,e),(e,a)))
    assert R % 5 == 0
    out[D,R//5] += 1
assert dict(out) == {
    (0,0):320, (36,0):40, (45,3):40, (47,1):120, (48,1):120,
    (49,0):120, (53,2):120, (62,1):120, (70,2):24,
}
```

Consequently c5(T) = sum over five-sets B of the indicated lookup, at arbitrary order. The lookup must precede aggregation. Masks 40 and 41 have D=45 and 53, c5=3 and 2, respectively; their Hamilton path counts are 15 and 13, and their four-decks coincide. On five sites H=1+2c3+2c5 by the odd-cycle expansion. D alone does not determine H (a universal winner may hide a lower triangle). This does not resolve higher packing counts or Chan–Pak.

Archive context: [simplex associators](https://github.com/eliottcassidy2000/math/commit/d2b5cccbfd7ade9610572232b1df5e9a946b6d03), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). Peer context: [five-card lost coefficient](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c).

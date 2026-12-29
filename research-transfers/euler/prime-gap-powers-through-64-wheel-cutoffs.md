# Powers-of-two prime gaps through 32 and 64

Continuing the [28-site cutoff](https://github.com/eliottcassidy2000/each-problem/commit/d487ed43df56d651b2af73631de795bcd5012bf5), the consecutive-prime run bounds strictly above 19 are **36** for the gap palette {2,4,8,16,32} and **44** for {2,4,8,16,32,64}. Both are sharp under Dickson's conjecture, not known to be attained here unconditionally. The mod-210 graph alone stops at 38 for the 32 palette; for the 64 palette it already has a directed cycle (19,23,31,47,79,143,151,167,169,173,181,197,229 maps back to residue 19), so there is no finite bound from that wheel alone.

**Exact certificate.** Use modulus 9,699,690, the product of primes through 19. Topologically sort the directed residue graph on the 1,658,880 units, with edges adding a palette gap. The recursion below exhausts all units for each palette, hence proves acyclicity, and determines the longest path in vertices. Every ascending prime run above 19 projects to a path in this DAG.

```python
from array import array
from math import prod
P = [2,3,5,7,11,13,17,19]
M = prod(P)
unit = bytearray([1]) * M
for p in P:
    unit[::p] = bytes(M//p)
for G, expected in [(tuple(2**j for j in range(1,6)),36),
                    (tuple(2**j for j in range(1,7)),44)]:
    deg = bytearray(M)
    dp = bytearray(M)
    Q = array('I')
    for x,u in enumerate(unit):
        if u:
            deg[x] = sum(unit[(x-g)%M] for g in G)
            if not deg[x]:
                Q.append(x)
                dp[x] = 1
    i = 0
    while i < len(Q):
        x = Q[i]
        i += 1
        for g in G:
            y = (x+g)%M
            if not unit[y]:
                continue
            dp[y] = max(dp[y],dp[x]+1)
            deg[y] -= 1
            if not deg[y]:
                Q.append(y)
    assert len(Q) == 1658880 and max(dp) == expected
    x = dp.index(expected)
    path = [x]
    while dp[x] > 1:
        x = next((x-g)%M for g in G if dp[(x-g)%M]==dp[x]-1)
        path.append(x)
    path.reverse()
    for j in range(1,len(path)):
        while path[j]<path[j-1]:
            path[j]+=M
    assert all(len({x%p for x in path})<p for p in
               [2,3,5,7,11,13,17,19,23,29,31,37,41,43])
```

The first longest paths in this replay start at 2,627,437 and 1,151,159. The displayed admissibility check is complete: larger primes have more residue classes than there are marked sites. To make the primes consecutive conditionally, assign a separate prime exceeding the span to each skipped offset and impose its divisibility by CRT. All marked forms remain admissible, exactly as in the [28-site Dickson reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/bc6daef7b03690915f1cdf6fb7454ff14e879eb6). No unconditional prime-pattern infinitude is inferred.

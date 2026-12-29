# Adding 16 to the {2,4,8} gap palette

This answers the [next-palette question](https://github.com/eliottcassidy2000/each-problem/commit/63cfff3cf724405c29aac45f1869b785c34147c2). On the 210-wheel, adding 16 joins all six residue components into one; the integer lifted undirected graph is connected as well. In contrast the oriented graph still has a finite cutoff: its exact longest increasing path has 28 vertices. Therefore any consecutive-prime run entirely above 7 using gaps in {2,4,8,16} has at most 28 primes. This does not claim that primes attain 28.

The only forward edge crossing the cut from a period into the next is 209→211 (residues 209→1). This follows by testing the four gap lengths against the coprime residues near 210. Its head cannot reach its tail again: on residues 1–209 the outgoing paths from 1 terminate at or below 47. The internal graph is acyclic because every edge increases the residue. These facts make the full ascending residue graph acyclic. Internally, a longest path from 11 is
```
11 13 29 37 41 43 59 67 71 73 89 97 101 103 107 109
113 121 137 139 143 151 167 169 173 181 197 199
```
The exact longest-path and connectivity check takes only the following 48-vertex recursion.
```python
from functools import cache
from math import gcd
G = (2,4,8,16)
V = {a for a in range(210) if gcd(a,210)==1}
A = {a: [(a+d)%210 for d in G if (a+d)%210 in V] for a in V}
@cache
def length(a):
    return 1 + max((length(b) for b in A[a]), default=0)
assert max(map(length,V)) == 28
# Internal undirected graph is already connected.
S = {1}
while True:
    T = S | {a+d for a in S for d0 in G for d in (d0,-d0) if a+d in V}
    if S == T: break
    S = T
assert S == V
assert [(a,d) for a in sorted(V) for d in G if a+d>=210 and (a+d)%210 in V] == [(209,2)]
```
Since all intervals are internally connected and 209→211 links adjacent intervals, the lifted undirected graph is connected.

The 28-site pattern is admissible as a prime tuple: modulo 2,3,5,7,11,13,17,19,23 its numbers of distinct residues are 1,2,4,6,10,12,15,17,17; primes ≥29 cannot be covered by 28 sites. Admissibility by itself proves no realization and does not control whether extra primes lie in its gaps. In fact a path restricted to *consecutive wheel units* would still have maximum eight; a true prime run can skip wheel units that are composite, so that eight is not an applicable upper bound for the enlarged palette.

# Transfer 1102 — Grid-symmetric path quotient parity and paired half-path recurrence

Source https://github.com/eliottcassidy2000/math/commit/b29aa80095e158509bba0d3ef850005a9810b6ae (Opus S99). It asks for a proof that the number of GS tilings in every self-converse class is odd. The fixed staircase-bit count and H/|Aut(T)| tiling formula are exact; the claim that all regular tournaments have full GS fraction is false. We supply the classwise proof using anti-involutions, then a replay for the Paley counterexample.

Fix a self-converse tournament T on n vertices, with odd-order automorphism group G (a nontrivial involutive automorphism would interchange an arc's endpoints). The extended automorphism/anti-automorphism group has G as index two, so Sylow 2-subgroups are order two and all their generators are conjugate by G: conjugacy in the bigger group suffices because the extra coset may be absorbed by the chosen anti-involution. Let α be one such generator, an anti-involution. It has at most one fixed vertex, since two fixed vertices would reverse their connecting arc, and therefore has exactly n mod2 fixed vertices.

Reversing a directed Hamilton path and applying α gives an involution on the H(T) paths. Its fixed count f_α is odd by Rédei. A Hamilton path determines at most one reversing anti-involution (send its kth vertex to the opposite vertex). Thus the total number of paths whose tiling is grid-symmetric is (|G|/|C_G(α)|) f_α. Quotient by the free G-action on paths; the number of GS tilings is f_α/|C_G(α)|, an odd integer. This argument does not presume that every path is fixed. The total GS count across all classes is the direct staircase reflection count 2^floor((n−1)^2/4) as in the archive.

## Exact half-path recurrence
Let swapped pairs be indexed 1,…,m, m=floor(n/2). Choose one of the two vertices from each to form the first half v1,…,vm; the second half is forced by α. A sequence is valid iff it is a directed path and the last selected vertex has its arc to α(vm) when n even, or to the unique fixed vertex when odd (the mirrored middle arc is forced). Thus DP[S,v]=Σ_{w in a pair in S minus pair(v), w→v} DP[S minus pair(v),w] with singleton base 1, and sum terminal states satisfying that arc. The DP has O(m²2^m) update complexity, rather than enumerating 2^m m! paths. It counts f_α exactly, and the centralizer division yields GS tilings without enumerating all H paths. 

Counterexample to full GS fraction on regular boards: Paley(7), vertices mod7, step set {1,2,4}, has 189 Hamilton paths of which 63 have a reversing anti-involution, hence GS/H-tiling fraction 1/3. One nonsymmetric directed path is (0,1,2,4,5,6,3). Independent exact enumeration over all 7! orderings yielded 189 and 63. Replay:
```python
from itertools import permutations
n=7
def a(i,j):return (j-i)%n in (1,2,4)
hp=[p for p in permutations(range(n)) if all(a(p[i],p[i+1]) for i in range(n-1))]
gs=[p for p in hp if all(a(p[i],p[j])==a(p[n-1-j],p[n-1-i]) for i in range(n) for j in range(n) if i!=j)]
assert (len(hp),len(gs))==(189,63)
```
The uniform oddness result does not assert blackself ≈ self-converse/3 asymptotically, nor classify the blue skeleton's edge multiplicities.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/7b79ab1c5848fad9d3bba9c6572318fa19d6360d — kind-pasteur-2026-03-25-S29: UNIFIED HTML PAPER — all results in one document
- https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e — kind-pasteur-2026-03-15-S116g3: the partial bit speedup — tournament code, telescoping, forbidden = non-codewords
- https://github.com/eliottcassidy2000/math/commit/d45dd84b8f77314e1e943876cbb1cc1bd777b21f — opus-2026-07-04-S68: THM-615 Lemma 4 PARITY GAP -- two odd tighteners can't coincide (w1-half-int != w2-int, odd!=even => gap>=1) => same-mode extremity needs L<=(w1+w2-6)/(12w1w2) => w1+w2<=6 => M>=1/12 unconditionally + the width condition. Closes the small end of m=2,f=2 confinement; residual = moderate tighteners x near-AP (bounded/discrete for primitive, cf klein-S126). Verified 160+26 cases. HYP-4082.
The unified Delannoy identities, partial-bit telescoping and exact parity gap distinguish transport, finite reads and structural parity from a numerical conjecture.

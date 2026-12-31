# S637: exact volume–Dehn alias threshold for regular tetrahedron families

Actual archive source: https://github.com/eliottcassidy2000/math/commit/7258a75a46cd199244e211d396fe7f137956769e (HYP-2213, SESSION-LOG). The archived point is that volume alone cannot detect scissors congruence; we quantify a second distinction: volume plus Dehn detects scissors congruence completely in Euclidean 3-space but does not reconstruct the list of regular components.

A regular tetrahedron of positive edge length a has V=a³/(6√2) and Dehn invariant 6a ⊗ [θ], θ=acos(1/3), in R ⊗_Q (R/πQ). θ is not a rational multiple of π: otherwise 2cos θ=2/3 is the sum of a root of unity and its inverse, hence a rational algebraic integer, impossible. Tensoring with nonzero [θ] is injective on the first factor (choose a Q-linear functional taking [θ] to 1). Therefore a disjoint union of regular tetrahedra is classified up to scissors congruence by its two elementary aggregates S=Σa and C=Σa³, by the Dehn–Sydler theorem (see Richard Schwartz's statement and treatment, https://www.math.brown.edu/reschwar/Papers/dehn_sydler.pdf#page=3 ). There are no hidden additional Dehn coordinates in this restricted family.

For two regular components, S,C reconstruct the unordered edge lengths: xy=(S³−C)/(3S). For one versus multiple positive components no collision is possible because (Σa)³ strictly exceeds Σa³ for at least two components. But three equal-count components already collide, even with small integral lengths. The smallest possible largest edge among distinct integral triples is exactly 6:
  (1,5,5) and (2,3,6) have S=11, C=251.
A direct complete finite check through maximum edge 5 uses only binom(7,3)=35 triples, no duplicates; maximum 6 gives the shown collision. With unequal component counts, (7,8) and (1,5,9) have S=15, C=855. Enumeration establishes 9 is the smallest largest edge for a two-versus-three integer collision (the one-versus-many exclusion is general).

## Infinite parametric nonhomothetic collisions

For real s>0, |r|<4s/3, set
  A=(4s−3r,4s+3r,11s),
  B=(9s−2r,9s+2r,s).
Both sums equal 19s; the cube sums equal 1459s³+216sr². The positivity condition is sufficient for both triples. They differ for generic r/s. In particular for r=1 and odd integer s≥3 they are positive integer triples, distinct because A contains 11s while B's largest is 9s+2<11s. Their combined gcd is 1 (indeed gcd(s,9s±2)=1 for odd s), so these are infinitely many primitive, mutually nonhomothetic scissors-congruent tetrahedron packets.

A geometric parametrization explains the algebra. For three edge lengths with fixed sum S, equal cube sum is equivalent to equal product (S−a)(S−b)(S−c), from Newton's identities: (S−a)(S−b)(S−c)=(S³−C)/3. The complementary lengths form an ordinary triangle with perimeter 2S. To construct distinct complementary triples with equal sum and product use (ka,kb,c) and (a,b,k²c), choosing a+b=(k+1)c. The preceding family comes from k=3/2, c=8s, a=10s+2r, b=10s−2r. Triangle inequalities translate exactly to positivity of the tetrahedral lengths. This is a literal arithmetic 2→3 component-identifiability transition; it is not a claim about an explicit optimal dissection, equal inventories, or packing.

Finite replay:
```python
from itertools import combinations_with_replacement as C
def keys(M,k):
    return [(tuple(a), (sum(a),sum(x**3 for x in a))) for a in C(range(1,M+1),k)]
assert len({y for x,y in keys(5,3)})==35
assert len({y for x,y in keys(6,3)})<56
for M in range(1,9):
    assert set(y for x,y in keys(M,2)).isdisjoint(y for x,y in keys(M,3))
assert (15,855) in (set(y for x,y in keys(9,2)) & set(y for x,y in keys(9,3)))
```

Related archives: the exact two-shadow homogeneous reconstruction from S636 (35f91f96cd2f68cc67f4fcb82a27c503a05ad030); prior signed-dissection ledger https://github.com/eliottcassidy2000/math/blob/ac6accfb60037a302384a81b32ce427321e63c8a/05-knowledge/results/equidecomposability_deep_s92e.out; same-frame height https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd. The three-component packet preserves the exact geometric invariants but loses component labels, in contrast to merely losing actual reconstructability in the CRT/Euler local sieve.

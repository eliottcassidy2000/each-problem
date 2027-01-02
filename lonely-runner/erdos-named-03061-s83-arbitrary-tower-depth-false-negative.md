# Transfer 779 — S83: signed tower-limit obstruction and uniformly loose primitive lifts

Actual [Opus S83](https://github.com/eliottcassidy2000/math/commit/129f2769d82123fec31703e5a6718c5aed89ebcb) source: session diff, multiplicative tower script, hypothesis, partial inconclusive level-three column probe read. The multiplicative translates and witness lifting are valid in their actual domains. There are two important corrections. First, a lifted witness has numerator multiplied by 13, so it is NONUNIT at the next level; the script's higher-level DFS scans only units. To obtain the literal downward-closed cover tower use all nonzero grid numerators (equivalently all previous unit layers). Witness lifting alone does not establish downwards closure for the unit-only DFS. Second, even the full-grid tower conjecture "only common dilations" fails unless individual signs are included. The following physical construction is more than sign bookkeeping.

## All-depth primitive false negatives with margin above 3/13

For any integer L≥2 let M=13^L. Keep speeds 6,7 and replace every other i in 1..12 by M−i. Call the resulting 12-speed set W_L. It is primitive (gcd(6,7)=1), has ten positively lifted residues modulo 13, and all absolute speeds are distinct. At EVERY denominator 13^j, j≤L, multiplication by a sees exactly the signed standard ±1,...,±12 with one representative per absolute integer i. The usual pigeonhole bound on the thirteen points 0,t,...,12t gives min_{i=1..12} ||it||≤1/13 for every real t. Therefore W_L has no strict witness at ANY p-power level through L, including nonunit grid sites.

But the actual physical time

  t = 1/26 + 1/(4M) = (2M/13+1)/(4M)

has clearance ≥3/13 + 3/(2M) > 3/13. Indeed M t = (13^(L−1))/2+1/4 has fractional part 3/4. The small speeds have phases 6t,7t between 0 and 1/2, minimum 6t=3/13+3/(2M). For any high speed M−i the phase is 3/4−i/(26)−i/(4M), with i=1..12 except6,7. These phases lie between 3/4−12/26−3/M and 3/4−1/26−1/(4M). Both distance-to-integer endpoints are ≥6t for M≥169: the lower minus 6t is 3/52−9/(2M)>0; the upper-end distance minus 6t is 3/52−5/(4M)>0. Thus precisely speed6 binds this explicit witness. (The true optimum may be greater.)

This shows that not only can a finite prime-power grid miss loose sets, it can miss families with clearance bounded a factor three ABOVE the lonely-runner threshold for arbitrarily many successive levels. A mixed modulus 4·13^L sees the witness. Do not confuse actual positive-integer lifts with their signed residues: the same folded p-adic address can encode a strongly loose physical family.

The limit in Z_13 consists of +6,+7 and minus all other i. It is not a common 13-adic scalar dilation of the standard: equality of one nonzero coordinate would force that scalar to be rational, and a rational scalar times the positive standard has a single real sign, unlike this mixed-sign set. At each L≥2 its unsigned projection has exactly the standard folded pattern, whose multiplier stabilizer is ±1 by [S82](https://github.com/eliottcassidy2000/each-problem/commit/9941b29a3557ded3586771b37d8ffb1d3a71047b); its paired sign assignments are neither all-positive nor all-negative. Thus the literal S83 dichotomy fails even at arbitrary level. The corrected question modulo independent signs remains open; nothing here contradicts a hypothetical signed tight-rigidity theorem on actual integers.

At any odd prime p≥7 the same construction keeps ((p−1)/2,(p+1)/2), negates the other standard representatives modulo p^L, and t=1/(2p)+1/(4p^L) gives min≥(p−1)/(4p)>1/p. The proof above is unchanged in its basic inequalities (the high phases stay above 1/4 for L≥2). This is a prime-uniform, actual-height counterfamily to a bounded pure-p tower witness strategy.

## Replay
```python
from fractions import Fraction as Q
from math import gcd
for L in range(2,9):
    M=13**L;V=[i if i in (6,7) else M-i for i in range(1,13)]
    assert gcd(*V)==1
    a=2*M//13+1; D=4*M
    assert min(min(a*v%D,D-a*v%D) for v in V)==6*a
    assert Q(6*a,D)>Q(3,13)
    if L<=4:
        for j in range(1,L+1):
            q=13**j
            assert all(any(13*min(a*v%q,q-a*v%q)<=q for v in V)
                       for a in range(1,q))
```
Direct integer replay L=2..8 and all lower-level sites through L=4 confirmed. The infinite result follows by explicit means, not the finite replay.

Three related mechanisms: [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [mixed CRT order profiles](https://github.com/eliottcassidy2000/math/commit/9e879898fb7ab002b461fbc2054037918f20b43e), and the [marked deeper-dyadic shell](https://github.com/eliottcassidy2000/each-problem/commit/9d029d56267e19b4d68f53b919ed7acb57aa1385): in each the physical mixed-order coordinate cannot be recovered from one primary projection. Not a proof of LRC or Sierpiński minimality.

# Transfer 820 — S44: the valuation-two clearing bank is uniformly obstructible even with eleven mod-25 units

Source: [S44 actual receipt](https://github.com/eliottcassidy2000/math/commit/716e9760dd54f04a6400066df16d1d49347354d2), logical 3102, raw manifest 3128. Read the source's LRCSmallModFloor Lean statements and covering experiment. The small-modulus result is correct: if no speed is divisible by q, time 1/q gives margin at least 1/q. Source reports a green build; this note is not an independent Lean replay. Its extrapolation from sampled high outliers to a uniform clearing denominator is not justified. [S43's earlier counterexample](https://github.com/eliottcassidy2000/each-problem/commit/6365cbd39c1d83813153b6f766d89c22c6698e69) aliases an arithmetic progression, hence has ten unit slots mod 25. Here there is an obstruction in the different, eleven-unit stratum.

## Arbitrary valuation-two bank, primitive and with exactly one multiple of five

Let B be any finite bank of positive integers q with v_5(q) <= 2. Write q=5^a m, gcd(m,5)=1 and take L a common multiple of all m, with gcd(L,5)=1. Enlarge B by all denominators below 125 and choose this resulting L. For each r in R={1,2,3,4,6,7,8,9,11,12}, put one positive speed v_r=L a_r with v_r congruent r modulo 25. The two remaining speeds are named 1 and v_*=5L b, b coprime to five. Choose distinct positive representatives with v_r>1 (possible by adding 125 to the a_r as needed). Thus the gcd is one, ten signed unit classes represented, eleven mod-25 units, and exactly one multiple of five but no multiple of 25.

For any reduced time c/q in the bank:
- If a<=1, v_* is a multiple of q. Its distance is zero, so the time is blocked.
- If a=2, m divides L, and L/m is a unit modulo 25. Multiplication by c(L/m) permutes the ten signed unit classes modulo 25. Equivalently the residues of c v_r/m modulo 25 exhaust them. One has distance exactly 1/25 at time c/(25m). This is strictly below 2/25.

The argument covers all denominators in B simultaneously, not just independent individual choices, and every reduced numerator. It also covers the integer times. Without a height bound, an isolated high multiple really can obstruct arbitrarily many small moduli: the physical count of runner slots is not a bound on their divisor count.

## Exact first clearing denominator 125

Use the still free 5-adic lifts. For each r choose v_r mod125 in the specified mod25 class so that 13 v_r mod125 lies in [10,115]. Indeed the five possible residues of 13 v_r form a full step-25 orbit with spacing 25; at least four of those lie in this interval (the complement is a single circular arc of length < 25). Each is realizable by an a_r because gcd(L,125)=1. Likewise choose 5L b congruent to 20 mod25 and choose one of its five lifts which satisfies the same band. The marked speed 1 has 13 in the band. There is consequently a clearing at time 13/125, and none at smaller denominators. This is an exact first-denominator statement (closed threshold 2/25); no claim about the global maximum, except that it is at least 2/25.

For the explicit replay B={1,...,124}, the prime-to-five LCM is
    L=420590743023540522185944856832763355670515675214144.
With speed 1 and L times the list [4,8,12,16,24,28,7,11,19,23,5], the residues at time 13/125 are 13,113,101,89,77,53,41,104,92,68,56,110; minimum distance is 12/125 > 2/25. All 4795 reduced grid points of denominators 2 through 125 were checked exactly; through 124 the maximum is 1/25. No multiple of 25 occurs among speeds; exactly 11 are units. A fixed upper threshold less than 125 is therefore false even on this distinct named stratum.

```python
from math import gcd,lcm
L=1
for q in range(1,125):
    t=q
    while t%5==0:t//=5
    L=lcm(L,t)
assert L==420590743023540522185944856832763355670515675214144
V=[1]+[L*a for a in [4,8,12,16,24,28,7,11,19,23,5]]
assert len(set(V))==12 and gcd(*V)==1
assert sum(v%5!=0 for v in V)==11 and all(v%25 for v in V)
assert {min(v%25,25-v%25) for v in V if v%5}=={1,2,3,4,6,7,8,9,11,12}
checks=0
for q in range(2,126):
    for c in range(1,q):
        if gcd(c,q)!=1:continue
        checks+=1
        d=min(min(v*c%q,q-v*c%q) for v in V)
        if q<125:assert 25*d<=q
        if (q,c)==(125,13):assert d==12
assert checks==4795
```

## Connection and scope

Littlewood's [physical-row Farey payload problem](https://github.com/eliottcassidy2000/each-problem/commit/4e8c72398ed043cbba2883aca781ac3b30dfa7fa) distinguishes actual realizability from all-rational order. This example gives actual integer realizability of an adverse *entire finite marked denominator bank* with specified unit count, rather than just a free residue array. It is a different question from monotonicity of the optimal-margin payload.

Three archival mechanisms:
- [Relative-sign CRT fibers](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67): separate local sign gates do not control mixed scales; our L removes all prime-to-five mixed factors deliberately.
- [Repeated versus private prime guards](https://github.com/eliottcassidy2000/math/commit/8f91c1aabae6dd679bbf723d71e39631b368da0e): shared divisibility can price many omissions using one owner. The sole five-multiple here carries an arbitrarily large finite prime-to-five bank.
- [Prime-power reciprocal orbit weights](https://github.com/eliottcassidy2000/math/commit/ac202c539b44085465e12651ca4128d2eab63ad2): independent prime-power depth matters; here the first two five-adic layers are fully obscured while the third can detect.

This is not an unrestricted Lonely Runner result and does not exclude a uniform bound within the eleven-unit stratum if that bound includes denominators divisible by 125. The exact next question is whether a fourth five-adic layer can be forced within the same eleven-unit profile, or whether 125 and its small multiples yield a genuine uniform escape.

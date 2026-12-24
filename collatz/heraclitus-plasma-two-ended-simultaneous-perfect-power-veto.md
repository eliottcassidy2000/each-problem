# Simultaneous perfect powers on the two marked branching carry lines

Dec 24 2026. Extend [Lagrange's one-shore perfect-power menu](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/research/lagrange-plasma-branching-carry-perfect-power-prefixes.md), read in full, and our [exact marked closure](https://github.com/eliottcassidy2000/each-problem/commit/39151bcff555fe4cfe6e4d3bcdc5ca48d45b0c75). Let P=50874864381384696707072, Q=4403985211754027018563. The two **physical** carry lines, with x plus and y magnitude of minus, are

R: Qy-Px=C=951241723060700728702323;
O: Py-Qx=D=979143427479553695500787.

These C,D come from 17(P+Q)+128k, with respective carries 89853749822987698176 and 307835815595276501289. Unlike the one-shore menu, require x=A^e and y=B^e, both ordinary positive integers. We prove:

* R excludes every e divisible by any prime <=101 EXCEPT 7.
* O excludes every e divisible by any prime <=101 EXCEPT 5.
* Thus for either of these fixed lines no simultaneous common-power lift is possible for e in [2,101] except R: 7 and O: 5. The remaining higher prime powers are excluded directly: R exponent 49 mod197; O exponent 25 mod101. No existence assertion at those exceptions. Any integer multiple of an excluded prime is automatically excluded at arbitrary exponent. No general Collatz conclusion.

Even exponents impossible because on the normalized line x=128u−17 is 15 mod32. For odd prime exponent l, put S_l(m)={a^l mod m:a=0..m−1}. Then R requires (P S_l+C)∩Q S_l nonempty mod every integer m, and O with P,Q swapped and D. This is independent of the itinerary. We find the following finite exact certificates (dash means not supplied):

| l | R modulus | O modulus |
|--:|--:|--:|
|3|7|7|
|5|41|—|
|7|—|71|
|11|90937820607041 (primitive test below)|23 (primitive test below)|
|13|547|53|
|17|239|103|
|19|191|191|
|23|47|47|
|29|59|59|
|31|311|311|
|37|223|149|
|41|83|83|
|43|173|431|
|47|283|283|
|53|1061|107|
|59|709|709|
|61|367|367|
|67|269|269|
|71|569|569|
|73|293|293|
|79|317|317|
|83|167|167|
|89|179|179|
|97|389|389|
|101|607|607|
|49 (composite)|197|—|
|25 (composite)|—|101|

E.g. both cubes mod7 have power set {0,1,6}: R left {5,2,1}, right {0,3,4}, O left {2,5,6}, right {0,4,3}. Both fifth powers on R have nine possible residues mod41 but the two affine images are disjoint. These are exact two-shore obstructions, not consequences of one-shore impossibility.

**Primitive lifting at eleven.** On R the prime m=90937820607041 divides C exactly once, is coprime to PQ, and P/Q=23817519652399 mod m. Here 11|m−1 but (P/Q)^((m−1)/11)=32700809281766, not 1. On O the prime m=23 divides D exactly once, Q/P=16 mod23 and 16²=3 mod23. In either case the equation mod m forces both bases divisible by m unless the indicated ratio is an eleventh power in F_m^*. Both divisible implies divisibility by m^11 on the left, contradicting valuation one on the right. This is a genuinely prime-power lift veto: the all-zero mod-m solution alone would not reject the two lines.

Exact replay (Python 3; no external packages or assumed primality):

```python
from math import isqrt
P,Q=50874864381384696707072,4403985211754027018563
C,D=951241723060700728702323,979143427479553695500787
assert C==17*(P+Q)+128*89853749822987698176
assert D==17*(P+Q)+128*307835815595276501289
tab=[(3,7,7),(5,41,0),(7,0,71),(13,547,53),(17,239,103),
(19,191,191),(23,47,47),(29,59,59),(31,311,311),
(37,223,149),(41,83,83),(43,173,431),(47,283,283),
(53,1061,107),(59,709,709),(61,367,367),(67,269,269),
(71,569,569),(73,293,293),(79,317,317),(83,167,167),
(89,179,179),(97,389,389),(101,607,607),(49,197,0),(25,0,101)]
for l,m,n in tab:
    for p,q,c,r in [(P,Q,C,m),(Q,P,D,n)]:
        if r:
            S={pow(a,l,r) for a in range(r)}
            assert not {(p*a+c)%r for a in S}&{q*b%r for b in S}
for p,q,c,m,v in [(P,Q,C,90937820607041,23817519652399),(Q,P,D,23,16)]:
    assert m%2 and all(m%d for d in range(3,isqrt(m)+1,2))
    assert c%m==0 and c%(m*m)!=0 and p%m and q%m
    assert (q*v-p)%m==0 and (m-1)%11==0
    assert pow(v,(m-1)//11,m)!=1
```

Three archive connections: [geometric Haar inverse clock](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/05-knowledge/results/collatz_haar_geometric_inverse_clock_drift_transition_20261211.md) separates a random clock from a physical fixed root; likewise all finite one-shore power lanes do not imply two-shore lifts. [Uniform two-rail reset](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/research/gilbreath-uniform-both-rails-geometric-convolution.md) retains the marked distinction between two rails and their common clock: here a shared exponent is a new joint constraint. [Geometric support filtration THM-868](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/01-canon/theorems/THM-868-geometric-ladder-support-filtration.md) separates cumulative deficits from exact layers; an excluded prime exponent prices all multiples but does not kill exponents with no forbidden prime. Source Plasma introduction 2101–2320 read: primitive critical cycles, automatic descent obstruction, two largest Syracuse classes, binary uniformity and distinct parity-word outputs. These source theorems do not imply the above modular exclusions. The unresolved target is arbitrary non-power positive starts and the surviving prime-exponent cases.

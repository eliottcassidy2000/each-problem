# S307: dyadic noncarrier chains force a collision in the self-dual slot bank, except ternary powers

**Proved all odd q≥3.** This is a non-tautological structural tile in the q-slot recoordinatization of lonely runner at threshold 1/(2q). For q=7 it gives a strict LRC14 subfamily, not the general conjecture.

## Marked dynamics
At t=(a+x)/q, a∈Z/q, x∈[-1/2,1/2), every q-divisible speed sees only x. Every unit noncarrier w blocks one slot almost everywhere: the unique residue
a_w(x)=−w^{-1} round(wx) mod q.
Indeed ||w(a+x)/q||<1/(2q) iff the distance of w(a+x) from qZ is <1/2. Exclude finitely many half-integer ties when asking for strict clearance. This is the named-slot version of the folded-occupation clock.

Now take w_j=2^j v, gcd(v,q)=1. Put R_j=round(2^j v x), e_j=2^j v x−R_j ∈(−1/2,1/2). The blocked label a_j=−w_j^{-1}R_j. If |e_j|<1/4, then R_{j+1}=2R_j and a_{j+1}=a_j: a literal collision. Otherwise put s_j=sign(e_j). Then
R_{j+1}=2R_j+s_j, e_{j+1}=2e_j−s_j.
If there is no adjacent collision throughout an interval, the s_j alternate because e_{j+1} has opposite sign from e_j. The label increments are therefore a geometric progression with ratio −1/2 modulo q, with invertible initial increment.

## Exact maximum collision-free length
A run of d increments returns to its starting label iff
Σ_{i=0}^{d−1}(−1/2)^i=0 mod q.
Clearing the power-of-two denominator and the factor 3 shows this is equivalent to (-2)^d≡1 mod 3q (the cancellation must occur **before** reducing mod q). Hence the maximum number of consecutive distinct blocked labels is exactly
D(q)=ord_{3q}(−2).
The upper bound follows since either an adjacent collision happens or the geometric progression returns after D increments. For sharpness choose x=1/(3v); then the centered errors alternate ±1/3 forever, so the first D labels are distinct and the next repeats the first. This also proves sharpness for q-divisible speed carriers independently of their actual values: it describes the noncarrier label bank, not simultaneous safe occurrence for an arbitrary carrier core.

Write q=3^s m, gcd(m,3)=1. The order of −2 modulo 3^{s+1} equals 3^s by LTE (v3((-2)^j−1)=1+v3(j)); modulo m it divides φ(m). Therefore D(q)≤3^s φ(m)<q whenever m>1, whereas D(3^s)=3^s. **A q-term dyadic noncarrier chain can hit all q slot labels iff q is a power of three.** At 7, six labels appear at x=1/(3v): for v=1 they are 0,3,5,4,1,6, then 0; missing slot2. At 27 the full 27 labels can occur. The 3-versus-7 distinction is not numerical coincidence: it is the unreduced geometric divisor 3 in the carry summation.

## LRC consequence (unconditional strict subclass)
Let q be odd and not a power of three. Take q noncarriers v,2v,…,2^{q−1}v with gcd(v,q)=1, together with at most q−1 arbitrary distinct positive q-divisible speeds. In the x circle the latter divided by q each has bad measure 1/q. Their union has measure at most (q−1)/q, so positive-measure x are strictly carrier-safe. Remove the finitely many rounding/threshold ties. The q noncarrier labels cannot fill all q slots; choose a missing label. Then t=(a+x)/q has **strict** margin >1/(2q), proving the 2q-runner target in this family, with no size limit and no external smaller-order theorem. For q=7 there can be 13 speeds (including six arbitrary multiples of seven), exactly the historical LRC14 target. If speed1 is present, origin cannot be safe; otherwise retain all seven slots. More generally ≤q−1 unit noncarriers always leave a slot by pigeonhole; the dyadic chain buys one extra noncarrier through forced collision. This does not imply arbitrary unit sets or all coverage.

## Tests
1,752 exact-grid checks on primes 5,7,11,13,17,19 with odd denominators 31,63,97,101 checked no full q-slot cover; 570 sharp-label checks for every odd q from 3 through59, including D(q)=q precisely for 3,9,27. D(5)=4,D(7)=6,D(11)=5,D(13)=12,D(17)=8,D(19)=9,D(31)=10,D(57)=9. Exact replay:
```python
from fractions import Fraction as F
from math import gcd
checks=0
for q in range(3,60,2):
    d=1;z=-2%(3*q)
    while z!=1:
        z=z*(-2)%(3*q);d+=1
    m=q
    while m%3==0:m//=3
    assert (d==q)==(m==1)
    labels=[-pow(2**j,-1,q)*((2*(2**j)+3)//6)%q for j in range(d+1)]
    assert len(set(labels[:d]))==d and labels[d]==labels[0]
    checks+=d+1
assert checks==570
checks=0
for q in (5,7,11,13,17,19):
    for den in (31,63,97,101):
        for num in range(-(den//2),den//2+1):
            labels={-pow(2**j,-1,q)*((2*(2**j)*num+den)//(2*den))%q
                    for j in range(q)}
            assert len(labels)<q
            checks+=1
assert checks==1752
```

## Source map and translations
- [Klein S307](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2242-from-klein-2026-07-14-klein-s307-h-reduces-to-opu.md), [opus THM-754](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-754-seven-clock-recoordinatization-clean-slot.md). Full-window partition is a change of coordinates, not a proof; its L>0 language must be distinguished from equality-only witnesses and origin eligibility.
- [Hardy dyadic equal-valuation phase budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/hardy-lonely-runner-dyadic-equal-valuation-sharp-phase-budget.md), [three-guard simultaneous drop](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/lonely-runner-dyadic-three-guard-simultaneous-drop.md), and [current frontier's Collatz27 filler-cylinder sevenfold lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_lrc_two_edit_ports_20261123/FILLER-COLLATZ-27.md) are three contrasting phase/guard frameworks. Here the alternating signs give a literal signed dyadic carry and ternary denominator; no claim about actual Collatz trajectories. Peer S154's CRT clock at 7,13,19 tracks distinct actual marked residues; here orders in the **3q** modulus, not q alone, determine the first collision.
- Archive rotation index 3730, 19th verified source session.

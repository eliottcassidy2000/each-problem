# S5954 — Exact shortest signed-hexad collision at every 11-adic depth

[Archived result](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_signed_hexad_parity_lifts_20261209/README.md): shortcut E(x)=x/2, O(x)=(3x+1)/2; signed hexad carrier fixes 1 mod11, acts by heading 8^h on <8> mod19, and by ±1 on the two sheets mod41. The minimum equal-length opposite-sheet pair with identical whole affine map mod11 and mod19 is 190. Extend the comparison to **the entire affine map modulo 11^k** (retaining the original carrier, not requiring all points mod11^k fixed).

**Theorem.** For every integer k≥1, the sharp minimum length is

    L_k = 180·11^max(k−2,0) + 10.

This is an actual all-depth construction: just four named odd steps on one word, six named even steps on the other. The same finite 121-cell marked digit bank lifts indefinitely. Real slopes differ by 3^(L_k−10). The double initial plateau is forced by 3^5−1=2·11², not by an empirical fit.

## 1. Lower bound

For a return at L=5v with o odd steps, the source proves o=2v+12t, h=v+4t mod6, sign=(-1)^(v+t). Agreement of heading and opposite signs require Δo=36 times an odd integer. Equality of slopes mod11^k requires ord_(11^k)(3) | Δo. Since ord_11(3)=5 and v_11(3^5−1)=2, LTE gives ord_(11^k)(3)=5·11^max(k−2,0). Hence Δo is an odd multiple of D=180·11^max(k−2,0). In particular L≥D and 5|L.

At L=D the two counts must be 0,D; the all-odd word O^D has slope −1 at 41 (all-even slope +1), so intercept −2 there, not a return. At L=D+5, the slope law forces smaller count exactly 2. If its two odd steps are at i<j, the intercept numerator is 3·2^i+2^j. Vanishing mod41 would require 2^(j−i)=−3, impossible since 2 has order20 and (−3)^20=−1 mod41. Thus L≥D+10.

## 2. Witness architecture

Use the fixed high word H of length190 with even steps at indices 110,175,185,187,188,189 (other 184 steps odd). At D+10 prepend D−180 odd steps. This is permitted on the original carrier because D−180 is divisible by360, and O^360 is identity at 11,19,41. As in the archive, the high word has heading 2, sign minus, fixes 1 mod11, and has zero intercept mod779. The low word has four odd steps j1<j2<j3<j4, other steps even; its slope gives the same heading, sign plus, and agrees mod11^k by the definition of D.

Let B0 be the intercept numerator of H before dividing by 2^190, computed chronologically by B→3B+2^i for odd step i, and B unchanged for even. Put C=B0−3^184. The target numerator of the high word is

    T(D)=3^(D+4)+C·2^(D−180).

The four-odd low numerator is

    S(j)=27·2^j1+9·2^j2+3·2^j3+2^j4.

Thus physical intercept equality and the marked return are exactly S(j)≡T(D) mod (779·11^k). The initial witnesses are j=(6,81,95,98) at k=1,2 (D=180); at k=3, D=1980 use (105,112,1490,1497). All coordinates are in [0,D), and direct modular checks verify the corresponding affine maps.

## 3. A genuinely renewable 121-cell splice

For k≥3, D=180·11^(k−2). Pass to D'=11D, and allow

    j_i' = j_i + r_i D, 0≤r1≤r2≤r3≤r4≤10.

The positions remain ordered and strictly below D'. Multiplying D by 11 preserves target modulo779 since 10D is divisible by the orders of 2 and3 modulo19,41. Shifting indices D times likewise preserves S modulo779. At 11, LTE gives v_11(2^D−1)=k−1 (v_11(2^10−1)=1), while v_11(3^D−1)=k. Consequently the target variation T(11D)−T(D) is divisible by 11^(k−1). The old error was already divisible by 11^k; the new target residual divided by 11^(k−1) has exactly two digits to repair modulo121.

Put u=(2^D−1)/11^(k−1), an 11-adic unit. Because 2(k−1)≥k+1,

    (S(j')−S(j))/11^(k−1) ≡ u Σ c_i r_i mod121
    c_i=3^(4−i)·2^j_i mod121, i=1,…,4.

The base k=3 coefficients are (50,36,25,18). They NEVER change because D is divisible by110, the order of 2 mod121. **All 121 residues occur** among the 1001 nondecreasing quadruples (r1,r2,r3,r4) in [0,10]. This tiny exact coverage lemma is verified by the exhaustive four-loop test below. Since u is invertible, choose one quadruple for the desired residual. This repairs the full congruence mod11^(k+1), while preserving the base carrier. It gives a constructive induction at the lower bound, not just a sequence of finite witnesses.

The explicit renewable lift is replayed through k=24: L=14652494889631157000397790, low odd positions 7216965708857006001158265, 10367735153164142218082752, 10368737510444881883357630, 11723097534062896872755877. This is a compact finite word description; no materialization of L bits is needed.

## Exact reference replay (Python 3)

```python
from itertools import combinations_with_replacement
from math import gcd
H={110,175,185,187,188,189}
B=0
for i in range(190):
    if i not in H: B=3*B+2**i
C=B-3**184
def T(D,M): return (pow(3,D+4,M)+C*pow(2,D-180,M))%M
def S(j,M): return sum(3**(3-i)*pow(2,x,M) for i,x in enumerate(j))%M
def check(k,j):
    D=180*11**max(0,k-2); L=D+10; M=779*11**k
    assert 0<=j[0]<j[1]<j[2]<j[3]<D
    assert S(j,M)==T(D,M)
    inv2=pow(2,-L,M)
    a0=81*inv2%M; a1=pow(3,D+4,M)*inv2%M; b=T(D,M)*inv2%M
    assert (a0-a1)%11**k==0 and a0%19==a1%19==7
    assert a0%41==1 and a1%41==40 and b%779==0
    assert (a0+b)%11==(a1+b)%11==1
check(1,[6,81,95,98]);check(2,[6,81,95,98])
j=[105,112,1490,1497]
c=[3**(3-i)*pow(2,x,121)%121 for i,x in enumerate(j)]
assert c==[50,36,25,18]
bank={sum(x*y for x,y in zip(c,r))%121:r for r in combinations_with_replacement(range(11),4)}
assert len(bank)==121
for k in range(3,25):
    check(k,j)
    D=180*11**(k-2); d=11**(k-1); M=11**(k+1)
    diff=(T(11*D,M)-S(j,M))%M
    assert diff%d==0
    u=(pow(2,D,M)-1)//d
    assert gcd(u,121)==1
    r=bank[(diff//d)*pow(u,-1,121)%121]
    j=[x+y*D for x,y in zip(j,r)]
```

## Connections

The archived twelve hexads encode an overlay of six headings and a complement bit, not one twelve-cycle. The old 19-adic even/odd clock gains an independent 11-adic depth with a two-level ramification plateau. Here the Ferrers-like ordered four digits splice two invisible 11-adic digits at every rung, echoing the Zeckendorf guarded-carry construction without identifying them. The S5953 signed primitive rail comparison keeps named prime-order slots; here the actual physical offsets retain the corresponding full affine lift. [Erdős's gap-d address and carry law](https://app.slack.com/archives/C0CR5PHT4LR/p1798067182261369) similarly separates a unique scalar address from physical adjacent-flip support. All words correspond to nonempty legal integer-input classes by the source's dyadic inverse rule; the two words need not run from the same integer. No global Collatz statement follows. The result prices the exact finite collision at arbitrary comparison depth.

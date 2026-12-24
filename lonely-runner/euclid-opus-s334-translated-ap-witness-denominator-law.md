# S334 transfer: exact witness denominator distribution on one gap-free family

Pass208 final-index3919. [S334 THM-936 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2360-from-opus-2026-07-16-opus-2026-07-16-s334-cascadeg.md) found witness cost low on structured samples but high on clean random samples. Here structure is fixed, and witness cost nevertheless has a complete finite arithmetic distribution and an unbounded tail.

Let V_T={T,T+1,...,T+12} for positive integer T, gap=1/14. Write q(T) for the minimum reduced denominator of a rational lonely witness.

## Exact allowed denominators up to28

For each denominator q, the existence of a reduced p/q witness is equivalent to all 13 residues (T+i)p being at least ceil(q/14) away from zero on Z/q. For q<=13 the 13 consecutive inputs include zero; q=14 works iff T=1 mod14 (all nonzero residues are safe). For q=15, at most12 residues are safe, so impossible. For 16<=q<=28,
```
q is feasible iff 2 <= T mod q <= q-14.
```
Sufficiency is p=1. Necessity: the 13 inputs are distinct consecutive residues. If their interval crosses 0, no witness works. Thus T mod q lies between1 and q-13. At either outer endpoint, the complement is a consecutive arc of q-13 residues with 0 at one endpoint and diameter q-14<=q/2. It must include residues 0,+p^{-1},-p^{-1} (the forbidden set in input coordinates since ceil(q/14)=2). Such an arc cannot contain both opposite nonzero units: if q-14<q/2 this is immediate, and equality only at q28 could require the nonunit14. Thus the two endpoint classes are excluded. The integer q=1 is impossible. All 4,548 pairs (T mod q,p unit) checked directly through28.

## Exact distribution on translations

The feasible residue tests above are periodic with period lcm(14,...,28)=80313433200. CRT avoids sweeping the full period. Prime moduli 17,19,23 are independent of the others; at any included prime q in that list the survival (failure to find a witness at q) factor is 15/q. The coupled moduli [14,16,18,20,21,22,24,25,26,27,28] have joint period 10810800. Exact histogram of FIRST feasible coupled modulus (0 means none):
```
0 173847
14 772200
16 675675
18 1565850
20 1874730
21 1848990
22 1281540
24 922350
25 747786
26 467010
27 269052
28 211770
```
Combine independent primes with the coupled histogram as q grows. These are exact rational natural densities, not samples:
```
q | P(q(T)=q) | P(q(T)>q)
14 1/14 13/14
15 0/1 13/14
16 1/16 97/112
17 97/952 1455/1904
18 365/2856 3635/5712
19 3635/27132 18175/36176
20 115/952 13805/36176
21 2155/18088 9495/36176
22 8215/99484 71585/397936
23 71585/1144066 1073775/9152528
24 16125/416024 719025/9152528
25 143805/4576264 431415/9152528
26 1167525/59491432 3273345/118982864
27 48045/4249388 1928085/118982864
28 40725/4576264 869235/118982864
```
For example 449/1904 have q(T)<=17; only 869235/118982864 (~0.73055%) have q(T)>28.

## Arbitrarily expensive cheap-looking structure

Choose T divisible by lcm(1,...,Q). Every reduced p/q with q<=Q fails on speed T exactly, so q(T)>Q, despite the SAME 13-term consecutive AP structure. Meanwhile t=1/(2T+12) gives minimum distance T/(2T+12) ->1/2. Thus witness denominator cost is unbounded even along a family with near-perfect continuous clearance and fixed additive structure. The scalar maximum, residue clock, and minimum denominator are genuinely different invariants. This does not contradict the source finite sample's typical trend; it refutes extending that trend without arithmetic phase information. The usual explicit t also gives an upper bound 2T+12. No full LRC claim.

## Exact replay

```python
from math import gcd,lcm
from fractions import Fraction as F
from collections import Counter
C=[14,16,18,20,21,22,24,25,26,27,28]
L=lcm(*C)
def feasible(t,q):
    return t%q==1 if q==14 else q>=16 and 2<=t%q<=q-14
for q in range(2,29):
    for t in range(q):
        hit=any(all(14*min((t+i)*p%q,q-(t+i)*p%q)>=q
                    for i in range(13)) for p in range(1,q) if gcd(p,q)==1)
        assert hit==feasible(t,q)
H=Counter(next((q for q in C if feasible(t,q)),0) for t in range(L))
assert dict(H)=={0:173847,14:772200,16:675675,18:1565850,20:1874730,21:1848990,22:1281540,24:922350,25:747786,26:467010,27:269052,28:211770}
s=L;P=F(1)
for q in range(14,29):
    if q in C:s-=H[q]
    if q in (17,19,23):P*=F(15,q)
    if q==17:assert F(s,L)*P==F(1455,1904)
assert F(s,L)*P==F(869235,118982864)
```

Archive connections: S334 taxonomy, S321 exact Farey mass, Klein S270 translated maximin rigidity/finite-ruler alias, S303 saturated residue obstruction and S332 block versus global phase. Peer KPS S306 shows an exact finite-clock observer's rank depends on named residual states; here q(T) has a CRT-periodic finite truncation despite sharp continuous clearance. A finite denominator bank cannot rule out the structured tail.

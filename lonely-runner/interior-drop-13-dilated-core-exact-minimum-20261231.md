# S3 transfer: exact all-dilation interior-drop 13-runner density

Source: [June 15 S3](https://github.com/eliottcassidy2000/math/commit/ac7c493f00d293d1551ef574d633481c369f17a8). The later [June 16 S6 exact interval computation](https://github.com/eliottcassidy2000/math/blob/main/04-computation/lrc14_largespeed_decoupling_reduction_mac-mini-2026-06-16-S6.py) already identifies the undilated j=6, r=98 example and reports its 0.00524 value. The new claim is the exact minimum over the entire indicated primitive family, including unbounded dilation and outsider speed.

Let C_j={1,...,13} minus {j}. For S=d C_j union {r}, where d,r>0, r not in d C_j, gcd(S)=1, and at least one element is divisible by 14, put L(S)=measure{t in [0,1): ||vt||>1/14 for all v in S}.

**Theorem.** The minimum is 7/1716, attained precisely for (j,d,r)=(6,2,63) and (6,2,69) in this parametrization. Among d=1 boards the minimum is 1543/294294, uniquely j=6,r=98. This is a restricted-family result, not the global LRC extremum or a proof of LRC(14).

Proof. Put I_j={t in [0,1): all C_j safe}, D=5045040. Every endpoint is an integer multiple of 1/D. The table lists total numerator D|I_j|, number of connected intervals, and the minimum in the finite d=1 bank (r=14,28,...,994), by j.

|j|numerator|intervals|finite d=1 minimum|
|---:|---:|---:|---:|
|1|360360|2|3/49|
|2|152460|2|179/7644|
|3|203280|4|115/3822|
|4|122220|4|893/84084|
|5|181692|8|3617/140140|
|6|41160|4|1543/294294|
|7|423262|6|57191/2522520|
|8|228000|4|1471/42042|
|9|294570|6|2701/56056|
|10|121600|4|718/45045|
|11|312378|10|3953/76440|
|12|61344|4|563/105105|
|13|172042|12|4637/194040|

Each C_j has gcd 1 (it contains consecutive integers), hence gcd(d,r)=1. Decompose a uniform t by x=dt mod 1 and a uniform independent h in {0,...,d-1}, t=(x+h)/d. Conditional on x in I_j, the outsider's phase runs through a translate of the d-point grid because r is coprime to d. An open bad arc of length 1/7 has at most ceil(d/7) grid points away from a finite set of endpoint coincidences. Consequently L(S) >= (1-ceil(d/7)/d)|I_j|. For d>=3 the factor is at least 2/3, and hence all such boards exceed 7/1716. For d=2 it is at least 1/2. The table shows j=6 is the unique candidate to reach 7/1716 because |I_6|=7/858. The two phases are separated by 1/2; one is bad iff ||r x||<1/7, up to endpoints. Thus equality holds iff I_6 is contained, up to endpoints, in {x: ||r x||<=1/7}. Its four open intervals have endpoint numerators
[[803880,810810],[870870,884520],[4160520,4174170],[4234230,4241160]].
The longest width is 13650/D, whereas every connected closed bad interval for r x has width 2/(7r). Therefore r<=2D/(7*13650)=105.6 (in fact the exact rational bound suffices). The finite odd r test gives exactly 63 and 69. Both meet the multiple-of-14 condition through the core's speed 14, and have distinct primitive speeds.

For d=1 the required multiple of 14 must be r. The periodic bad indicator has mean 1/7. The difference of its primitive from the linear mean primitive has oscillation (1/7)(6/7)/r=6/(49r); consequently |L(C_j union {r})-(6/7)|I_j|| <= (number of intervals)*6/(49r). For r>=1000 the lower bound (6/7)(7/858)-72/49000 exceeds 1543/294294. So only the finite bank in the table needs checking. Its minimum, uniquely at j=6,r=98, is strictly above 7/1716.

Exact replay, using integer interval endpoints and rational masses (no floating-point tests):
```python
from fractions import Fraction as F
from math import lcm
D=14*lcm(*range(1,14))
def core(j):
    E={0,D}
    for v in range(1,14):
        if v==j: continue
        for k in range(v+1):
            E.add(max(0,min(D,(14*k-1)*(D//(14*v)))))
            E.add(max(0,min(D,(14*k+1)*(D//(14*v)))))
    e=sorted(E); I=[]
    for a,b in zip(e,e[1:]):
        if all(min((v*(a+b))%(2*D),2*D-(v*(a+b))%(2*D))*14>2*D
               for v in range(1,14) if v!=j):
            if I and I[-1][1]==a: I[-1]=(I[-1][0],b)
            else: I.append((a,b))
    return I
def bad(I,r,w):
    # ||r*x|| <= w/14 (w integer, here 1 or 2).
    def P(x):
        q,z=divmod(14*r*x+w*D,14*D)
        return q*(2*w*D)+min(z,2*w*D)
    return F(sum(P(b)-P(a) for a,b in I),14*r*D)
Is=[core(j) for j in range(1,14)]
Ms=[F(sum(b-a for a,b in I),D) for I in Is]
assert min(Ms)==F(7,858) and Ms.index(min(Ms))==5
assert [r for r in range(1,106,2) if bad(Is[5],r,2)==Ms[5]]==[63,69]
bank=[(M-bad(I,r,1),j,r)
      for j,(I,M) in enumerate(zip(Is,Ms),1)
      for r in range(14,1000,14)]
res=min(bank)
assert res==(F(1543,294294),6,98)
assert sum(x[0]==res[0] for x in bank)==1
assert F(6,7)*min(Ms)-F(72,49000)>res[0]
print("minimum",min(Ms)/2,"at d=2, r=63 or 69")
```

Connection: the literal phase register is the same type of mark kept in the recent [all-denominator marked Farey-side compiler](https://github.com/eliottcassidy2000/each-problem/commit/2ce28cfded716a52275bb9a0830d9db438182456), but here it is the *integrated measure*, not peak clearance or first denominator. The d=2 equality is a whole-cylindrical support constraint, not a weak average. The 13 core deletions make the old end-drop reduction exact in this wider family without claiming that every speed set has a small core.

Independent audit: a separate exact integer interval-event computation reproduced all 13 core masses, the 923-entry d=1 bank and both d=2 equality cases; it also checked the analytic cutoff and gcd conditions.

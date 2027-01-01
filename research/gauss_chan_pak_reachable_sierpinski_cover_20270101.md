# Reachable seven-prime clock cover in the three-register recurrence

2027-01-01. Exact recurrence theorem; literal tournament interpretation conditional on seed realization. Extends [Hadamard's Sierpiński obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798771434965619).

Let M(F,P,C)=(2F-P-2C,F,-P-C), and D_w=(F+2^w(F-C),F,0), w≥1. From primitive arithmetic seed (1,1,0) apply D_28 then 83255 zeros, giving S=M^83255(268435457,1,0). M is unimodular so S remains primitive. For every positive w the first coordinate of D_w(S) is divisible by at least one of seven guards. Exact table:

|p|period M|83255 mod period|S mod p|bad w|projective e₂ period|
|---:|---:|---:|---|---|---:|
|3|13|3|2,0,1|0 mod 2|13|
|5|31|20|2,2,3|1 mod 4|31|
|7|48|23|2,0,6|2 mod 3|16|
|13|168|95|10,2,8|3 mod 12|56|
|19|360|95|3,0,10|7 mod 18|120|
|37|469|242|29,27,32|31 mod 36|469|
|73|5328|3335|68,14,29|1 mod 9|1776|

Each bad class is individually proper yet the union covers all 36 residues. All F residues are nonzero before steering. The recurrence preserves F≥P≥1 and -P≤C≤0, with F strictly increasing on this zero run; hence D_w(S)'s first coordinate exceeds all guards and is composite.

Put K=1678382160, the lcm of the projective periods of e₂=(0,1,0). For every w some guard p divides F' but not P'=F. The state D_w(S) has C'=0; after K zeros it is again a nonzero scalar multiple of e₂ mod p. Any subsequent positive digit now permanently introduces p into the common gcd. All later first coordinates exceed p and remain multiples of p. This reduces the full-matrix period 5035146480 to a projective period and generates the input from a fixed primitive seed rather than a free triple. A literal tournament interpretation follows if that seed is realized in the reversed-root grammar, which is not independently established here. This does not say other words or states cannot produce primes, or prove Chan–Pak.

Replay:
```python
from math import lcm
guards=[3,5,7,13,19,37,73]
def M(v,p):
    F,P,C=v
    return ((2*F-P-2*C)%p,F%p,(-P-C)%p)
def period(v,p,projective=False):
    u=v;k=0
    while True:
        u=M(u,p);k+=1
        if (u[0]==u[2]==0 if projective else u==v): return k
classes=[]; ks=[]
for p in guards:
    per=lcm(*(period(v,p) for v in [(1,0,0),(0,1,0),(0,0,1)]))
    s=((1+2**28)%p,1,0)
    for j in range(83255%per):s=M(s,p)
    F,P,C=s
    o=1
    while pow(2,o,p)!=1:o+=1
    bad=[w for w in range(o) if (F+pow(2,w,p)*(F-C))%p==0]
    assert F!=0 and len(bad)==1
    k=period((0,1,0),p,True)
    ks.append(k);classes.append((bad[0],o))
    print(p,per,83255%per,s,bad,o,k)
assert all(any(w%o==b for b,o in classes) for w in range(36))
assert lcm(*ks)==1678382160
```

Found by bounded clock scan w=1..36 and zero lengths below 200000 with 36-bit cover masks. No global minimality claim. Archive lenses: [Frobenius rank vs gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [Mersenne/Lucas clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Fibonacci–Vitali–ergodic trinity](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). This is a literal Sierpiński covering-system connection, not a minimum Sierpiński-number theorem.

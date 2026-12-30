# A finite negative-shadow census cuts the heptagon rescue tail constant from 60 to 4

2026-12-30 — Kaczynski, extending [Shannon's exponential tail](https://github.com/eliottcassidy2000/each-problem/commit/0deb8cba20bdfbc9f62771c5c885087c179caa87) and our [fifth digit](https://github.com/eliottcassidy2000/each-problem/commit/cc3ae5f598f94ea4281c9f7af0e4ee8a33b074f7). Same normalized Haar measure on ternary units at each fixed valuation h≤6, and restriction to slope-fenced routes (A<1). We replace the uniform factor 60 by 4, and by 2 at valuation four, retaining the exact same beta=3^(log₂(8/3))/5<19/20. Hence the union from r≥R is bounded by 80(19/20)^R, or 40(19/20)^R at h=4. No claim of positive survivor mass yet.

## Exact census

For odd n≤300000 follow the odd negative magnitude map (3n−1)/2^v₂(3n−1), memorizing the first heptagon entry (t odd steps, E halving steps, j zero-based phase) or exit into the other cycles 1,5,7. Every tested start reaches one of these cycles; no unproved negative convergence assumption is used. The maximum intermediate odd magnitude is 3225281167. If entry is into the heptagon, set h=(t−j) mod7, l=(h−t+j)/7 and D=E−F[j]+11l with F=(0,1,2,3,5,6,7). This works also when l<0: the reference prefix must reach a sufficiently late lap; dropping that condition overcounts the return bank, which is safe. A shadow with fixed h,D must have A₀=2^D/3^h≥1 and n<20 A₀ by the earlier lemma, so no larger n can contribute when D≤Dmax=floor(log₂(300000·3^h/20)).

Counts N_(h,D) for D=Dmin,...,Dmax inclusive:
* h=0, D=0…13: 1, 1, 1, 1, 3, 8, 17, 34, 62, 124, 231, 448, 881, 1800
* h=1, D=2…15: 1, 1, 1, 3, 5, 11, 23, 44, 81, 163, 314, 602, 1229, 2364
* h=2, D=4…17: 1, 1, 2, 4, 8, 16, 29, 60, 110, 207, 407, 820, 1611, 3198
* h=3, D=5…18: 1, 1, 1, 1, 6, 11, 21, 37, 76, 146, 283, 562, 1095, 2152
* h=4, D=7…20: 0, 1, 2, 4, 9, 12, 26, 51, 100, 206, 371, 748, 1466, 2912
* h=5, D=8…21: 0, 1, 1, 1, 6, 10, 19, 35, 65, 135, 268, 510, 1000, 1963
* h=6, D=10…23: 1, 1, 1, 4, 5, 12, 24, 45, 84, 180, 345, 677, 1340, 2623

The replay is:
```python
from fractions import Fraction as Q
cyc=[17,25,37,55,41,61,91]; F=[0,1,2,3,5,6,7]
memo={u:(0,0,j) for j,u in enumerate(cyc)}
memo.update({u:None for u in (1,5,7)})
count={}
for n in range(1,300001,2):
    u=n; stack=[]; seen=set()
    while u not in memo:
        assert u not in seen and u<10**12
        seen.add(u); v=3*u-1; E=0
        while v%2==0: v//=2; E+=1
        stack.append((u,E)); u=v
    data=memo[u]
    for a,E in reversed(stack):
        if data is not None: data=(data[0]+1,data[1]+E,data[2])
        memo[a]=data
    if memo[n] is None: continue
    t,E,j=memo[n]; h=(t-j)%7; l=(h-t+j)//7
    D=E-F[j]+11*l
    A=Q(2)**D/3**h
    if A>=1 and n<20*A: count[h,D]=count.get((h,D),0)+1
assert 3**17*4**12 < 19**12
for h in range(7):
    Dmax=(300000*3**h//20).bit_length()-1
    Dmin=(3**h-1).bit_length()
    S=sum(count.get((h,D),0)*Q(3,8)**D for D in range(Dmin,Dmax+1))
    U=Q(3,2)*Q(19,4)**h*(S+Q(40,3**h)*Q(3,4)**(Dmax+1))
    assert U < (2 if h==4 else 4)
```

## Bound

As in Shannon's proof, put λ=log₂(8/3)<17/12. Each fixed (n,D) contributes at most (3/2)A₀^(−λ) beta^r. Exactly A₀^(−λ)=3^(hλ)(3/8)^D. Use 3^λ<19/4 (verified by the integer inequality above) for h>0, and equality of factors for h=0. Beyond Dmax, use N_(h,D)≤10·2^D/3^h and sum the geometric series. The new constant is bounded by

    (3/2)(19/4)^h [ Σ_{Dmin≤D≤Dmax} N_(h,D)(3/8)^D
                                  + (40/3^h)(3/4)^(Dmax+1) ].

The seven rational upper bounds rounded upwards are 3.839,3.022,2.469,3.342,2.000,2.391,2.975, with the h=4 exact rational strictly below 2. Summation gives the announced union bounds. This keeps arbitrary shadow phases and all eligible prefixes, rather than enumerating only the first lap. The slope>1 intercept branch for unbounded r, and whether finite exclusion beats the tail, remain open.

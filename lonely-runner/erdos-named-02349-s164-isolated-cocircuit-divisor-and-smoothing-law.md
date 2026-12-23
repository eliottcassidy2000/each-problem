# S164 — all-order isolated-cocircuit divisor law, exact 14-runner period and smoothing charge

Named rotation 2349. [S164 kernel-homotopy source](https://github.com/eliottcassidy2000/math/commit/bfd3f6ec5c2b9d4cefcf92c352069b0290e4e80d), [tope-wall source](https://github.com/eliottcassidy2000/math/commit/372a88c8c99b2777d15bf24e43ddd5a305fd49e9), [chronological receipt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47311-L47333). The historic audit treated isolated threshold witnesses mainly as AP/GW equality atoms. Even strict rows can have many isolated **closed** witnesses elsewhere. Here we classify EVERY isolated safe point, with physical owners, for all orders and arbitrarily tall one-swaps, and measure their local smoothing defect.

## 1. General theorem for n>=3, all heights

Let S={1,...,n-1} minus {r} plus {w}, w>=n, at threshold1/n. A closed-safe isolated point has at least one boundary owner entering danger to each side. Each such point is reduced a/(nh), with integer h>=1, gcd(a,nh)=1. Indeed a boundary equality v a/q = j ±1/n forces n|q and h|v. Since there is only one outsider, at least one owner is retained, so h<=n-1.

If h>=2, two retained opposite-sign owners v,u would satisfy nh|v+u; impossible since 2(n-1)<2n<=nh. Also two retained same-sign binders cannot coexist at h>=2: equal residue forces nh|v-u. Thus an isolated point with h>=2 has exactly one retained owner v and the outsider, with opposite boundary signs; necessarily nh|w+v. All such higher-denominator witnesses in one physical row therefore have **the same retained owner**

    v=n-(w mod n),  K=(w+v)/n,
    h divides gcd(v,K), h>=2.

When w mod n=0 there is no such v and no isolated q=n witness either.

Define the finite labelled dictionary C_r(v,h) as the set of reduced numerators a of a/(nh), 0<a<nh/2, at which all retained speeds are weak-safe and v is a boundary owner. Omit v=r. Its definition is independent of w; compute using integer residues. Each dictionary entry supplies both reflected points ±a/(nh) exactly when h|K. These are distinct and exhaustive: all core distances meet threshold, and w+v divisible nh forces the outsider onto the opposite boundary.

At h=1, all retained speeds are safe at every primitive a/n. If w mod n is not0, all speeds are safe there. Opposite binders are the two unit-facing sites ±a^-1 mod n. Removing r spoils exactly two primitive phases if r is a unit, and the outsider restores them as isolated points iff w=r mod n. For all other phases both retained binders remain. Thus the exact number of isolated safe points is

    I(r,w)=0 if n|w;
    otherwise φ(n) - 2 [gcd(r,n)=1 and w≠r mod n]
              + 2 Σ_{h>=2, h|gcd(v,K)} |C_r(v,h)|.

This is an all-height divisor law; no scan across actual w is needed. It classifies **isolated points**, not all weak-safe points or endpoints of positive-length components.

For a fixed removal, minimal period in w is n*lcm of all active h. If dictionary empty use lcm1. Proof: n multiples are exactly the zero row (for n with φ(n)>2; for small n the zero-pattern qualification matters, so this minimal-period statement is asserted for n=14 only). A period must be divisible by n. On each nonzero residue w≡n-v, all dictionary weights positive, maximum iff K divisible by the lcm of its active h. Any period must preserve this precise congruence class, hence divisible by each active period in K. Conversely the product lcm guarantees repetition.

## 2. Complete 14-runner dictionary

Notation: v:h(a-list), only nonempty higher-denominator half-templates listed; reflect each. The 39 primitive q14 half-templates have already been dealt with by the formula. There are 64 higher ones.

```text
1: 2:2(1)
2: 4:4(27)  13:13(85)
3: 6:2(9);6(29)  13:13(57)
4: 8:8(27,29)  11:11(41)  13:13(43)
5: 10:2(11);10(27,29,57)  11:11(29)  12:4(23)  13:13(71)
6: 11:11(27)  12:4(9);12(29)  13:13(29)
7: 8:8(15)  9:9(55)  10:10(41)  11:11(43)  12:12(71)  13:13(27)
8: 7:7(13)  9:3(5)  11:11(57)  13:13(69)
9: 7:7(43)  8:8(13)  10:2(3)  11:11(69)  13:13(41)
10: 7:7(29)  9:9(13)  11:11(15)  13:13(55)
11: 4:4(15)  5:5(13)  6:2(5)  7:7(27)  8:8(41)  9:3(19)  10:10(13)  12:4(5)  13:13(83)
12: 5:5(29)  7:7(41)  11:11(13)  13:13(15)
13: 2:2(13)  3:3(13)  4:4(13)  5:5(27)  6:6(13)  7:7(15)  8:8(43)  9:9(29)  10:10(43)  11:11(71)  12:12(13)
```

Minimal period and maximum number (actual points, not half-templates):

| removal | period | max |
|---:|---:|---:|
|1|28|6|
|2|728|8|
|3|1092|8|
|4|16016|10|
|5|40040|12|
|6|24024|10|
|7|720720|8|
|8|42042|8|
|9|112112|6|
|10|126126|8|
|11|152880|6|
|12|70070|8|
|13|388080|6|

In particular a strict one-swap row can have **twelve isolated closed witnesses**, exactly at r=5 and w≡130 mod140. At r5, the extra templates all come from the same retained v10 and h=2,10, giving eight higher-denominator points in addition to four q14 ones. This attains the maximum over the entire infinite one-swap bank. The max-denominator 182 is attainable (e.g. r2, w169, a85). At every r and every multiple w of14, there is no isolated closed witness, though S158 and S162 already certify strict open safety for these rows. Global period is 14*lcm(1..13)=5045040.

Independent exhaustive sweeps of all actual one-swaps through w180 verify 2171 rows and 766074 rational endpoint events, including charges below. The exact distribution over each residue period can be computed from gcd(K,v): for uniform K mod v, count φ(v/d) with gcd(K,v)=d, so no exponentially tall height search is necessary. Full common-period histograms (each sums to 5045040):
```text
1: 0:360360 4:4144140 6:540540
2: 0:360360 6:4566870 8:117810
3: 0:360360 4:4116420 6:508200 8:60060
4: 0:360360 6:4579155 8:60480 10:45045
5: 0:360360 4:3993570 6:655074 12:36036
6: 0:360360 6:4534110 8:120540 10:30030
7: 0:360360 6:4473049 8:211631
8: 0:360360 6:4452600 8:232080
9: 0:360360 4:3987135 6:697545
10: 0:360360 6:4532680 8:152000
11: 0:360360 4:3611487 6:1073193
12: 0:360360 6:4500648 8:184032
13: 0:360360 4:3566407 6:1118273
```

## 3. Local smoothing charges are not all positive

At any isolated point t0 let P,M be the counts of opposite boundary signs. On a sufficiently small punctured neighborhood N(t)=D_S(t) is exactly P on one side and M on the other; all nonbinding speeds have nonzero slack. For a centered absolutely continuous symmetric probability kernel with support radius smaller than distance to the next distinct danger endpoint, the convolved danger-minus-one has EXACT value

    (P+M)/2 -1.

Thus the geometric support radius of a safe interval is zero there, but this smoothing defect need NOT be positive: if there is one owner per side, D-1 is zero a.e. locally. The isolated safe point itself is invisible to this convolution. For non-symmetric kernels the corresponding formula uses the two side masses.

All higher-denominator points here have P=M=1 and vanish to this local scalar. At q14 one extra outsider can make a two-versus-one binding, producing charge 1/2 at precisely two reflected phases whenever w is a unit and either r is not a unit or w not in ±r mod14. Otherwise every isolated point is uncharged. This exact distinction is stronger than simply naming AP/GW's zero support radius: positive-open rows may carry both free and charged isolated components. It also explains why “kernel crosses boundary” does not imply a nonzero scalar Fejer defect.

## 4. Compact exact replay

```python
from math import gcd,lcm
from collections import Counter
n=14
D={}
for r in range(1,n):
    R=set(range(1,n))-{r}
    D[r]={}
    for h in range(2,n):
        q=n*h
        for a in range(1,q//2):
            if gcd(a,q)!=1:continue
            ds={v:min(a*v%q,(-a*v)%q) for v in R}
            if min(ds.values())<h:continue
            bind=[v for v,x in ds.items() if x==h]
            if bind:
                assert len(bind)==1
                v=bind[0]
                D[r].setdefault(v,{}).setdefault(h,[]).append(a)
assert sum(len(A) for z in D.values() for y in z.values() for A in y.values())==64
def predict(r,w):
    t=w%n
    if not t:return 0,0
    v=n-t; K=(w+v)//n
    unit=gcd(r,n)==1
    I=6-2*(unit and t!=r)
    I+=2*sum(len(A) for h,A in D[r].get(v,{}).items() if K%h==0)
    charge=2*(gcd(t,n)==1 and (not unit or t not in (r,n-r)))
    return I,charge
def physical(r,w):
    S=(set(range(1,n))-{r})|{w}
    L=n*lcm(*S); E={}
    for v in S:
        for j in range(v):
            for a,i in [(1,0),(n-1,1)]:
                x=L*(n*j+a)//(n*v)
                E.setdefault(x,[0,0])[i]+=1
    k=n-1; I=C=0
    for x,(out,inn) in sorted(E.items()):
        if k-out==0 and out and inn:
            I+=1; C+=(out+inn==3)
            assert out+inn in (2,3)
        k+=inn-out
    return I,C,len(E)
checks=events=0
for r in range(1,n):
    for w in range(n,181):
        I,C,e=physical(r,w)
        assert (I,C)==predict(r,w)
        checks+=1; events+=e
assert (checks,events)==(2171,766074)
for r in range(1,n):
    P=n*lcm(*(h for y in D[r].values() for h in y))
    print(r,P,max(predict(r,w)[0] for w in range(P)))
```

## Cross-archive bridges

* [S49 marked primitive apex shell](https://github.com/eliottcassidy2000/each-problem/commit/a22808a59163818fc5331c47b78076898dd6f77f): h is a physical common factor of both boundary owners, not just denominator metadata.
* [S53 two-sided unit apex patterns](https://github.com/eliottcassidy2000/each-problem/commit/69700a8f34581b29b6176a37e4d7afd50e04c947): keep binding signs; the charges here are exactly the local side-count sum minus two.
* [S134 eventual translation spectrum](https://github.com/eliottcassidy2000/each-problem/commit/d5a407de7740720db9dc87fad6682d8722e139bf): fixed finite residues can preserve the isolated phase inventory even while true M differs; our divisor periods give a new exact instance.
* Neményi's [shared-port cycle overlaps](https://github.com/eliottcassidy2000/each-problem/commit/880d0dd0e8b40e2383f6180543437c3a8bcb0ab3) and Parmenides' [named delayed repair projection](https://github.com/eliottcassidy2000/each-problem/commit/9de327028b3907d5ebf777fac36379d8f0db76f5) reinforce the distinction: charge an actual named event once; here all high-h transfers share literally the same owner v, whose divisor coordinates determine their simultaneous occurrence.

No general LRC theorem is claimed. The all-height one-swap isolated-cocircuit and local smoothing part is now exact, including mixed positive-open / isolated closed rows.

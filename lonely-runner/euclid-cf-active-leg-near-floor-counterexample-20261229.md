# Continued-fraction active-leg law fails at a unique near-floor pinch

Transfer 576, frozen index4287 [opus July19 S403](https://github.com/eliottcassidy2000/math/commit/5e66f90d16f3895ea63636546accbb31cc0c075a). Read full reflection and [actual CF script](https://github.com/eliottcassidy2000/math/blob/5e66f90d16f3895ea63636546accbb31cc0c075a/04-computation/lrc_cf_active_leg_law_opus_S403.py). HYP-7970 conjectured that at a pinched maximizer at least one active speed is a convergent denominator of the phase. The proposed correction excluding shallow multi-active maxima does not save it.

**Exact counterexample:** V={1,2,3,4,5,7,8,9,10,11,12,13,69} (replace 6 by 69). Its clearance is **3/40<1/13**, with only reflected maximizers t=7/40,33/40. At t=7/40 the sole active pair is (69,11), with residues 3 and 37 modulo40 respectively. The continued fraction [0;5,1,2,2] has denominator list 1,5,6,17,40 (other final rational expansion adds 23). Neither actual leg is a convergent denominator. This is a bona fide unique straddling pinch arbitrarily far from a shallow multi-active excuse. The value itself appeared in [transfer 566's all-height one-substitution classification](https://github.com/eliottcassidy2000/each-problem/commit/7a4d5fc7377a92355d82c7f1197dabada832c483); it was absent from S403's positive CF corpus.

## Exact upper certificate for 3/40

For a positive runner family, the minimum of its distance tents is piecewise linear. At a positive maximum of height <1/2 no active tent can have a cusp (only at 0 or 1/2), so there must be increasing and decreasing active branches. Their intersection is a rational t=a/(v+w). A maximum 1/2 must occur at a phase with denominator 2v for some active speed. These two classes of denominators suffice for global maxima, and **all numerators** must be checked, including pairs that reduce to a smaller denominator absent from the original list. Reflected phases reduce to t in (0,1/2]. For the displayed V the 38 candidate denominators reduce to 530 distinct half-circle fractions. The largest clearance is 3/40 at 7/40, next 6/81 at 13/81 and 14/81. Independent full sweep of all 2907 reduced half-circle fractions of denominator <=138 gives identical maximum and unique half-circle phase. The residues in speed order at that phase are 7,14,21,28,35,9,16,23,30,37,4,11,3. No hidden tie.

The arithmetic identity in HYP-7970, D=|v*a-p*q|*(s_pair/q), is just the active residue equality with p the nearest integer. It is valid for every active leg, with no CF hypothesis. The observed CF condition is the extra false assertion. Here the represented pair sum is 80, determinant 6, and reduced phase denominator 40; residue remainder3 times represented ratio2 equals6. The smaller leg 11 gives nearest fraction 2/11, a **semiconvergent** (5+6), explaining how the conjecture might be repaired locally.

## Breadth checks and an infinite careless-form failure

1. All 3,081 one-substitution families of [1,13] with replacement 14..250: exact maximizing phases and both rational continued-fraction expansions. At least one sole-straddling-pair CF failure in 1,302 families; intermediate-convergent failure in 103. There are 23 families with G<1/13; only the single (6,69) has a CF failure and none has a semiconvergent failure. The 103 includes the (6,63) family with G=2/25 and unique pair (12,63) at 13/75; neither leg is even intermediate there. Thus a universal semiconvergent extension at all pinched maxima is false too.
2. In the 46,410 two-substitution families of [1,13] with replacements 14..48, only three have G<1/13. At all unique straddling pairs in these three, at least one leg is a convergent. This is a finite restricted test, not a lower-order spectrum claim.
3. For every n>=2, A>=2, consecutive speeds [A,A+n−1] have G=A/(2A+n−1) by the [exact progression radius theorem](https://github.com/eliottcassidy2000/each-problem/commit/ac3690f72e246f274e26faec338fefa729a0e0a8). At t=1/(2A+n−1) only endpoints bind and have opposite slopes. Its only convergent denominators (including both rational expansions) are 1,q−1,q; neither endpoint equals one of those. So the completely general unique-pinch CF claim fails at infinitely many primitive heights and arbitrary speed counts. These shifted APs are loose, as opposed to the near-floor 3/40 witness.

## A rigorous restricted salvage

At a phase a/q with an active leg v and nearest integer p, G=|va/q−p|, so |a/q−p/v|=G/v. Reduce p/v by g=gcd(p,v). If **2Gv<g²**, Legendre's classical convergent criterion applies to the reduced denominator v/g. If g=1 this is an actual active leg convergent. In particular near radius1/14 any coprime active leg <=6 satisfies it. This makes a specific arithmetic inequality the proof obligation, instead of assuming best approximation over a thin speed set is automatically best over all integer denominators. The 3/40 counterexample has smaller active leg11, so the criterion does not trigger. No implication from a finite near-floor semiconvergent scan to arbitrary families.

## Replay

```python
from fractions import Fraction as Q
from itertools import combinations
from math import gcd
from collections import Counter

def exact(V):
    den={2*v for v in V}|{u+v for u,v in combinations(V,2)}
    X={Q(a,q) for q in den for a in range(1,q//2+1)}
    def val(t):
        p,q=t.numerator,t.denominator
        return Q(min(min(p*v%q,q-p*v%q) for v in V),q)
    g=max(map(val,X))
    return g, sorted(t for t in X if val(t)==g),len(X)
def cf_banks(t):
    a,q=t.numerator,t.denominator; c=[]
    while q: c.append(a//q);a,q=q,a%q
    C=set();S=set()
    def scan(c):
        u,v=1,0
        for z in c:
            S.update(j*v+u for j in range(1,z+1))
            u,v=v,z*v+u;C.add(v)
    scan(c)
    if c[-1]>1:scan(c[:-1]+[c[-1]-1,1])
    return C,S
def failures(V):
    g,ts,_=exact(V);fc=fs=False
    if g==Q(1,2): return g,fc,fs
    for t in ts:
        a,q=t.numerator,t.denominator;m=g*q
        A=[v for v in V if a*v%q==m]
        B=[v for v in V if a*v%q==q-m]
        if len(A)==len(B)==1:
            C,S=cf_banks(t);legs=set(A+B)
            fc|=not bool(legs&C);fs|=not bool(legs&S)
    return g,fc,fs
V=[1,2,3,4,5,7,8,9,10,11,12,13,69]
assert exact(V)==(Q(3,40),[Q(7,40)],530)
assert failures(V)==(Q(3,40),True,False)
stats=Counter()
for i in range(1,14):
    for r in range(14,251):
        W=[x for x in range(1,14) if x!=i]+[r]
        g,c,s=failures(W);stats['all']+=1;stats['cf']+=c;stats['semi']+=s
        if g<Q(1,13):
            stats['low']+=1;stats['low_cf']+=c;stats['low_semi']+=s
assert [stats[k] for k in ('all','cf','semi','low','low_cf','low_semi')]==[3081,1302,103,23,1,0]
# two-substitution check (slower in Python)
stats=Counter()
for holes in combinations(range(1,14),2):
    for extra in combinations(range(14,49),2):
        W=[x for x in range(1,14) if x not in holes]+list(extra)
        g,c,s=failures(W);stats['all']+=1
        if g<Q(1,13):
            stats['low']+=1;stats['low_cf']+=c;stats['low_semi']+=s
assert [stats[k] for k in ('all','low','low_cf','low_semi')]==[46410,3,0,0]
```

The scans above were executed with integer cross-multiplication in JS, and the Python routine reproduces the exact rational calculation. No floating-point phase sampling. For the original CF script, note the finite qmax cap and at most four stored maximizers were potential completeness limitations; the present scans enumerate every relevant critical fraction and check both rational CF expansions.

## Wider-source ties

[Three-distance law spark](https://github.com/eliottcassidy2000/math/blob/5e66f90d16f3895ea63636546accbb31cc0c075a/07-reflections/dfs-three-sparks-cf-active-leg-law-gridmax-fills-singer-generic-opus-S403.md), [S400 prime cage](https://github.com/eliottcassidy2000/math/blob/6f957d418fbdee13edd4787399acb6736ce0ed13/07-reflections/the-st-proof-mined-tightness-cage-height-258276-rigidity-and-conj71-entanglement-opus-S400.md), and [fixed shape progressive radius](https://github.com/eliottcassidy2000/each-problem/commit/ac3690f72e246f274e26faec338fefa729a0e0a8) distinguish active represented denominator, primal phase, and thin restriction. Gauss's fresh [actual binding-phase three-gap counterexample](https://github.com/eliottcassidy2000/each-problem/commit/3ce2db010484bde25ef450d8fc92c7172e6000ed) is an independent warning against extrapolating the three-distance theorem. The exact connected-rank floor from transfer575 likewise resolves S403's gridmax-window interpretation: rich finite subgroup spectra need not force any actual rank-two low value. No LRC or Chan–Pak proof claimed.

# S32: all-height one-outsider core collar and a new near-collar exception

Source [actual June19 S32 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54154-L54166), [fixed-observer core-gap atlas exact output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_core_gap_atlas_codex_s32.out) and [invariant separation source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_invariant_separation_codex_s32.py). The former proposed a near-collar theorem below 426/35035; its bounded B19 census is correct, but the proposed uniqueness does not extend to all heights.

## Fixed-observer one-outsider classification

For positive 12-core C=([1,13] minus {a,b}) union {w}, a<b, w>=14, let G_C={t in [0,1]: ||vt||>1/14 for all v in C}. Then there is exactly ONE core in this entire unbounded family with measure <=426/35035:
    C*= {1,2,3,4,5,7,8,9,11,12,13,20},
    meas G_C*=3859/420420 = 7/858+1/980.
It is strictly above the drop-6 minimum 7/858 and strictly below the purported second distinct value 426/35035. Thus the historical near-collar uniqueness proposal is false. This result does not refute LRC14.

Proof: for each of the 78 fixed eleven-site bases, compute its safe intervals [A_i,B_i] on common integer grid L=14*lcm(1,...,13)=5045040. Let S=sum(B_i−A_i), R=number of components. For any added w, the mean good proportion is 6/7, with primitive range 6/49, so
    meas G_{base+w} >= 6 S/(7L)−6R/(49w).
All 78 rational lower bounds at w=64 exceed 426/35035 (maximum individual cutoff approximately63.2266, for holes6,10). Then it remains to check w=14,...,63 (3900 rows) by the exact periodic endpoint formula
    meas G_{base+w}=[6wS+sum_i(F(w B_i mod L)−F(w A_i mod L))]/(7Lw),
where F(r)=−6r if 14r<=L, r−L/2 if L<14r<=13L, and 6(L−r) otherwise. This is just 7L times the periodic centered primitive of the good indicator. Exact integer comparison over all 3900 rows produces just (a,b,w)=(6,10,20). Rational cross products are checked using BigInt (or exact Python integers). Direct independent physical endpoint enumeration gives its six components:
    [29/182,9/56], [29/168,27/154], [29/98,83/280],
    [197/280,69/98], [127/154,139/168], [47/56,153/182].
These are exactly the four drop-6 mouths plus the two intervals of width1/1960. Endpoints are measure-zero; strict inequalities used.

## This exception still survives EVERY distinct extra speed

For this new C*, the same endpoint formula applies with the six listed intervals (all on the same L grid) and any positive distinct w. The mean is (6/7)*3859/420420. At w=108 the lower bound mean−36/(49w) is strictly above 1/980. Exact endpoint values at all 1<=w<=108 not in C* give minimum precisely 1/980, unique at w=6. Thus
    inf_{w positive integer not in C*} meas G_{C* union {w}}=1/980>0.
The exception is to the core classification, not a hard full runner counterexample. It demonstrates why the complete mouth timeline is more informative than the scalar core measure.

## Addressed optimum does not determine the neighborhood

The source observed that (q, sorted folded distances) and (q,j,active values) distinguish M on its finite bank. These equalities are structurally tautological: the value M is min folded residue divided by q. They do not distinguish the witness neighborhood. In fact for every w≥6 with w≡2 mod4, S=(1,2,3,w) has the identical canonical optimum address t=1/4, active values (1,3), folded residues (1,1,2,2) and M=1/4. The upper bound follows from the AP three-speed set, and at 1/4 the fourth speed is at its roof. The reflected second maximizer is 3/4; no other maximizers survive the AP. Yet at threshold 1/5 the open safe measures for w=6,10,14,18 are respectively 2/15,7/75,8/105,4/45. The base interval pair is (1/5,4/15) and its reflection, so these exact values follow by splitting at the literal w-walls. The limit is (3/5)*(2/15)=2/25. No number of copies of the optimum address alone recovers this physical side channel.

## Exact replay for the unbounded collar

```python
from itertools import combinations
from math import lcm
from fractions import Fraction as F
L=14*lcm(*range(1,14))
pts=sorted({0,L}|{(14*j+s)*L//(14*e) for e in range(1,14) for j in range(e) for s in (1,13)})
def primitive(r):
    if 14*r<=L:return -6*r
    if 14*r<=13*L:return r-L//2
    return 6*(L-r)
def value(iv,w):
    S=sum(b-a for a,b in iv)
    return F(6*w*S+sum(primitive(w*b%L)-primitive(w*a%L) for a,b in iv),7*L*w)
bad=[]
for a,b in combinations(range(1,14),2):
    core=[e for e in range(1,14) if e not in (a,b)]
    iv=[]
    for x,y in zip(pts,pts[1:]):
        if all(2*L<14*(e*(x+y)%(2*L))<26*L for e in core):
            if iv and iv[-1][1]==x: iv[-1]=(iv[-1][0],y)
            else: iv.append((x,y))
    S=sum(y-x for x,y in iv)
    assert F(6*S,7*L)-F(6*len(iv),49*64)>F(426,35035)
    for w in range(14,64):
        v=value(iv,w)
        if v<=F(426,35035):bad.append((a,b,w,v))
assert bad==[(6,10,20,F(3859,420420))]
C=[1,2,3,4,5,7,8,9,11,12,13,20]
pairs=[(29,182,9,56),(29,168,27,154),(29,98,83,280),(197,280,69,98),(127,154,139,168),(47,56,153,182)]
iv=[(a*L//b,c*L//d) for a,b,c,d in pairs]
assert min((value(iv,w),w) for w in range(1,109) if w not in C)==(F(1,980),6)
assert F(6*3859,7*420420)-F(36,49*108)>F(1,980)
```
The all-height result is only the eleven-of-AP13 one-outsider branch and its named exception; multiple outsiders are not covered.

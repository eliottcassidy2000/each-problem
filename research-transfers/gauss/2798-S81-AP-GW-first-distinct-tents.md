# S81: AP and GW share the top tents but not their first secondary peaks
Source https://github.com/eliottcassidy2000/math/commit/1ac8fdfe856e1fccef92632361404b71106f9da3 (HYP-3253).
Status: exact finite arrangement certificate for two specified banks.

Let AP={1,...,13}, GW={1,...,11,13,24}. Both maxima are 1/14, exactly at six a/14 with units a. Their active speeds on these maxima are the same: inverse s=a^-1 mod14 and 14-s, since the removed even speed12 and inserted even speed24 cannot give residue +/-1. But their very next distinct peak differs. AP's next peak height is 1/15 (Farey formula). GW has two peaks of height 2/29 at t=12/29,17/29, where the active slopes are 5,24 (reversed in the second). Its next peak is 1/15. Thus for 1/15<h<2/29 the GW safe mass exceeds AP safe mass by exactly 2(2/29-h)(1/5+1/24), while on 2/29<h<=1/14 the masses agree. All top-tent components remain separate above h=1/15. The archive's unit-grid rigidity misses this first secondary pair.

Exact certificate avoiding floating points: for each S and H=1/15, build breakpoints (a+b)t or |a-b|t integral for every pair of speeds a,b, including a=b for the own half-peak. Add all speed-integer zeros; these are included by a=b and integers 2a t. On consecutive breakpoints the min distance is affine, since each distance changes slope at a half-integer and equality of affine pieces can only occur at one of these breakpoints. Evaluate with fractions. Collect maximal connected superlevel runs by checking breakpoint values. Every peak above H, and every separation between them, is thereby exact.
```python
from fractions import Fraction as F
AP=list(range(1,14)); GW=[*range(1,12),13,24]
def check(S):
    D={abs(a-b) for a in S for b in S}|{a+b for a in S for b in S}
    T=sorted({F(i,d) for d in D if d for i in range(d+1)})
    V=[min(min((a*t)%1,1-(a*t)%1) for a in S) for t in T]
    peaks=[(t,v) for i,(t,v) in enumerate(zip(T,V)) if 0<i<len(T)-1 and V[i-1]<v>V[i+1] and v>F(1,15)]
    runs=[]; inside=False
    for t,v in zip(T,V):
        if v>F(1,15) and not inside: runs.append(t)
        inside=v>F(1,15)
    assert len(runs)==len(peaks)
    return peaks
top={(F(a,14),F(1,14)) for a in [1,3,5,9,11,13]}
assert set(check(AP))==top
assert set(check(GW))==top|{(F(12,29),F(2,29)),(F(17,29),F(2,29))}
```
Common dilation lifts each witness d times; total is d*phi(14), not necessarily phi(14d). The units of the finer modulus are a sufficient subset, not all lifts. No global tight-set classification.

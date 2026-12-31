# S677: exact two-coordinate replacement classification for AP and Vstar

Actual source [S677 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55690-L55700), [script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_apex_debt_lebesgue_s677.py), and [S676 base definitions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_lebesgue_wall_s676.py). S677's 720 finite carry probes identify the primitive multiple-of-14 issue but do not bound arbitrary replacement heights. The following closes all one- and two-coordinate replacements of either base, without assuming the Res27 residue or any height bound.

**Theorem.** Take AP=(1,…,13) or Vstar=(1,…,11,13,24) and replace at most two named entries by arbitrary positive integer speeds (duplicates allowed). Then the strict safe set {t: ||v t||>1/14 for all 13 speeds} contains a nonempty open interval, unless the resulting multiset is precisely AP or Vstar. Both exceptions have safe measure zero (as checked below), with isolated safe times such as 1/14. In particular any such replacement row containing a multiple of 14 has positive safe Lebesgue mass. This does not cover unrestricted multiple simultaneous carries, nor general Lonely Runner.

**Bound for two fast speeds.** On any interval I of length L, the bad arcs of a speed u have length 1/(7u) per period 1/u. The integral primitive of the indicator minus 1/7 is periodic with oscillation exactly 6/(49u): it gains 6/7 times the bad-arc length and loses the same over the rest of the period. Thus the bad mass in I is ≤ L/7+6/(49u). For two speeds u≤v, the union is at most 2L/7+6/(49u)+6/(49v) ≤ 2L/7+12/(49u)<L if u>12/(35L). Boundary equality sets are finite and hence do not affect the conclusion that a positive mass strict safe set survives.

For each named pair deletion, compute the strict safe intervals of the remaining 11-speed base by sorting its literal rational breakpoints (14k±1)/(14w), reduced modulo 1, also including 0 and 1. The midpoint of every consecutive breakpoint pair decides the whole open cell. Every pair deletion has a nonempty open cell. Let L be its largest cell length. If u>floor(12/(35L)), no further test is needed. Otherwise u is one of a finite list. Clip every cell by the allowed intervals ((14k+1)/(14u),(14k+13)/(14u)) in [0,1]. The exact replay shows nonempty cells in all such cases, so let L' be the largest clipped cell. Since a connected bad-or-equality component for v has length 1/(7v), v>floor(1/(7L')) cannot cover that cell. It remains to test precisely u≤v≤floor(1/(7L')); clip again. This is an exact all-height argument; the finite lists follow from analytic bounds and are not arbitrary numerical cutoffs.

**Replay certificate (Python standard library, all Fraction arithmetic).** The following is standalone. It produces 156 pair deletions, largest first cutoff 60, 3759 first-speed cases, no empty first clipping, maximum second cutoff 62, 13842 final pairs, and 180 marked wall hits, all yielding precisely AP or Vstar. Both multisets actually occur as walls, as reconstructed in the same literal clipping checks. One replacement is included by restoring one of the two named deleted entries.

```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter

AP=tuple(range(1,14))
VS=tuple(range(1,12))+(13,24)
def cells(row):
    pts={F(0), F(1)}
    for w in row:
        for k in range(w):
            for s in (-1,1):
                pts.add(F(14*k+s,14*w)%1)
    pts=sorted(pts)
    out=[]
    for a,b in zip(pts,pts[1:]):
        t=(a+b)/2
        if all(min((w*t)%1,1-(w*t)%1)>F(1,14) for w in row):
            out.append((a,b))
    return out

def clip(I,v):
    out=[]
    for a,b in I:
        lo=max(0,(v*a).__floor__()-1)
        hi=min(v-1,(v*b).__floor__()+1)
        for k in range(lo,hi+1):
            x=max(a,F(14*k+1,14*v))
            y=min(b,F(14*k+13,14*v))
            if x<y:
                out.append((x,y))
    return out

deleted=first=final=hits=maxfirst=maxsecond=0
walls=Counter()
for base in (AP,VS):
    for i,j in combinations(range(13),2):
        deleted+=1
        row=tuple(w for k,w in enumerate(base) if k not in (i,j))
        I=cells(row)
        assert I
        L=max(b-a for a,b in I)
        C=(F(12,35)/L).__floor__()
        maxfirst=max(maxfirst,C)
        for u in range(1,C+1):
            first+=1
            J=clip(I,u)
            assert J
            Lp=max(b-a for a,b in J)
            cap=(F(1,7)/Lp).__floor__()
            maxsecond=max(maxsecond,cap)
            for v in range(u,cap+1):
                final+=1
                if not clip(J,v):
                    hits+=1
                    walls[tuple(sorted(row+(u,v)))]+=1
assert (deleted,first,final,hits,maxfirst,maxsecond)==(156,3759,13842,180,60,62)
assert set(walls)=={AP,VS}
assert not cells(AP) and not cells(VS)
print(deleted,first,final,hits,maxfirst,maxsecond,walls)
```

Independent direct one-replacement sweep: largest cutoff 52 across 26 named deletions, 476 finite one-speed checks. The 28 marked wall hits are exactly the 26 trivial restorations and the two AP↔Vstar changes at 12/24. No residue or distinctness restriction used. The original single-apex carry condition v=r+27k, 14|v iff k≡r mod14, is therefore a strict subcase of the theorem.

The main mechanism is a literal interval-location compiler, not a scalar aggregate p0 lower bound or a random independence assumption. A third arbitrary replacement requires iterating a further clipping layer; no assertion about that layer is made here.

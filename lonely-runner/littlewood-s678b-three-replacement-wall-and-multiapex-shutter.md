# S678b: arbitrary three-coordinate aperture and simultaneous apex shutters

Actual [S678b log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55678-L55688), [source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_apex_opening_modes_s678b.py). Four certificate modes are suggested after the full safe intervals have been computed; that decomposition alone does not prove that any such interval exists. Our [S677 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/b03bbe8ac49f0ac460645bc3c524c9935b573c30) establishes two replacement heights without bound. This extends it to three, and corrects the clock shutter to handle all apex speeds simultaneously.

**Theorem.** Take AP=(1,…,13) or Vstar=(1,…,11,13,24). Replace at most THREE named entries by arbitrary positive integer speeds, allowing repetitions. Then a nonempty open interval of strict clearance >1/14 exists except when the resulting multiset is AP or Vstar. In particular any multiple-of-14 apex debt caused in this three-coordinate class is harmless. Not an unrestricted LRC proof.

Proof: from S677, for a safe open cell of width W and a new speed u the bad mass is ≤W/7+6/(49u), by the oscillation of the periodic primitive. With j remaining outsiders sorted by size, if the smallest exceeds 6j/[7(7−j)W] (j≤6), even the union of their bad masses is <W. Start from every named triple deletion of the two base multisets, compute exact safe open cells by breakpoint sweep, and let W be the largest cell. For j=3 this caps the first outsider u at floor(9/(14W)). Clip with u; for j=2 the next outsider v≤floor(12/(35W')). Clip with v; the final outsider w≤floor(1/(7W'')) because one connected bad tooth has that maximal length. The bounds prove all larger branches are good. In the finite remainder require 1≤u≤v≤w, and do literal rational clipping. No early empty clip occurs. The exact table is:
| base | cores | first clips | second clips | final tests | max first cap | max second cap | max final cap | AP walls | Vstar walls |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| AP | 286 | 8812 | 62481 | 71648 | 88 | 107 | 76 | 286 | 66 |
| Vstar | 286 | 9671 | 73076 | 81684 | 102 | 84 | 62 | 66 | 286 |

All final walls reproduce a known exceptional multiset; the 66 cross-wall counts equal binom(12,2), i.e. the compulsory changed 12/24 coordinate plus two common restorations. The direct single/double replacement cases are included by restoring deleted entries. Independent arithmetic_bridges replay matched every count and cap.

**Standalone exact replay.**
```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
AP=tuple(range(1,14))
VS=tuple(range(1,12))+(13,24)
def cells(row):
    pts={F(0),F(1)}
    for w in row:
        for k in range(w):
            for s in (-1,1):
                pts.add(F(14*k+s,14*w)%1)
    pts=sorted(pts); out=[]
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
            if x<y: out.append((x,y))
    return out
def cap(I,c):
    assert I
    return (c/max(b-a for a,b in I)).__floor__()
for base in (AP,VS):
    cores=0; counts=[0]*3; caps=[0]*3; wall=Counter()
    for rem in combinations(range(13),3):
        cores+=1
        row=tuple(w for i,w in enumerate(base) if i not in rem)
        I=cells(row)
        a=cap(I,F(9,14)); caps[0]=max(caps[0],a)
        for u in range(1,a+1):
            counts[0]+=1
            J=clip(I,u); b=cap(J,F(12,35)); caps[1]=max(caps[1],b)
            for v in range(u,b+1):
                counts[1]+=1
                K=clip(J,v); c=cap(K,F(1,7)); caps[2]=max(caps[2],c)
                for w in range(v,c+1):
                    counts[2]+=1
                    if not clip(K,w):
                        wall[tuple(sorted(row+(u,v,w)))]+=1
    assert set(wall)=={AP,VS}
    print(cores,counts,caps,wall[AP],wall[VS])
```

**Separate sharpened shutter lemma for any number of apex speeds.** Let A be the nonempty multiset of multiples of 14 in an arbitrary speed row, and N the non-apex speeds. Let a=min A, b=max A. At a unit clock t0=j/14 all apex phases are zero. Their first strict positive-distance teeth in either direction jointly contain exactly the open interval (1/(14a),13/(14b)), nonempty iff b<13a. For a non-apex v let r_v=jv mod14 in {1,…,13}; its immediately adjacent strict-safe cone is −(r_v−1)/(14v)<t−t0<(13−r_v)/(14v). Intersect over N, producing left and right widths L_j,R_j (∞ if N empty). The common first-tooth aperture exists exactly iff b<13a and max(L_j,R_j)>1/(14a). Equivalently check all integer inequalities (r_v−1)a>v or all (13−r_v)a>v for one clock j. Unlike the archive's procedure deleting one apex and requiring the remaining row safe at t0, this handles several apexes simultaneously; the old procedure cannot handle a second apex. It is necessary and sufficient for this specific first-tooth mode, not for a later safe interval.

Replaying the actual S677 probe generator and filtering its 414 primitive multiple rows gives 390 one-apex rows, 24 two-apex rows. The old clock shutter certifies 235 of the 390 one-apex rows. The simultaneous first-tooth version certifies 22 of the 24 two-apex rows, hence 257 of 414, using exact integer inequalities. Example (3,4,…,13,28,56). Thus 22 previously missed rows receive a local clock certificate without calculating full p0. Remaining rows may open by later teeth; no completeness claimed of this mode alone. The three-replacement theorem is independent of clock coverage.

# KPS S256b: exact real single-replacement fibers for AP and GW, without a search ceiling

[Archived S256b](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1399-from-kind-pasteur-2026-06-28-kps-s256b-chased-qsqrt-7-.md) reports a bounded numerical census and corrected maximum breakpoints, plus small covering-speed flexibility. We prove the *unbounded* single-replacement classification by computing complete real replacement sets on the original unit time interval. For positive integer speeds a unit interval suffices by periodicity. For arbitrary real speeds this is explicitly an interval-restricted statement, not a global real manifold or a theorem for unrestricted time.

Let δ=1/14. Given thirteen positive integer speeds S and one removed speed s, form the open safety components A=union of (l_i,r_i), where every remaining speed has distance to the nearest integer strictly greater than δ. Exact endpoints are obtained by intersecting the open intervals
```
((14j+1)/(14v), (14j+13)/(14v)), j=0,...,v−1
```
for every v in S\{s}. If A is nonempty, a replacement real w≥0 keeps the entire maximum ≤δ on [0,1] iff each component's image [w l_i,w r_i] lies in one of the closed forbidden intervals [k−δ,k+δ]. Necessity follows from continuity: a connected interval in their disjoint union cannot cross a gap. Sufficiency follows because outside A some unchanged runner is already ≤δ. This yields the exact fiber
```
w ∈ [0,B] ∩ intersection_i union_{k≥0} [(k−δ)/l_i,(k+δ)/r_i],
B=2δ/max_i(r_i−l_i).
```
All l_i>0 here. The longest component gives an *absolute* replacement cap, not a guessed ceiling. In each factor only integers k≤B l_i+δ need consideration. This works for any threshold 0<δ<1/2 and positive integer unchanged speeds. Strict safe intervals are essential: singleton equality contacts need not be covered by the replacement, but closure of an actual positive-length component must be covered.

## Full exact table

AP={1,...,13}; GW={1,...,11,13,24}. In each row all real w≥0 keeping the [0,1] maximum ≤1/14 are listed; zero is included only to close the first interval, and actual speeds must be positive. Positive integer choices not duplicating an unchanged speed are in the final column.

| Founder | Removed | Safe components | Absolute cap | All real fibers (restricted time) | Integer choices |
|---|---:|---:|---:|---|---|
| AP | 1 | 2 | 4 | [0,2/27] ∪ [1,1] | 1 |
| AP | 2 | 2 | 104/11 | [0,13/97] ∪ [169/85,195/97] | 2 |
| AP | 3 | 4 | 12 | [0,13/125] ∪ [3,3] | 3 |
| AP | 4 | 4 | 176/9 | [0,13/139] ∪ [451/113,559/139] | 4 |
| AP | 5 | 8 | 20 | [0,11/125] ∪ [5,5] | 5 |
| AP | 6 | 4 | 264/5 | [0,13/153] ∪ [759/127,923/153] | 6 |
| AP | 7 | 6 | 208/21 | [0,8/97] ∪ [495/71,680/97] | 7 |
| AP | 8 | 4 | 21/2 | [0,3/37] ∪ [679/85,297/37] | 8 |
| AP | 9 | 6 | 13 | [0,2/25] ∪ [9,9] | 9 |
| AP | 10 | 4 | 91/4 | [0,11/139] ∪ [1125/113,231/23] | 10 |
| AP | 11 | 10 | 16 | [0,4/51] ∪ [11,11] | 11 |
| AP | 12 | 4 | 35 | [0,13/167] ∪ [561/47,2015/167] ∪ [695/29,985/41] | 12,24 |
| AP | 13 | 12 | 24 | [0,1/13] ∪ [13,13] | 13 |
| GW | 1 | 4 | 16/3 | [0,2/27] ∪ [1,1] | 1 |
| GW | 2 | 2 | 104/11 | [0,13/97] ∪ [169/85,195/97] | 2 |
| GW | 3 | 4 | 12 | [0,13/125] ∪ [3,3] | 3 |
| GW | 4 | 4 | 176/9 | [0,13/139] ∪ [451/113,559/139] | 4 |
| GW | 5 | 8 | 240/11 | [0,11/125] ∪ [5,5] | 5 |
| GW | 6 | 4 | 176/7 | [0,13/153] ∪ [759/127,923/153] | 6 |
| GW | 7 | 6 | 144/17 | [0,8/97] ∪ [328/47,680/97] | 7 |
| GW | 8 | 8 | 336/11 | [0,3/37] ∪ [679/85,297/37] | 8 |
| GW | 9 | 6 | 13 | [0,2/25] ∪ [9,9] | 9 |
| GW | 10 | 4 | 91/4 | [0,11/139] ∪ [1125/113,231/23] | 10 |
| GW | 11 | 10 | 16 | [0,24/307] ∪ [11,11] | 11 |
| GW | 13 | 12 | 16 | [0,1/13] ∪ [13,13] | 13 |
| GW | 24 | 4 | 35 | [0,13/167] ∪ [561/47,2015/167] ∪ [695/29,985/41] | 12,24 |

Thus every one of the six unit speeds (1,3,5,9,11,13) is an isolated point in the corresponding physical real replacement fiber, except for a tiny separate near-zero interval. Every other original speed has a nontrivial interval containing it in its interior. The 12↔24 swap is the unique nontrivial positive integer replacement in either direction, with no search ceiling. Indeed both choices share the same unchanged set. Its two nonzero real components are [561/47,2015/167] and [695/29,985/41], disconnected even on this one-coordinate slice. This is stronger than a bounded swap census but does not establish multi-coordinate rigidity, disconnectedness of the full locus, global real-speed periodicity or tight-tuples uniqueness.

The remaining AP/GW unit binders ensure M≥δ for every accepted integer choice: they are exactly the already-known founders (and the swap). More generally replacing a single unit speed by tiny real w can lower the maximum on [0,1], which does not contradict the integer LRC. The separate CRT construction in [S255](https://github.com/eliottcassidy2000/each-problem/commit/4a7b54a70b9c01e09b9235bf725f1da07a65b695) shows why residue data alone cannot replace these physical interval constraints.

## Exact reproducible replay

```python
from fractions import Fraction as F
from math import floor,ceil
def inter(A,B,strict):
    i=j=0;C=[]
    while i<len(A) and j<len(B):
        lo=max(A[i][0],B[j][0]);hi=min(A[i][1],B[j][1])
        if lo<hi or (not strict and lo==hi): C.append((lo,hi))
        a,b=A[i][1],B[j][1];i+=a<=b;j+=b<=a
    return C
d=F(1,14)
for S in [list(range(1,14)),list(range(1,12))+[13,24]]:
    for s in S:
        A=[(F(0),F(1))]
        for v in S:
            if v!=s: A=inter(A,[((j+d)/v,(j+1-d)/v) for j in range(v)],True)
        B=2*d/max(r-l for l,r in A)
        C=[(F(0),B)]
        for l,r in A:
            D=[]
            for k in range(floor(B*l+d)+1):
                a=max(F(0),(k-d)/l);b=min(B,(k+d)/r)
                if a<=b:D.append((a,b))
            C=inter(C,D,False)
        ints=[w for l,r in C for w in range(max(1,ceil(l)),floor(r)+1) if w==s or w not in S]
        assert ints==([12,24] if s in (12,24) else [s])
        print(s,len(A),B,C,ints)
```

All 26 rows were independently intersected, not sampled. Largest cap is 264/5 for removal of 6 from AP. This gives an exact island atlas on single-coordinate slices, separately from S256's quadratic projection obstruction. No global tight classification or unrestricted Lonely Runner result.
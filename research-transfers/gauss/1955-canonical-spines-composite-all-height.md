# 1955 — All-height canonical spines at composite C=15,21,25
Source https://github.com/eliottcassidy2000/math/commit/10a25f484b885cfaf010fb3b8352817baa7048a0 (S613). The quotient counts do not by themselves control lifted heights. Extend the exact interval tail method of 1953 to all three smaller composite spines.
  
**Theorem.** For n=8,11,13, take all integers 1<=v<n coprime to C=2n-1, and complete with distinct positive nonunits modulo C. Every completion has M>=1/n, with equality exactly AP, plus (1,2,3,4,5,7,12) at n=8. This is unbounded in the nonunit heights, not the general LRC.

Proof: let G be the closed old-good set at alpha=1/n, computed by intersection with all intervals [(nj+1)/(nw),(nj+n-1)/(nw)] for each speed w. Let L>0 be its longest interval, R remaining extras and beta=2/n. Any interval of length L has bad time for w at most beta L+beta/w: full periods contribute beta/w and the remainder at most beta/w. Thus when min remaining w>=T=floor(2R/((n-2R)L))+1, the union removes strictly less than L. A positive interval with finite extra endpoint set contains a strict witness (even if old endpoints are binding, choose an interior point). Enumerate next w below T, in increasing order, preserving exact rational endpoints including isolated points. All internal nodes have L>0.
  
Exact census (depth counts, peak T, equality extras):
[
  {
    "n": 13,
    "C": 25,
    "core": [
      1,
      2,
      3,
      4,
      6,
      7,
      8,
      9,
      11,
      12
    ],
    "r": 2,
    "counts": [
      1,
      3,
      4
    ],
    "tight": [
      [
        5,
        10
      ]
    ],
    "fails": [],
    "tail": 4,
    "peak": 24
  },
  {
    "n": 11,
    "C": 21,
    "core": [
      1,
      2,
      4,
      5,
      8,
      10
    ],
    "r": 4,
    "counts": [
      1,
      20,
      147,
      91,
      19
    ],
    "tight": [
      [
        3,
        6,
        7,
        9
      ]
    ],
    "fails": [],
    "tail": 259,
    "peak": 71
  },
  {
    "n": 10,
    "C": 19,
    "core": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9
    ],
    "r": 0,
    "counts": [
      1
    ],
    "tight": [
      []
    ],
    "fails": [],
    "tail": 0,
    "peak": 0
  },
  {
    "n": 8,
    "C": 15,
    "core": [
      1,
      2,
      4,
      7
    ],
    "r": 3,
    "counts": [
      1,
      13,
      40,
      16
    ],
    "tight": [
      [
        3,
        5,
        6
      ],
      [
        3,
        5,
        12
      ]
    ],
    "fails": [],
    "tail": 54,
    "peak": 37
  }
]

Replay in Python:
```python
from fractions import Fraction as F
from math import gcd
def cut(G,w,n):
    return [(max(a,F(n*j+1,n*w)),min(b,F(n*j+n-1,n*w)))
      for a,b in G for j in range(max(0,int(a*w)-1),min(w-1,int(b*w))+1)
      if max(a,F(n*j+1,n*w))<=min(b,F(n*j+n-1,n*w))]
for n in (8,11,13):
    C=2*n-1
    core=[v for v in range(1,n) if gcd(v,C)==1]
    R=n-1-len(core); G=[(F(0),F(1))]
    for w in core:G=cut(G,w,n)
    counts=[0]*(R+1);ties=[]
    def walk(G,r,prev,word):
        counts[R-r]+=1
        L=max((b-a for a,b in G),default=F(0))
        if not r:
            assert G
            if not L:ties.append(word)
            return
        assert L>0
        T=int(F(2*r,n-2*r)/L)+1
        for w in range(prev+1,T):
            if gcd(w,C)>1:walk(cut(G,w,n),r-1,w,word+[w])
    walk(G,R,0,[])
    print(n,counts,ties)
```
  
Ramanujan's physical Helly witnesses (02b99dea2a70b59875c02f3fcab93fd71c707b9e) show why the union of literal intervals must be kept: pairwise killer tests don't suffice. Riemann's composite divisor shells (93d67d741f3ce33ea75fed6929481a850ffc6f17) distinguish the unit part, but the tail argument keeps heights. 

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/fcc7592ad68f2ac79a759c97d606f718ea69e7f3 — opus-2026-07-11-S220: the LRC(14)-S3 residue is a DEGREE-GRADED MOMENT LADDER -- deg-3 at binding k=8 (two-moment/pair-correlation majorant fails: 0.4964 > cap_9=0.4943), deg-2 at k=9,10 (0.567<=0.604, 0.631<=1); consec the extremizer (4m1-m2=E[N(5-N)] minimal at consec). Sharpens mac-mini THM-703. p1-equidistribution superseded by kps THM-701's absolute 2/21 increment. THM-702->THM-704 collision fix. Reflection + exact script + log
- https://github.com/eliottcassidy2000/math/commit/5703c33a4dd561dc7b266d8f075d5f6576ef08e4 — opus-2026-07-14-S282: THM-747 -- phase sum S(W) triangulated: by-vertex pair collapse (516->98.1; u=1/6 holds 22 ends summing EXACTLY to zero), full-period exact scan (Q=97020/8820; max|S|=71.2259/62.9254 at W=50754/5519, exact-confirmed; max|T|=2636/1459 -- the level-2 bound is a LOOKUP), tower verdict (integer time pairs mirror phases equally -- level-1 symmetry exhausted; smallness = phase equidistribution); asymptotic coefficient nailed (limsup W|L-Area| <= 2.112/8.357); unknowns U1-U3 named (U1: capping+quadratic pots also periodic -- one more scan closes the lane's budget); two-THM-744 collision flagged. Canon + HYP-6645 + script/out
- https://github.com/eliottcassidy2000/math/commit/5c73949b44b5a88bbca053b908d2e1f2a172acb1 — kind-pasteur-2026-10-28-S7: close-out letter

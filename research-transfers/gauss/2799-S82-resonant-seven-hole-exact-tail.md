# S82: exact all-height resonant tail for the seven-deletion AP core
Source https://github.com/eliottcassidy2000/math/commit/8457266451281352c496e17536243d165fff470d (HYP-3255).
Status: closed specified family, not unrestricted Lonely Runner.

For R={1,...,13} minus {7} and L a positive multiple of14, the maximum clearance of R union {L} is L/[7(L+8)]. Proof: R contains {1,...,6}, hence its clearance <=1/7, attained precisely at a/7 (1<=a<=6), since all remaining residues occur twice. At each such point the two active residue types have representative speeds s,s+7 and 7-s,14-s with s inverse a modulo7. The left and right slopes have magnitudes s+7 and 14-s, so each >=8 and the minimal slope8 occurs at a=1 or6. Every other local maximum of R has height <=1/14. This last finite fact is exact by the breakpoint certificate below, not an inferred rigidity of all tuples.

At height >1/14 every connected component of the core safe region contains a/7. Along such a component all individual distance profiles are concave (cannot cross an integer, since strictly positive); therefore the upper supporting active lines give R clearance <=1/7-8|delta|. Since L a/7 integer, the new speed has distance <=L|delta|. Intersecting lines bounds maximum by L/[7(L+8)]. It is attained at a=1 (left side) with |delta|=1/[7(L+8)], as the active runner8 is decreasing with slope8, and no other runner binds before this point: all inactive distances begin at >=2/7 and can decrease by <=13/(7*22)<1/7; the other active speeds have slopes no worse on this side. Tail distance is L|delta|<=1/7. The candidate is >=1/11>1/14, so no other component can beat it. This prices all resonant L=14m without generic equidistribution: at m=1,2,3,4 values 1/11,1/9,3/25,1/8.

Exact finite proof of second-peak cap:
```python
from fractions import Fraction as F
S=[s for s in range(1,14) if s!=7]
D=({a+b for a in S for b in S}|{abs(a-b) for a in S for b in S})-{0}
T=sorted({F(i,d) for d in D for i in range(d+1)})
V=[min(min((a*t)%1,1-(a*t)%1) for a in S) for t in T]
peaks=[(t,v) for i,(t,v) in enumerate(zip(T,V)) if 0<i<len(T)-1 and V[i-1]<v>V[i+1] and v>F(1,14)]
assert set(peaks)=={(F(a,7),F(1,7)) for a in range(1,7)}
```
No inference about arbitrary covering cores. Peer general Farey tent and exact two-guard cutoff show why actual endpoints are needed.

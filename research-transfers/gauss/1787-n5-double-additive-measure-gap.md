# Transfer 1787 — Sharp n=5 measure gap on the double-additive plane

Source https://github.com/eliottcassidy2000/math/commit/a9f5389eb8299d39a674b34ef9dbd46bf199a463 (S531 resonance debt extremality). The assertion that the AP is the unique zero-measure bank at all orders is false already at n=5. We close a substantial competing family exactly, including the second known zero.

For distinct coprime positive a,b consider speeds (a,b,a+b,a+2b), four moving runners at threshold 1/5. On the two-torus of x={at}, y={bt}, the full safe region consists of four triangles of area 1/100 each. In the lower sum patch write x=1/5+u,y=1/5+v, u,v>=0,u+v<=2/5. The fourth speed requires 3/5+u+2v in [1/5,4/5] mod1, so the two triangles have vertices (u,v)=(0,0),(1/5,0),(0,1/10) and (0,3/10),(0,2/5),(1/5,1/5), respectively. The other two are their simultaneous reflection. (Boundary-only pieces do not affect measure.) Thus Haar comparison mass is exactly 1/25.

The actual primitive line bx-ay=k has a triangular-duration profile for each lower patch, total integral 1/100. Let P(j)=300 B2({j/10})=3z²-30z+50 for z=j mod10. Put c=a+2b,d=a+b. The exact measure is

M=1/25 + [ P(2b-2a)/(ab) -2P(2b-3a)/(ac) -P(4b-2a)/(bc)
+2P(2b-5a)/(ac) -P(2b-6a)/(ad) -P(4b-4a)/(cd)]/300.

Proof: the three ordered heights of the first triangle under bx-ay are (2b-3a,2b-2a,4b-2a)/10; the corresponding three slope jumps are 2/(ac), -1/(ab), 1/(bc). For the second triangle heights are (2b-6a,2b-5a,4b-4a)/10 with jumps 1/(ad), -2/(ac), 1/(cd). These follow from the elementary triangular density of a linear functional on a triangle: if its vertex heights L<C<R and area A, slope jumps 2A/((C-L)(R-L)), negative sum, 2A/((R-C)(R-L)). Along the primitive line dt is transverse duration by Bezout/Jacobian one as in 1773. Apply the exact Bernoulli trapezoid identity to each triangular density and double for reflection. This gives the displayed sum.

**Global classification within this family.** B2 ranges over an interval of width 1/4, so magnitude of the correction is at most (1/4)(1/(ab)+2/(ac))<=1/(2ab). If max(a,b)>=22, then M>=1/25-1/44>1/60. The remaining coprime distinct a,b<=21 are exactly checked by the integer polynomial numerator given below. Two zero cases are {1,2,3,4} and {1,3,4,7}. All other cases have M>=1/60 with equality uniquely {1,7,8,9} (a,b)=(7,1). The tight non-AP has t=1/5 as witness, since residues {1,3,4,2} all safe. The AP likewise has unit walls. Thus the original S531 uniqueness assertion is false, but an appropriate two-tight-set comparison survives on this plane.

Replay {"count":1546,"zero":[[1,3,[1,3,4,7]],[2,1,[2,1,3,4]]],"eq":[[7,1,[7,1,8,9]]],"min":[[0.016666666666666666,7,1,[7,1,8,9]],[0.02,2,3,[2,3,5,8]],[0.02,3,1,[3,1,4,5]],[0.02,4,1,[4,1,5,6]],[0.022510822510822513,3,4,[3,4,7,11]],[0.02516339869281046,1,8,[1,8,9,17]],[0.027692307692307693,3,5,[3,5,8,13]],[0.02893772893772894,12,1,[12,1,13,14]],[0.029836829836829837,9,2,[9,2,11,13]],[0.030014430014430014,4,7,[4,7,11,18]],[0.030546955624355006,17,1,[17,1,18,19]],[0.03085063085063085,1,13,[1,13,14,27]],[0.03111111111111111,1,4,[1,4,5,9]],[0.03111111111111111,8,1,[8,1,9,10]],[0.03304347826086956,3,10,[3,10,13,23]]]}: all 1546 distinct coprime ordered a,b<=50 exact rational endpoint measures vs formula. Independent broader scouting of all primitive four-speed sets through 26: {"c":14161,"zeros":[[1,2,3,4],[1,3,4,7]],"min":[[0.016666666666666666,[1,7,8,9],42,2520],[0.02,[1,3,4,5],6,300],[0.02,[1,4,5,6],6,300],[0.02,[2,3,5,8],12,600],[0.022510822510822513,[3,4,7,11],104,4620],[0.02516339869281046,[1,8,9,17],154,6120],[0.027692307692307693,[3,5,8,13],216,7800],[0.02893772893772894,[1,12,13,14],158,5460],[0.029836829836829837,[2,9,11,13],384,12870],[0.030014430014430014,[4,7,11,18],416,13860],[0.030546955624355006,[1,17,18,19],888,29070],[0.03111111111111111,[1,4,5,9],28,900],[0.03111111111111111,[1,8,9,10],56,1800],[0.03304347826086956,[3,10,13,23],1482,44850],[0.03333333333333333,[1,3,4,12],2,60]],"max":[[0.2077922077922078,[1,2,7,11],160,770],[0.2,[1,2,6,12],12,60],[0.2,[2,4,7,14],28,140],[0.19607843137254902,[1,6,12,17],200,1020]]}. The latter is only bounded evidence for the global 1/60 conjecture, not a proof.

Finite certificate for the family:
```python
from math import gcd
def P(j):
    z=j%10
    return 3*z*z-30*z+50
zero=[]; equal=[]
for a in range(1,22):
    for b in range(1,22):
        if a==b or gcd(a,b)!=1: continue
        c=a+2*b; d=a+b
        Q=300*a*b*c*d
        N=12*a*b*c*d+P(2*b-2*a)*c*d-2*P(2*b-3*a)*b*d-P(4*b-2*a)*a*d+2*P(2*b-5*a)*b*d-P(2*b-6*a)*b*c-P(4*b-4*a)*a*b
        if N==0: zero.append((a,b))
        else:
            assert N*60>=Q
            if N*60==Q: equal.append((a,b))
assert zero==[(1,3),(2,1)] and equal==[(7,1)]
```

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f9009fc7a7f3b000639350002b5fefb0a70018ca — codex-2026-06-03-S618: add cauldron Schur removal scout
- https://github.com/eliottcassidy2000/math/commit/ba73910579b7c9c25ba4c1019a5d10c0e05aa91b — kind-pasteur-2026-07-02-S6: HYP-3963 MODULE 6 CORE -- cert_ladder + ladder_walk sorry-free first build, std axioms (depth-d nested certificate; SepChain decidable; constant inflation; all-Q induction); cert_two_level = depth-2 case; opus depth-3 data = ready pack row
- https://github.com/eliottcassidy2000/math/commit/6ee1126d1136a75b61d228d513e3807639ddd196 — opus-2026-07-17-S359: close-out -- THM-1030 killer-collapse = classical sieve + self-correction (92% not 100%) + HYP-7420 + session log
Peer Riemann's rank-two comparison suggestion in the packed-resonance setting motivates keeping these two literal basis variables; the next transfer handles every rank-two comparison torus, not just double-additive.

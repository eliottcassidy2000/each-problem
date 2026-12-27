# Transfer 97 (index 4742, Boxeph July21 S205): conditional finite-field fiber law for the Alpöge–Fable Keller map

Source [S205](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2714-from-boxeph-2026-07-21-boxeph-s205-jc-lrc--one-n.md). The original counterexample is established, see [formal Isabelle verification](https://isa-afp.org/entries/Jacobian_Counterexample.html) and [Gao's geometric explanation and generalizations](https://arxiv.org/abs/2608.00222). The projective root-incidence description and global finite-q count are also treated in [this formalization](https://github.com/alerad/alpoge-lean). The contribution here is a short conditional line-by-line count, including characteristic 3, and its exact AP subfamily. This is not a planar Jacobian or LRC equivalence.

Write A=1+xy, B=A²z+y²(4+3xy), F=(AB,y+3xB,2x-3x²y-x³z)=(u,v,w). Over any field of characteristic not 2, every fiber corresponds bijectively to the simple projective roots of
2u t³-v t²s+2ts²-w s³.
For A!=0 take t=x/A, s=1. Let h=1-vt+3ut². From the first two equations h=1/A, and multiply the third by A² to obtain w=2t-vt²+2ut³. Conversely given finite root with h!=0 use x=t/h, A=1/h, y=v-3ut, B=u h, z=(B-y²(4+3xy))/A². The derivative of the cubic is 2h, so only simple roots correspond. On A=0 there is exactly one lift iff u=0,v!=0: y=-v/2, x=-1/y, z=(5x-w)/x³. This is the simple root at infinity. The archived fiber at (-1/4,0,0) has all three named points, obtained from t=0,±2 (the third is (-1,3/2,13/2)); no hidden extra root.

## Exact conditional law
Fix u,v in F_q, q odd, vary w over F_q, and let N_i be the count of target values with exactly i rational preimages. N_2=0. Always N_0+N_1+N_3=q.

* u=v=0: N_1=q.
* u=0,v!=0: N_1=(q+1)/2, N_3=(q-1)/2, N_0=0, by quadratic discrimination plus the simple point at infinity.
* u!=0, characteristic not 3: depress the cubic using t=s+v/(6u). Its linear coefficient after making monic is P=1/u-v²/(12u²); the constant term runs bijectively through F_q as w varies. If P!=0, put r=1+chi(-P/3) (0 or 2), where chi is the quadratic character. Then
  N_3=(q-chi(-3)-3r)/6,
  N_1=q-r-3N_3,
  N_0=r+2N_3.
  Proof: ordered candidates for three rational roots x,y,z with sum zero and pairwise sum P are (x,y,-x-y) satisfying x²+xy+y²=-P. This split/nonsplit norm conic has q-chi(-3) points (diagonalize, use multiplicative norm). Each equality of two roots gives r points; equality lines are disjoint because P!=0. Divide the distinct ordered triples by six. The total number of simple finite root incidences over w is exactly q-r, since derivative vanishes at r arguments.
* P=0 in characteristic not 3: x³=constant. If q=1 mod3, N_3=(q-1)/3, N_0=q-N_3, N_1=0. Otherwise N_1=q-1,N_0=1,N_3=0. The zero cubic is triple and omitted.
* Characteristic 3, u!=0,v=0: the polynomial map t->t³+t/u is additive, with kernel size d=3 if -1/u is square and 1 otherwise. N_d=q/d and N_0=q-q/d. No derivative zero.
* Characteristic 3, u!=0,v!=0: put S=v/(2u)!=0 and P=1/u. For a triple with sum S and pairwise sum P set d=x-y, z=S+y-d. The pairwise-sum equation is -Sy+Sd-d²=P, so there is exactly one y per d. Distinctness excludes d=0,S,-S; there are q-3 ordered triples. The derivative vanishes at exactly one argument, hence N_3=(q-3)/6, N_1=(q+1)/2, N_0=q/3.

Over C the homogeneous cubic gives three distinct lifts off the discriminant; one at a double-root target, none at a triple-root target. In characteristic zero the omitted targets are exactly u=v²/12, w=4/(3v), v!=0. In particular, constant nonzero Jacobian is compatible with missing fibers through escape to infinity, not coalescence at a finite domain point.

## AP / arithmetic rigidity distinction
For u!=0 and characteristic not 3, a three-root set is an AP in the actual marked tangent parameter if and only if the depressed cubic has constant term zero, since its mean must be the middle root. Such a distinct rational AP triple exists on the fixed (u,v) line at exactly one w if -P is a nonzero square, and at none otherwise. Most three-fibers need not be APs. In characteristic 3 a three-term AP has sum zero. The v!=0 branch therefore admits none even when it admits triples; the v=0 additive three-kernel branch has every triple an affine F_3 line. This exhibits a literal arithmetic phase change, not the archive's asserted transfer from JC to LRC14.

## Replay
Exhaustively counted all 385,046 target triples over primes 3,5,7,11,13,17,19,23,29,31,37,41,43,47 using the cubic and infinity test. Independently evaluated the original polynomial map on all domain points over primes through 23, and checked all 27,962 target fibers against the root test. Both agree exactly. The all-prime-power formulas follow from the field argument, not interpolation.

Minimal replay in Python:
```python
for p in [3,5,7,11,13,17,19,23]:
    from collections import Counter
    F=Counter()
    for x in range(p):
        for y in range(p):
            for z in range(p):
                A=(1+x*y)%p; B=(A*A*z+y*y*(4+3*x*y))%p
                F[(A*B%p,(y+3*x*B)%p,(2*x-3*x*x*y-x*x*x*z)%p)]+=1
    for u in range(p):
        for v in range(p):
            for w in range(p):
                c=int(u==0 and v!=0)+sum((2*u*t**3-v*t*t+2*t-w)%p==0 and (1-v*t+3*u*t*t)%p!=0 for t in range(p))
                assert c==F[u,v,w]
```

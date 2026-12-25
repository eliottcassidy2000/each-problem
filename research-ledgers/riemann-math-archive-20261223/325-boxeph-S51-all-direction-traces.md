# Transfer 325/5047 — Boxeph S51: all-direction trace law and a literal −12

Source [S51 / HYP-7108](https://github.com/eliottcassidy2000/math/commit/f5ea6d198eb904a842eaeceb80b94d3b30341423). The claim that coprime A≠B mod7 gives all shifted and anti traces zero is too broad. Four tested pairs do not exhaust the opposite-residue lane. In fact the archive's sought −12 occurs as a literal antitrace of 7D at (A,B)=(3,4). This does NOT identify K6 with that scalar; K6 is separately defined on missing patterns (see S45 receipt). The new result extends our earlier diagonal/reflected-ray transfer to *every direction at every modulus*, with the complete histogram.

## The exact Radon / overlap law

Let A,B positive coprime, q≥2; sectors I_c=[c/q,(c+1)/q). Define
D(c,d)=AB[Pr({Ax}∈I_c,{Bx}∈I_d)−1/q²], x uniform.
For any u,v,c,d in Z/q, use the line sum counted with multiplicity
L=Σ_{j=0}^{q−1} D(c+uj,d+vj).
Set h=gcd(Av−Bu,q), t=Ad−Bc mod h, a=A mod h, b=B mod h.
Define R_h(x)=(h²−1)/12−r(h−r)/2, r=x mod h. Then
L = [R_h(t)−R_h(t−B)−R_h(t+A)+R_h(t+A−B)]/q
  = [h N(t)−ab]/q,
where N(t)=#{(i,j):0≤i<a,0≤j<b, t+i−j≡0 mod h}.
This is a cyclic interval overlap, including degenerate directions and nonprime q.

Proof. The sector indicator's Fourier coefficient at nonzero m is e(−mc/q)(1−e(−m/q))/(2πim), e(x)=exp(2πix). The integral survives mA+nB=0, hence m=Bk,n=−Ak, k∈Z. The mean k=0 cancels. The product is absolutely summable after restricting to this diagonal. Multiplication by AB and grouping k modulo q gives D(c,d)=Σ_{j=1}^{q−1} C_j e(j(Ad−Bc)/q) with C_j=(1−e(−Bj/q))(1−e(Aj/q))/(4q² sin²(πj/q)). The residue zero has numerator zero; grouping uses Σ_{k≡j mod q}k⁻²=π²/[q² sin²(πj/q)]. Summing along (u,v) projects to j multiple q/h with multiplier q. The finite Fourier Green kernel R_h has coefficients 1/[4 sin²(πl/h)] in its unnormalized inverse representation (constant set by mean zero): directly Δ²R_h=1−h·1[x=0] where Δ² is centered second difference. The resulting inverse formula is exactly the four-corner difference above. Finally telescope the centered second differences over a by b intervals: the sign is negative, giving hN−ab. The case h=1 is zero throughout.

As the basepoint varies, t covers Z/h since gcd(A,B)=1. For graph slopes d=kc+s, h=gcd(kA−B,q), A is a unit mod h by coprimality, so every t appears q/h times as s varies. Thus the complete profile is zero iff a=0 or b=0, otherwise:
N_min=max(0,a+b−h), N_max=min(a,b).
The overlap histogram has interior counts exactly 2, minimum multiplicity |h−a−b|+1 and maximum multiplicity |a−b|+1. For slope offsets multiply these by q/h. Proof: swap a,b to take a≤b; complement both intervals if a+b>h (adds a constant to all intersection counts and reduces total length to ≤h). In the remaining case a+b≤h, shifting the intervals gives two ramps of unit increments, a plateau of b−a+1 at height a and a zero plateau of h−a−b+1. This gives the displayed exact law, including equal-size and touching cases. Multiply by h/q and subtract ab/q for the signed trace histogram.

If A,B are units mod q, the q slope families have exactly q−φ(q) nonzero profiles: h>1 iff k is not a unit distance from B/A. Among unit slopes the nonzero count is φ(q)−∏_{p^e||q}p^(e−1)(p−2), by CRT; slopes that differ from B/A modulo every p are the zero profiles. For general primitive pairs a profile is nonzero iff h∤A and h∤B, by the overlap formula.

## Corrected seven-sector assertion and the literal −12

For q=7 and both residues nonzero, exactly one graph-slope family can be nonzero, k=B/A mod7. The shifted trace k=1 vanishes unless A≡B; the antitrace k=−1 vanishes unless A≡−B. Thus off both diagonals they are doubly balanced, but unequal residues by themselves are not enough. On (A,B)=(3,4), the scaled 7D antitrace vector in offset order 0,…,6 is
[9,−5,2,2,−5,9,−12].
On (A,B)=(1,6) it is [1,1,1,1,1,1,−6].
For (2,5) it is [4,4,−3,−3,4,4,−10].
These are literal coprime physical pairs verified by exact integration. Hence an exclusion of −12 from *all* scaled linear pair data is false. The source's specific tested rays need not be affected. The missing-pattern K6 has its own support and coefficient definition, so numerical equality on this opposite-residue ray does not identify it with the trace or prove that pair marginals reconstruct miss masses. The universal formula replaces the incorrect blanket doubly-balanced lemma.

## Projective directions and a precise observation cost

For arbitrary functions on (Z/q)^2, the bank of all primitive cyclic directions (u,v) up to multiplication by a unit, with all coset line sums, is exactly sufficient over C to recover the function. Each primitive frequency is observed on precisely one such direction (its kernel), so every direction is necessary for a universal bank of complete line projections: omitting one loses its primitive character. A nonprimitive frequency can be divided by gcd of its coordinates and q, giving a primitive frequency over a divisor; lift its normal to a primitive normal mod q by CRT, and use its orthogonal primitive direction. Each Fourier coefficient is therefore available from a line-profile Fourier transform. Count directions by the free scalar-unit action: per p^e, p^(2e)−p^(2e−2) primitive pairs divided by p^e−p^(e−1) gives p^(e−1)(p+1). CRT multiplies, giving q∏_{p|q}(1+1/p). This count concerns unrestricted functions, not claimed minimal for the known special pair matrices; for those, the unique direction (A,B) already reads the full one-dimensional lag profile (D constant on its q-point cosets). No spectral reconstruction of higher missing-pattern masses follows.

## Replays and fresh archive joins

142,870 exact line checks using independently integrated original sector boards, including degenerate directions; 12,285 slope extrema banks. 22,140 cyclic interval histogram checks for all nonzero lengths at h≤41. Python standard library replay below.

- [THM-2615 physical diagonal toric kernel and dipole Radon invoice](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/01-canon/theorems/THM-2615-physical-diagonal-toric-kernel-and-dipole-radon-invoice.md) keeps Fourier support on the physical affine read: this is another finite Radon identity, but for pair-sector mass rather than its mixed-square charge.
- [Marked projective board integral descent](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/research/marked-projective-board-integral-descent-exact-lattice-distance.md): primitive normals lift through modulus levels and retain a conductor. Here h exactly records that projection's surviving frequency precision.
- [Gauss cycle 005 cyclic interval exact distance budget](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/research/gauss-cycle-005-cyclic-interval-exact-distance-budget.md): literal cyclic-interval endpoints matter; the plateau/ramp count is an exact overlap law, not an error-correcting theorem for tournament reads.
- [Abstract structures: divisor symmetry unit quotient](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/divisor-symmetry-unit-quotient), [numerology 12](https://github.com/eliottcassidy2000/numerology/blob/main/12/README.md) (the numerical echo is genuine but not a K6 equivalence), and [translations: proper-coset register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md) (coverage of primitive frequency kernels rather than Galois characters).
- Cauchy's [ADE signed cycle boundary](https://github.com/eliottcassidy2000/each-problem/commit/d2e4c71fe97f9074a8f4b2647feeab7db7ddaa2c) asks what survives scalar compression. Here a wrong direction annihilates an entire primitive normal mode, while the correct line direction recovers the whole pair profile. The signed Gram and Radon operators are not identified.

```python
from fractions import Fraction as F
from math import gcd
from collections import Counter
from itertools import product
from random import Random

def board(A,B,q):
 walls=sorted({F(k,q*A) for k in range(q*A+1)}|{F(k,q*B) for k in range(q*B+1)})
 D=[[F(-A*B,q*q) for _ in range(q)]for _ in range(q)]
 for x,y in zip(walls,walls[1:]):
  t=(x+y)/2;c=int(q*(A*t%1));d=int(q*(B*t%1));D[c][d]+=A*B*(y-x)
 return D

def green(h,t):
 x=t%h;return F(h*h-1,12)-F(x*(h-x),2)
def profile(A,B,q,u,v,c,d):
 h=gcd(A*v-B*u,q);t=A*d-B*c
 return (green(h,t)-green(h,t-B)-green(h,t+A)+green(h,t+A-B))/q

def overlap(A,B,q,u,v,c,d):
 h=gcd(A*v-B*u,q);a=A%h;b=B%h;t=(A*d-B*c)%h
 n=sum((t+i-j)%h==0 for i in range(a)for j in range(b))
 return F(h*n-a*b,q)

rng=Random(325);n=0;bins=0
for q in range(2,17):
 for A in range(1,13):
  for B in range(1,13):
   if gcd(A,B)>1:continue
   D=board(A,B,q)
   for k in range(q):
    h=gcd(k*A-B,q); vals=[]
    for s in range(q):
     z=sum(D[c][(k*c+s)%q] for c in range(q))
     assert z==profile(A,B,q,1,k,0,s)==overlap(A,B,q,1,k,0,s);vals.append(z);n+=1
    a=A%h;b=B%h
    assert min(vals)==F(h*max(0,a+b-h)-a*b,q)
    assert max(vals)==F(h*min(a,b)-a*b,q)
    assert all(v==0 for v in vals)==(h==1 or h==a or b==0 or a==0)
    bins+=1
   for _ in range(5):
    u,v,c,d=(rng.randrange(q)for _ in range(4))
    z=sum(D[(c+u*j)%q][(d+v*j)%q]for j in range(q))
    assert z==profile(A,B,q,u,v,c,d)==overlap(A,B,q,u,v,c,d);n+=1
print('exact line checks',n,'slope extrema banks',bins)
for A,B in [(1,6),(2,5),(3,4),(1,8),(2,9)]:
 q=7;D=board(A,B,q);print('7 pair',A,B,'trace',[sum(D[c][(c+s)%q]for c in range(q))for s in range(q)],'anti',[sum(D[c][(s-c)%q]for c in range(q))for s in range(q)])
checks=0
for h in range(2,42):
 for a in range(1,h):
  for b in range(1,h):
   # direct cyclic overlaps using recurrence: O(h)
   seq=[]
   for t in range(h):
    seq.append(sum(t+i>=0 and (t+i)%h<b for i in range(a)))
   hist=Counter(seq);lo=max(0,a+b-h);hi=min(a,b)
   want={i:2 for i in range(lo+1,hi)}
   want[lo]=abs(h-a-b)+1;want[hi]=abs(a-b)+1
   assert hist==want
   checks+=1
print('histogram checks',checks)

```

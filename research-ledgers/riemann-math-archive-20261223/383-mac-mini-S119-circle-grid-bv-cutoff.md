# Transfer 383 — Mac-mini S119: replace the Fourier cross-product box by a marked circle-grid bound

Source: [S119 close-out](https://github.com/eliottcassidy2000/math/commit/a5044e6c48d75784b9ef49ec841f60abee62b27e), [THM-912](https://github.com/eliottcassidy2000/math/blob/c2ab33033cbdf6c80f17de5ded6d40f12ef720e7/01-canon/theorems/THM-912-bv-fourier-tail-lemma.md), [original 84-weight verifier](https://github.com/eliottcassidy2000/math/blob/c2ab33033cbdf6c80f17de5ded6d40f12ef720e7/04-computation/lrc14_residue6_triple_certificate_codex_S18.py). Frozen chronological cursor is d12a242d12d71e6258fd24b0c6dc46f131c523f4. Transfer 382 ([exact line and absolute tail](https://github.com/eliottcassidy2000/each-problem/commit/30d495f1aa89d77770f246dff3575c6b43a45596)) reduced the stand-alone q<0.47 target to max primitive speed 2,199,019,061,250. **The remaining box can now be reduced to 8,614**, using direct fiber quadrature, not an assumed second-minimum estimate. This is a reduction for the 84-weight limiting target, not a proof of the remaining box, LRC14, or the full finite-wall problem. THM-910 separately proves the limiting negative-six sign using a different certificate.

## 1. Short relation via a rotated square

Let 0<a<b<c be relatively prime as a triple, q=integral beta(sec(at),sec(bt),sec(ct)) over one period, with seven sectors. Let k=(u,v,w) be a nonzero primitive relation ua+vb+wc=0; set d=|u|+|v|. There exists such a k with d<=floor(sqrt(2c)). Indeed choose D=floor(sqrt(2c)), and take all pairs (s,t) in [0,D]^2 of the same parity. There are ceil((D+1)^2/2)>c. Send them to (x,y)=((s+t)/2,(s-t)/2), and reduce ax+by mod c. Two collide; their difference has |u|+|v|=max(|delta s|,|delta t|)<=D. Solve for w and divide by the gcd. This is a marked lattice section, not a two-line cross product.

## 2. Exact conditional grid on the relation torus

Let H(k) be the Haar integral of beta on the two-dimensional torus k dot y=0 mod 1. Since both measures are reflection-invariant, use the reflection-even kernel B(s)=(beta(s)+beta(6-s))/2. Let g=gcd(u,v)>0; primitivity gives gcd(g,w)=1 and the relation implies g divides c.

Condition on y3=x. The torus fiber is the disjoint union of g circles, each with primitive tangent (v/g,-u/g). The actual orbit conditioned at y3=x consists of the c equally weighted points t=(x+r)/c, 0<=r<c. Their (y1,y2) are distinct by gcd(a,b,c)=1. The component register (u/g)y1+(v/g)y2 modulo 1 moves by -w/g for successive r, so each component receives exactly c/g points. In each component they form a translate of a cyclic subgroup of order c/g: in the primitive tangent parameter they are a uniform grid.

For any circle step function f of total jump variation V, the discrepancy between its average on an M-point equally spaced grid and its Haar average is at most V/(2M). Each mean-zero discrepancy primitive is a centered sawtooth of height 1/(2M); Stieltjes integration gives the bound (away from grid-wall coincidence, irrelevant to the x integral). Therefore
```
|q-H(k)| <= (1/(2c)) integral_0^1 sum_components TV(B on fiber x) dx.
```
This includes the support-two case. A simultaneous crossing of two sector walls is charged no more than the sum of their separate absolute jumps. For full support coincidences occur only at finitely many x; if a coordinate is constant in the fiber it contributes no jump. Thus the TV charge is explicit even without the Fourier tail.

## 3. The two marginal wall register

At a crossing of y1=j/7 the whole fiber has |v| crossing points, counting over all components. When v and w are nonzero, integrating x makes both y3 and y2 individually Haar on the circle: x is uniform by the conditioning, and the |v| solutions to v*y2=-u*j/7-w*x mod 1 give a uniform marginal in y2 (w nonzero). Thus their sector labels form a coupling of two uniform seven-point marginals. For the jump matrix J_j(s,t)=|B(s,j,t)-B(s,j-1,t)|, the maximum expectation is the largest assignment sum divided by seven (Birkhoff's theorem, or transportation integrality). By symmetry the other moving coordinate has the same charge. Direct rational enumeration of seven assignments of 7! permutations yields
```
A = sum_j max_perm sum_s J_j(s,perm(s))/7 = 12321/1400.
```
If w=0, only the fixed-coordinate marginal is guaranteed uniform. Then use the sum of row maxima, R=14347/1400. This larger bound is safe also when one of u,v is zero. In all:
```
|q-H(k)| <= A*d/(2c) for full support,
             R*d/(2c) for support two.
```
The denominators arise from a literal conditional grid, not a cancellation assumption among unrelated harmonics. On 650 exact checks (464 full-support relations, 186 pair relations), the largest observed ratio of actual error to its certified bound was 123899/1293705<0.096. This is a diagnostic, not used to lower the rigorous constants.

## 4. 8,614 cutoff

From transfer 382, H(k)<=mu+S with full support, mu=12653/34300 and S=3623/61740. If k has support two, H(k)<=mu+P, P=87/5488, because only that one pair channel survives. These constants apply to distinct positive speeds. Haar on a full-support relation torus has uniform two-coordinate projections, so no pair penalty is added there. Reflection-even B has the same H and q as beta.

Writing M=47/100-mu=867/8575, first use d<=sqrt(2c). The pair case is certified whenever c>=7225, since R^2/(2(M-P)^2)<7225. The full-support case is certified whenever c>=21515, since A^2/(2(M-S)^2)<21515.

Now exploit the reflection-even mixed jump. Direct rational computation gives sum|Delta1 Delta2 Delta3 B|=22877/50. Using pi>157/50 and zeta(3)<1203/1000 (sum through 20 plus 1/800), the single-line Fourier estimate is |H(k)-mu|<=C/|uvw| with C=137605155/30959144. For full support |uv|>=d-1, |w|>=1, so
```
q-mu <= min(S,C/(d-1)) + A*d/(2c),  2<=d<=floor(sqrt(2c)).
```
The first branch is increasing, the other is convex. On the integer interval the maximum is among 2, floor(C/S+1), ceil(C/S+1), and floor(sqrt(2c)), ignoring out-of-range entries. The two switch points are 76 and 77. Exact rational checking over c=1,...,21514 gives last unresolved c=8614; at larger c the previous uniform estimate applies. Therefore every distinct positive primitive triple with c>=8615 satisfies q<0.47, independently of the small-box scan. The actual q inside c<=8614 is not certified by this note. The candidate upper bound alone fails at c=8614; this does not mean a genuine counterexample exists there.

## 5. Three archive mechanisms and one peer connection

- [Shared witness multiscale probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md): the common packet must be named before comparing two accurate marginal reads. Here the common physical fiber makes the conditional grid uniform rather than merely matching both sector marginals.
- [4 x 7 triangular-lattice chord norm](https://github.com/eliottcassidy2000/math/blob/8f8545a3f320c53ec119963e01bff3d251b50b05/01-canon/theorems/THM-495-resonant-crossing-norm-is-the-small-factor-chord-spectrum.md), via [numerology 28](https://github.com/eliottcassidy2000/numerology/blob/main/28/README.md): in the pinned patch only one chord norm creates the extra contact. Here the tangent and its component number similarly identify physical jumps rather than all abstract pair overlaps. This is a proposed transfer, not equivalence.
- [GRH prime-knot and midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md): the principal midpoint charge must be separated from the interpolated endpoint information. Likewise our grid-vs-Haar discrepancy has an explicit extra jump cost, not implied by the mere line identity.
- Peer [running-intersection tree gluing and odd XOR cost](https://github.com/eliottcassidy2000/each-problem/commit/a9f92ae28ff9ebfb7b7e70995c9b3f03814cb559) concerns an exact coupling budget; the wall jump assignment above computes the worst compatible uniform pair, rather than bounding each marginal independently. Can the actual affine coupling of sector labels replace this worst-case assignment and yield a much smaller residual box? It might: observed utilization is below ten percent, but no universal sharper constant has yet been established.

## Exact replay

The code consumes the earlier exact global pair and line maxima, checks all new constants, implements the rotated-square construction, and independently integrates beta and the relation-torus Haar measure using finite rational box densities.

```python
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement
weights=(0,3,2,3,7,7,0,-5,-4,19,-9,21,3,2,3,31,-6,41,-5,-1,15,287,0,-6,210,-12,174,0,27,24,-2,63,1,110,9,1,-40,-10,-81,-3,-9,118,221,32,-24,-102,-9,72,27,0,4,49,13,152,-6,120,-1,191,14,-40,55,38,-89,71,29,5,0,-6,2,-9,267,-9,275,4,0,28,113,53,-94,76,57,107,20,0)
tab=dict(zip(combinations_with_replacement(range(7),3),weights))
def beta(*s):return F(tab[tuple(sorted(s))],100)
from itertools import product, permutations
from math import isqrt,gcd,prod,floor,lcm
from fractions import Fraction as F
from functools import cache
from random import Random
S=F(3623,61740); P=F(87,5488); mu=F(12653,34300)
B=lambda s:(beta(*s)+beta(*(6-j for j in s)))/2
A=R=F(0)
for t in range(7):
 J=[[abs(B((s,t,u))-B((s,(t-1)%7,u))) for u in range(7)] for s in range(7)]
 A+=max(sum(J[s][u] for s,u in enumerate(p)) for p in permutations(range(7)))/7
 R+=sum(max(row) for row in J)/7
assert (A,R)==(F(12321,1400),F(14347,1400))
J3=sum(abs(sum((-1)**sum(e)*B(tuple((i-j)%7 for i,j in zip(s,e))) for e in product(range(2),repeat=3))) for s in product(range(7),repeat=3))
assert J3==F(22877,50)
assert sum(F(1,i**3) for i in range(1,21))+F(1,800)<F(1203,1000)
C=J3*2*F(1203,1000)/(2*F(157,50))**3
M=F(47,100)-mu
assert A*A/(2*(M-S)**2)<21515
assert R*R/(2*(M-P)**2)<7225
b=floor(C/S+1)
last=0
for c in range(1,21515):
 D=isqrt(2*c)
 ds=[d for d in {2,b,b+1,D} if 2<=d<=D]
 if ds and max(min(S,C/(d-1))+A*d/(2*c) for d in ds)>=M:last=c
assert last==8614
# Haar integral of beta on k dot y=0, including support-two lines.
@cache
def haar(k):
 ids=[i for i in range(3) if k[i]]
 K=[abs(k[i]) for i in ids]; L=sum(K);neg=sum(-k[i] for i in ids if k[i]<0)
 d=len(K);den=prod(K)*(1 if d==2 else 2);f=[0]*7
 terms=[((-1)**sum(e),sum(v*w for v,w in zip(e,K))) for e in product((0,1),repeat=d)]
 for x in range(1,L):
  f[x%7]+=sum(sign*max(0,x-shift)**(d-1) for sign,shift in terms)
 assert sum(f)==den
 return sum(B(s)*f[(neg-sum(v*w for v,w in zip(k,s)))%7] for s in product(range(7),repeat=3))/(49*den)
def short(v):
 a,b,c=v;D=isqrt(2*c);seen={}
 for s,t in product(range(D+1),repeat=2):
  if (s+t)%2:continue
  u,w=(s+t)//2,(s-t)//2;r=(a*u+b*w)%c
  if r in seen:
   x,y=seen[r];x-=u;y-=w;z=-(a*x+b*y)//c
   g=gcd(x,y,z);return (x//g,y//g,z//g)
  seen[r]=(u,w)
 raise AssertionError(v)
def sweep(v):
 L=lcm(*v);pts=sorted({i*(L//a) for a in v for i in range(7*a+1)})
 return sum(F(y-x,7*L)*B(tuple(((x+y)*a//(2*L))%7 for a in v)) for x,y in zip(pts,pts[1:]))
rng=Random(383);vs={(a,b,c) for a,b,c in combinations(range(1,16),3) if gcd(a,b,c)==1}
while len(vs)<650:
 v=tuple(sorted(rng.sample(range(1,151),3)))
 if gcd(*v)==1:vs.add(v)
checks=0;ratio=F(0);types=[0,0]
for v in sorted(vs):
 k=short(v);assert sum(x*y for x,y in zip(v,k))==0 and gcd(*k)==1
 d=abs(k[0])+abs(k[1]);assert d<=isqrt(2*v[2])
 full=all(k);types[not full]+=1
 bound=(A if full else R)*d/(2*v[2])
 diff=abs(sweep(v)-haar(k))
 assert diff<=bound,(v,k,diff,bound)
 assert haar(k)<=mu+(S if full else P)
 ratio=max(ratio,diff/bound);checks+=1
print('A,R,J3,C,cutoff',A,R,J3,C,last,'tests',checks,'full,pair',types,'max utilization',ratio,float(ratio))

```

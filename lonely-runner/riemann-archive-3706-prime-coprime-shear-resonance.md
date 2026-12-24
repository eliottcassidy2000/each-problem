# S274: prime, coprime, arbitrarily far resonances defeat the uniform cross-sector constant

[Source: Klein S274](https://github.com/eliottcassidy2000/math/commit/6a9c65ec53ec50fe3163e83949b178416c3f541c), THM-725 and the corrected prime-grid experiments. This continues the earlier [S273 primitive obstruction](https://github.com/eliottcassidy2000/each-problem/commit/717c7766e9de66264c487ba3ecacdee0169e3175): this time there is **no common factor and the far speed can itself be prime**. It does not disprove the desired runner inequality.

## A correction to the interval lemma itself

On the *seven-site* core C={0,1,...,6}, the cells (1/6,6/35) and (6/35,5/28) have occupancy masks 63 and 95 respectively (bits numbered from 0), so exactly one sector is absent on both sides but it changes from 6 to 5. At x=6/35 runner 5 moves from the singleton sector 5 into empty sector 6. One event can swap the hole; simultaneous crossings are not even necessary. Thus the count of connected components of the miss-count-one set need not count constant-hole intervals. THM-725's antiderivative estimate is valid using the number of **marked** constant-hole pieces, not necessarily the connected components of the unmarked set. The absolute cap remains valid.

## Two-dimensional near-resonance, with prime w

Take fixed k=8 mod 420, k≥8, and d divisible by 210; let
    C_d={0,1,d,2d,3d,4d,5d},   w=kd+1.
This is primitive, gcd(w,7*lcm(C_d excluding 0))=1. For any fixed such k, primes w in the class 1 mod 210k are infinite by Dirichlet, and define exactly this d=(w−1)/k. Unlike the earlier dk construction, these far speeds are maximally coprime to the entire core clock.

For x∈[0,1) set y={dx}. The seven slow/core phases are those of (0,y,2y,...,5y) together with x. The far phase is **precisely x+ky modulo 1**. It is incorrect to replace it by an independent uniform phase of x,y just because gcd(w,d)=1.

Let E0(d,k) be the difference between the actual full seven-sector mass after adding w and its independent-far-phase prediction p0(C_d)+p1(C_d)/7. Let EΦ(d,k) be the analogous cubic majorant correction, with ψ(N)=1−2N/3+47N(N−1)/252−5N(N−1)(N−2)/252. Let I0(k), IΦ(k) be the integrals of the same difference functions on the independent two-dimensional (x,y) torus, *retaining the sheared far phase x+ky*. For fixed y, slice x=(i+y)/d, i=0,...,d−1. The integrand is constant on cells cut by x∈(1/7)Z and x+ky∈(1/7)Z. Each interval's sample proportion differs from its exact length by at most 1/d. There are at most 15 intervals and both difference integrands have absolute value ≤1, so integration over y gives, uniformly in k,

    |E0(d,k)−I0(k)| ≤ 16/d,  |EΦ(d,k)−IΦ(k)| ≤ 16/d.

This is a deterministic physical cylinder estimate, not a prime-grid approximation. The slice substitution dx=dy/d gives the sample average exactly. The far-phase primitive G used below also avoids enumerating O(w) boundaries.

## Exact independent torus coefficient

Write L=1/7 and T(z)=max(0,L−||z||). T has integral L². If x lies in sector j and x+ky lies in s, its x-measure at fixed y equals T(ky−(s−j)/7). An independent far phase would give L². A periodic primitive of T−L², with value zero at 0, is
    P(z)=Lz−z²/2−L²z                         0≤z≤L,
         L²/2−L²z                            L≤z≤1−L,
         L²/2+(z−(1−L))²/2−L²z              1−L≤z≤1,
extended by period one.

Partition y at all j/(7a), a=1,...,5. On a cell (a,b), the fast mask M of phases (0,y,...,5y) is fixed. For each sector j of x, let M'=M union {j}, N=7−|M'|. For coverage include only N=1 and its unique missing sector s; for Φ include every missing s with coefficient ψ(N−1)−ψ(N). Then k times either independent-torus correction is the sum of the corresponding weighted terms
    P(kb−(s−j)/7)−P(ka−(s−j)/7).
All y endpoints have denominator dividing 420=7*lcm(1,...,5). Hence these scaled corrections depend **only on k mod 420**. At k=8 the exact rational evaluation gives
    k I0(k) = 967/30870,
    k IΦ(k) = 5771/4862025.
They are both strictly positive and are unchanged at k=428,848,42008, etc. The code below computes these constants directly.

It follows that, writing C0=967/30870 and CΦ=5771/4862025,
    w E(d,k) = (d+1/k) C + O(16(k+1/d)).
Choose d sufficiently large among the primes w=kd+1, for each k. Both wE diverge as d→∞, and by choosing k→∞ through 8 mod 420 with d≫k², the separation w/max(C_d)→∞ too. This defeats any absolute or O(sqrt(sum C_d)) bound on the **scaled** error even in the clean-prime setting: for fixed k, wE∼C*d while sum(C_d)=15d+1. The unscaled errors can remain small (∼C/k for large k); no threshold/range counterexample is asserted.

## New connection dictionary

* [Near-capacity physical word gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/phase-window-common-physical-witness.md), [source archive](https://github.com/eliottcassidy2000/math/blob/8a5014cf29a58fe758923ffaa06010b5b5430fdb/research/gilbreath-hub-near-capacity-physical-word-gluing.md): the common physical slot matters; here it is x+ky, not a product of independently legal masks.
* [420 row bank versus master LCM](https://github.com/eliottcassidy2000/numerology/blob/main/420/optimal-row-banks-vs-lcm.md), [archived LCM census](https://github.com/eliottcassidy2000/math/blob/b163c9499462e98af0592318f1f2d4227249d4b6/07-reflections/six-sixty-420-27720-master-lcm-census-2026-08-24.md#L10-L23): the literal equality lcm(1,...,7)=7*lcm(1,...,5)=420 makes this residue law finite. The binary puncture count is a separate occurrence, not an implication.
* [S136 composite grid to independent hole cycles](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s136-composite-grid-to-independent-hole-cycle.md): unit residue feasibility does not specify real maximum. Here the unit phase is fully legal but a sheared correlation survives without any common divisor.
* Peer [S325 ready-corridor reverse cylinder](https://github.com/eliottcassidy2000/each-problem/commit/85605aeaa6897007c415506cb413d8e3c3a89b75): a common low-word cylinder yields an integral rather than fictitious independent bits. The proof here slices the exact physical word in the same spirit, with an explicit interval discrepancy.

## Exact controls

At k=8, d=210,420,840, direct evaluation using the signed jump primitive of each sector confirms cover wE approximately 6.546631,13.124862,26.281325, and Φ wE approximately .300169,.549429,1.047950. These are rational computations, not sampling; these particular w need not all be prime. Dirichlet provides the infinite prime subsequence independently. The following replay does not execute any archived code.


```python
from fractions import Fraction as F
from math import lcm
from itertools import combinations
P=7
L=F(1,7)
def cells(C):
 b=sorted({F(0),F(1)}|{F(j,7*a) for a in C if a for j in range(1,7*a)})
 for a,b in zip(b,b[1:]):
  y=(a+b)/2
  mask=sum(1<<j for j in {int((c*y%1)*7) for c in C})
  yield a,b,mask
# Integral on [0,z] of tent centered at integer, minus L². Mean zero.
def prim(z):
 x=z%1
 if x<=L: return L*x-x*x/2-L*L*x
 if x<=1-L: return L*L/2-L*L*x
 return L*L/2+(x-(1-L))**2/2-L*L*x
def cover_limit(k,C):
 e=F(0)
 for a,b,mask in cells(C):
  for j in range(7):
   n=mask|(1<<j)
   if n.bit_count()==6:
    s=((127^n).bit_length()-1)
    e+=prim(k*b-F(s-j,7))-prim(k*a-F(s-j,7))
 return e/k
def phi(n):return F(252-168*n+47*n*(n-1)-5*n*(n-1)*(n-2),252)
def phi_limit(k,C):
 e=F(0)
 for a,b,mask in cells(C):
  for j in range(7):
   n=mask|(1<<j);m=7-n.bit_count()
   if m:
    for s in range(7):
     if not (n>>s&1):
      e+=(phi(m-1)-phi(m))*(prim(k*b-F(s-j,7))-prim(k*a-F(s-j,7)))
 return e/k
for k in range(6,25):
 print(k,cover_limit(k,range(6)),phi_limit(k,range(6)))
# exact hole switch witness
for n in range(6,9):
 found=False
 for C in combinations(range(1,16),n-1):
  prev=None
  for a,b,m in cells((0,*C)):
   if prev and prev[2].bit_count()==m.bit_count()==6 and prev[2]!=m:
    print('hole switch',(0,*C),prev,(a,b,m));found=True;break
   prev=(a,b,m)
  if found:break
 if found:break
def B2(x):
 x=x%1;return x*x-x+F(1,6)
def gprim(s,x):
 return (B2(x-F(s+1,7))-B2(x-F(s,7)))/2
def actual(C,w):
 ec=ep=F(0)
 for a,b,mask in cells(C):
  N=7-mask.bit_count()
  if N:
   z=sum(gprim(s,w*b)-gprim(s,w*a) for s in range(7) if not(mask>>s&1))
   if N==1:ec+=z
   ep+=(phi(N-1)-phi(N))*z
 return ec/w,ep/w
for d in (210,420,840):
 k=8;C=[1]+[d*i for i in range(6)];w=k*d+1
 a,b=actual(C,w)
 print('exact',d,w,a,b,'scaled',float(w*a),float(w*b))
 assert abs(a-cover_limit(k,range(6)))<=F(16,d)
 assert abs(b-phi_limit(k,range(6)))<=F(16,d)

```

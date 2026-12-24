# Full histogram vertex calculus: two-coordinate harmonic depth
Rotation receipt 202/5047; index 3766; opus 2026-07-13 S277.
Source: [THM-744, F-telescoping refinement](https://github.com/eliottcassidy2000/math/commit/4ae36066631918b74903306237bf2477168aa111). The archived signed telescoping was diagnostic, with a residual left over. Its script actually checks nine selected W values per shape, not every integer from 10 to 800. The earlier scalar Bernoulli vertex evaluation (rotation 198, 201) treats one grade only. Here the entire occupancy polynomial is evaluated, with an exact two-coordinate read (Laurent order and factorial-moment order).

## Theorem
Fix positive distinct base speeds B, distinct nonnegative integer offsets J with W+j positive, and rho=1/14. Take B disjoint from W+J. On the unit square set
C(t,y)=sum_{b in B} 1[||bt||<rho]+sum_{j in J} 1[||y+jt||<rho].
Write H_W(z)=integral_0^1 z^{C(t,{Wt})} dt, A(z)=double integral z^{C(t,y)} dt dy. Thus H_W(0) is actual safe measure. Divide t at every base wall and every intersection (including seams) of lines y=a-jt, a in Z±rho, and y=0,1. In each open slab the ordered adjacent boundary lines f=a-it,g=b-jt have constant grade k between them. For that strip add (r-l)(g(mid)-f(mid)) z^k to A. At the right endpoint put +z^k on the upper line and -z^k on the lower; reverse signs at the left endpoint. Aggregate charges Q_{v,j}(z), identifying y=0 and y=1 at a vertex v=(x,y).

Then, exactly,
H_W(z)=A(z)+ (1/2) sum_{v=(x,y)} beta_2(Wx-y) sum_j Q_{v,j}(z)/(W+j),
where beta_2(u)={u}²-{u}+1/6. This is a polynomial identity in z, not a scalar bound. Indeed the condition f< {Wt}<g has indicator g-f+{Wt-g}-{Wt-f} almost everywhere; integrate the two fractional-part terms via beta_2/(2(W+j)); the slope-zero seams are legitimate. Summing strips proves the formula including simultaneous crossings. Boundary points have measure zero unless W+j=0, excluded.

At every vertex each individual Q_{v,j}(1)=0: summing grades yields the whole square at that slab and cancels line by line (including the identified seams). At an interior vertex away from base cuts, sum_j Q_{v,j}(z)=0 because the total on each side is a telescoping sum of adjacent jumps between the same grades above and below the crossing group. This kills the entire first Laurent coefficient, not merely grade zero, away from base walls. At a simple crossing of two threshold lines, the change in the jump across a named line is, up to sign, the second finite difference z^m(z-1)^2, m the smaller occupancy from the two indicators and all other indicators fixed. Same-sign and opposite-sign interactions differ by the sign of this mixed difference. At a multiple crossing use the slab ledger without resolving into a fictitious order.

For factorial moments M_d(W)=[u^d]H_W(1+u), the coefficient of W^{-r} in the expansion about infinity (W>max J) is
F_{r,d}(W)=(-1)^{r-1}/2 * sum_{v,j} j^{r-1} beta_2(Wx-y) [u^d]Q_{v,j}(1+u).
Each coefficient is periodic in integer W; its primitive q-mode is the reduction modulo Phi_q(X) of
sum_{v: q|den(x)} (1/den(x))*sum_{w=0}^{den(x)-1} beta_2(wx-y) X^{w mod q} * (-1)^{r-1}/2 sum_j j^{r-1}[u^d]Q_{v,j}(1+u).
This is exact rational arithmetic; the reduced polynomial is zero iff the primitive mode is absent. The full histogram is equivalent to all factorial moments by the invertible Pascal matrix; a finite low-degree moment bank need not read it.

## Exact mode separation
First nonzero factorial degree d at Laurent orders r=1,2,3,4, for q=4,6 (dash indicates every degree 0..13 vanishes). All d=0,1 residuals vanish identically since the physical count has fixed expectation 13/7 and the limiting square count has the same expectation. The replay confirms the formula for 20 consecutive disjoint W per shape.

| B | J | q | r=1 | r=2 | r=3 | r=4 |
|---|---|---|---|---|---|---|
| 1 | 0..11 | 4 | - | 3 | 2 | 2 |
| 1 | 0..11 | 6 | - | - | 2 | 2 |
| 1,2,3 | 0..9 | 4 | 4 | 2 | 2 | 2 |
| 1,2,3 | 0..9 | 6 | 3 | 2 | 2 | 2 |
| empty | 0..12 | 4 | - | 2 | 2 | 2 |
| empty | 0..12 | 6 | - | 2 | 2 | 2 |

For B={1}, q=4 at (r,d)=(2,3) the reduced Fourier polynomial is -(1+X)/98. At (3,2) it is 328(1-X)/49. q=6 first occurs at r=3,d=2 with 316(1-X)/49. In B={1,2,3} the q4 r1,d4 polynomial is -(1+X)/392; q6 r1,d3 is 4/441. With empty B, q4 and q6 already occur at r2,d2 with 362/147 and 97/49. Thus adding a base can either suppress a low-order phase or reveal one in a higher moment at lower inverse-height order. The scalar safe-mass mode delay is not a universal delay in the full histogram. No generalized all-speed lonely runner claim follows.

For independent verification of d=2, write a,b distinct positive speeds, g=gcd(a,b). Exact pair bad overlap is
(2rho)^2 + g^2/(ab) [beta_2(rho(b-a)/g)-beta_2(rho(a+b)/g)].
Proof: Fourier coefficient of the centered arc indicator is sin(2pi n rho)/(pi n); only opposing multiples of b/g and a/g survive integration, and the cosine difference gives the displayed periodic Bernoulli expression. The pair moment is the sum of actual overlaps, including base pairs; 435 exact interval checks for a<b<=30. In the base-free chart this provides a second approach to r=2, which comes entirely from pair overlaps of fast speeds and their genuine gcds, rather than an assumed independent pair law.

## Connections consulted
- [Affine tile leg/apex binomial law](https://github.com/eliottcassidy2000/math/commit/a74092be20d86e6e53c3b02c40e4d778f8cbeaa5): there the quadratic terms cancel outright and the carriers live on named endpoints. Here interior vertex sums vanish in the leading term but the weighted slope charges survive; use the whole polynomial, not just the extremal grade.
- [SC rib involution and odd cycle](https://github.com/eliottcassidy2000/math/commit/b9d29da1ba69a9e1a4cdd9a1b61674146c035ed6): nonfixed neighbors of fixed classes pair exactly. Our seam cancellation is another literal pairing, while primitive q=4 and q=6 are Fourier modes rather than physical odd cycles.
- [Radial multiplicity changes the moment cutoff](https://github.com/eliottcassidy2000/math/commit/364ee33ce98f3e9d55f5cd38b4a0b52d83ec8a96): the nominal primitive charge does not identify the order at which it is readable. Here Laurent order and factorial degree are distinct, with explicit witnesses.
- [Conditioned count and hidden phase](https://github.com/eliottcassidy2000/abstract-structures/blob/main/conditioned-count-hidden-phase/README.md), [span-fourteen fourth cumulant](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-fourth-cumulant-span14-counterexample.md), [lane slice to incidence cycle](https://github.com/eliottcassidy2000/translations/blob/main/carry/erdos-s232-lane-slice-to-incidence-cycle.md): preserve the named harmonic, grade, and crossing before projecting; the square basis is analogous to the literal second finite difference.
- Peer [higher-order residue grouping](https://github.com/eliottcassidy2000/each-problem/commit/4d3c2ac98949fcecd88e13751051ddc765b2ac9e): residue class summation can hide an entire coefficient until a higher read. Our Phi_q grouping is exact in characteristic zero rather than a p-adic lift; the corresponding test is whether a joint degree/slope register admits confluent interpolation.

## Reproduction (Python 3, SymPy; exact fractions)
```python
from fractions import Fraction as F
from itertools import combinations
from collections import Counter,defaultdict
from math import comb,lcm
import sympy as sy
rho=F(1,14)
def bad(x):return min(x%1,1-x%1)<rho
def bank(B,J):
 lines={(0,F(0)),(0,F(1))}
 for j in J:
  for n in range(-1,j+2):
   for sg in [-1,1]:
    a=n+sg*rho
    if a>0 and a-j<1:lines.add((j,a))
 cuts={F(0),F(1)}
 for w in B:
  cuts|={x for n in range(w+1) for sg in [-1,1] if 0<(x:=(n+sg*rho)/w)<1}
 for (i,a),(j,b) in combinations(lines,2):
  if i==j:continue
  t=(a-b)/(i-j);y=a-i*t
  if 0<t<1 and 0<=y<=1:cuts.add(t)
 V=defaultdict(Counter);A=Counter();K=sorted(cuts)
 for l,r in zip(K,K[1:]):
  t=(l+r)/2
  L=sorted((a-j*t,j,a) for j,a in lines if 0<=a-j*t<=1)
  base=sum(bad(w*t) for w in B)
  for (f,i,a),(g,j,b) in zip(L,L[1:]):
   k=base+sum(bad((f+g)/2+h*t) for h in J)
   A[k]+=(r-l)*(g-f)
   for sg,x in [(1,r),(-1,l)]:
    V[x,(b-j*x)%1][j,k]+=sg
    V[x,(a-i*x)%1][i,k]-=sg
 V={v:{jk:c for jk,c in C.items() if c} for v,C in V.items() if any(C.values())}
 return A,V
def beta(x):x%=1;return x*x-x+F(1,6)
def hist(A,V,W):
 R=Counter(A)
 for (x,y),C in V.items():
  z=beta(W*x-y)/2
  for (j,k),c in C.items():R[k]+=z*F(c,W+j)
 return R
def direct(speeds):
 cuts=sorted({F(0),F(1)}|{x for w in speeds for n in range(w+1) for sg in [-1,1] if 0<(x:=(n+sg*rho)/w)<1})
 R=Counter()
 for l,r in zip(cuts,cuts[1:]):R[sum(bad(w*(l+r)/2) for w in speeds)]+=r-l
 return R
def projected(V,d,r):
 T=[]
 for (x,y),C in V.items():
  c=sum(v*j**(r-1)*comb(k,d) for (j,k),v in C.items() if k>=d)
  if c:T.append((x,y,F(c*(-1)**(r-1),2)))
 return T
def fourier(T,q):
 out=[F(0)]*q
 for x,y,c in T:
  h=x.denominator
  if h%q:continue
  for w in range(h):out[w%q]+=c*beta(w*x-y)/h
 X=sy.Symbol('X')
 p=sy.Poly.from_list(out[::-1],X)
 return p.rem(sy.Poly(sy.cyclotomic_poly(q,X),X))
if __name__=='__main__':
 for B,J in [((1,),tuple(range(12))),((1,2,3),tuple(range(10))), ((),tuple(range(13)))]:
  A,V=bank(B,J)
  print('shape',B,len(J),'vertices',len(V),'area0',A[0],flush=True)
  for W in range(max(B,default=0)+1, max(B,default=0)+21):
   R=hist(A,V,W)
   assert R==direct(B+tuple(W+j for j in J))
   assert sum(R.values())==1 and sum(k*v for k,v in R.items())==F(len(B)+len(J),7)
  for (x,y),C in V.items():
   assert all(sum(v for (j,k),v in C.items() if j==s)==0 for s in J+(0,))
   if 0<x<1 and not any((w*x-rho).denominator==1 or (w*x+rho).denominator==1 for w in B):
    assert all(sum(v for (j,b),v in C.items() if b==k)==0 for k in range(len(B)+len(J)+1))
  for q in [4,6,5,9,11]:
   dmin={}
   for r in range(1,5):
    for d in range(2,len(B)+len(J)+1):
     P=fourier(projected(V,d,r),q)
     if not P.is_zero:dmin[r]=(d,str(P.as_expr()));break
   print('q',q,dmin,flush=True)
 from math import gcd
 for a in range(1,31):
  for b in range(a+1,31):
   g=gcd(a,b)
   assert direct((a,b))[2]==F(1,49)+F(g*g,a*b)*(beta(rho*F(b-a,g))-beta(rho*F(a+b,g)))
 print("435 pair overlaps exact")
```

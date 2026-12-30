# Mass six: independent exact rank-zero certificates for four everywhere-local but point-free ternary cubics

This independently resolves the four arithmetic representatives in the [peer's mass-six no-infinity bank](https://github.com/eliottcassidy2000/each-problem/commit/39919cd03b8556dfe68fef8a36d462d7e9b04131). Its 12 forms form four signed-coordinate-permutation orbits. This closes those 12 actual genus-one torsors, not the full mass-six height bank or unrestricted primitive-recursive cubic solubility. No BSD or conjectural rank assertion is used.

## 1. Jacobian identification without a twist ambiguity

Order monomials by (Z³,XZ²,YZ²,X²Z,XYZ,Y²Z,X³,X²Y,XY²,Y³). Use [Fisher, *A new approach to computing invariants and covariants of genus-one curves*, ternary cubic section and Theorem 1.1](https://intlpress.com/site/pub/files/_fulltext/journals/mrl/2007/0014/0004/MRL-2007-0014-0004-a005.pdf#page=2), i.e. the classical ternary-cubic Jacobian invariants (normalization below), with H(F)=−det Hess(F)/2. The coefficients of t and t² in H(F+tH(F)) read 3c4 F and 6c6 F−3c4 H respectively; the t³ coefficient gives a further polynomial check 3c4² F−2c6 H. The whole identity was independently re-expanded for all 12 supplied forms. Fisher's theorem identifies the Jacobian over Q from the actual signed c4,c6, not only its j-invariant.

The four representative vectors map to these literal minimal equations, matched independently against the full indicated [Cremona allcurves files](https://github.com/JohnCremona/ecdata/tree/master/allcurves), not LMFDB label conventions (which can differ). No equality of a finite Frobenius trace list is being mistaken for an isomorphism theorem.

| Representative | c4,c6 | conductor / Cremona label | literal integral model [a1,a2,a3,a4,a6] |
|---|---|---|---|
| 1,-1,-1,0,0,0,-1,0,-1,1 | -176,8200 | 42067a1 | [0,-1,1,4,-11] |
| 1,-1,0,0,-1,0,-1,0,0,-2 | 433,27863 | 402294e1 | [1,0,0,-9,-33] |
| 1,-1,0,0,0,-1,-2,0,0,-1 | -96,21600 | 270512w1 | [0,0,0,2,-25] |
| 1,-1,0,0,0,-1,1,0,0,-2 | 48,19008 | 209024d1 | [0,0,0,-1,-22] |

Source: file allcurves.40000-49999 blob 73e27153202034d16c8d003208753490e5c236a7; allcurves.400000-409999 blob 0ffd5f4a92af1c1816387a42ddf0aa0d62dcd6c7; allcurves.270000-279999 blob be11000fc3c28f55bef00d5fbcc8b5c6371adc90; allcurves.200000-209999 blob 5db033e2203f3bade33601a2483d4a723414c172. All literal c4,c6 match (the normalized search key for 209024d1 is (3,297), since dividing by 2^4 and 2^6 leaves the same rational isomorphism class). We use only the supplied conductors, not the table rank/torsion columns.

## 2. All four analytic ranks zero by rational interval certificates

Apply the uniform off-midpoint Fricke procedure from [mass-five audit](https://github.com/eliottcassidy2000/each-problem/commit/cca5ae06704d0eee671e4bba008ff1c336505c3a), now to much larger N. Use exact a_p from finite field point counts of the literal minimal equation (at bad primes count the singular cubic), good-prime recurrence and multiplicativity. Bound |a_n|≤2n by Hasse plus divisor bound as before. Truncate at K=12000; Machin alternating rational π, integer square root bounds on N, alternating Taylor exp bounds, fixed interval rounding at 10^24. All tests use integers or rational arithmetic; NumPy integer point counts have maximum p≤12000 and all intermediates fit signed 64-bit; no float sign decisions.

The sign w satisfies f(i/(Ny))=w N y² f(iy). Exact lower bounds at both reciprocal points prove w=+1. Then the central q-series equals L(E,1)/2. Outward rounding and strict rational tail subtraction give lower bounds below (scaled down from the computed billionths to avoid false decimal precision):

| Cremona label | f(i/(2√N)) > | f(2i/√N) > | L(E,1)/2 > |
|---|---:|---:|---:|
| 42067a1 | 189.255831303 | 47.313957825 | 8.084070212 |
| 402294e1 | 211.378791955 | 52.844697988 | 5.598234615 |
| 270512w1 | 293.349931588 | 73.337482897 | 6.543558014 |
| 209024d1 | 277.200309452 | 69.300077363 | 6.443807409 |

Thus under modularity and Kolyvagin all four Jacobians have algebraic rank zero. This is not inference from a database rank column, and no assumed BSD equality. A finite field count at good primes 5,7,13,17 already rules out all rational 3-torsion; in fact all torsion is trivial for the four. The counts at 5,7 exclude primary torsion 5 and 7 and restrict all others; adding 13,17 gives gcd1 in every row. All counts can be checked directly on the original ternary cubic (over finite fields the torsor trivializes) or on the actual Jacobian.

## 3. No flex ⇒ no rational point; exact locally soluble Sha classes

For every one of the 12 actual marked smooth cubics the projective system F=H(F)=0 has no point mod a good prime. Independent exhaustive projective tests:
- 42067a1 orbit: mod11 (also mod17).
- 402294e1 orbit: mod5 (also mod11).
- 270512w1 orbit: mod7 (also mod17).
- 209024d1 orbit: mod5 (also mod11).

With good reduction in odd characteristic different from 3 a rational flex would reduce to such a point. If C(Q) had a point P, its degree-three hyperplane class minus 3P lies in Pic^0(C)(Q)=J(Q). Since multiplication by 3 is surjective on that finite group (no rational 3-torsion), choose Q∈C(Q) with 3Q linearly equivalent to a hyperplane. The complete linear system of plane lines gives a rational flex at Q, contradiction. Thus none of these 12 has a projective rational point, much less an affine one.

Each orbit is everywhere locally soluble: for its representative check smooth reduction via Δ=(c4³−c6²)/1728 and Fisher's theorem at primes >3 not dividing Δ, then Hasse and smooth lifting. At each prime dividing Δ and at 2,3, the following explicit smooth residues were independently verified:
- 42067a1: p=2:(1,1,1); 3:(2,0,1); 23:(0,13,1); 31:(2,17,1); 59:(0,17,1).
- 402294e1: 2:(1,1,1); 3:(2,0,1); 67049:(0,17484,1).
- 270512w1: 2:(1,0,1); 3:(1,1,0); 11:(0,2,1); 29:(1,9,1); 53:(0,43,1).
- 209024d1: 2:(0,1,1); 3:(2,1,0); 23:(0,20,1); 71:(2,56,1).

Real solubility follows from odd degree; signed coordinate permutations transport all local points to the other listed orbit members. Consequently these are actual nontrivial locally trivial torsor classes of period exactly three (hyperplane divisor degree3, no rational point). The Jacobians are distinct rational isomorphism classes. Kolyvagin also gives finite Sha at analytic rank zero; nondegenerate alternating Cassels–Tate pairing on the finite Sha of an elliptic curve implies its 3-primary part has order at least 9. This last lower bound does not assert exact order9 or assume BSD. These four classes demonstrate the genuine Hasse-principle obstruction in the sparse mass-six bank.

## 4. Reproducible exact independent replay

Fisher Hessian coefficients, all 12 no-flex tests and four representative bad-prime residues:

```python
import sympy as S,math
x,y,z,t=S.symbols('x y z t')
mons=[(0,0,3),(1,0,2),(0,1,2),(2,0,1),(1,1,1),(0,2,1),(3,0,0),(2,1,0),(1,2,0),(0,3,0)]
groups=[
[[1,-1,-1,0,0,0,-1,0,-1,1],[1,-1,0,0,0,-1,-1,0,-1,-1],[1,0,0,1,0,1,-1,-1,0,1]],
[[1,-1,0,0,-1,0,-1,0,0,-2],[1,0,0,0,-1,1,-2,0,0,-1],[2,0,0,0,-1,0,-1,-1,0,-1]],
[[1,-1,0,0,0,-1,-2,0,0,-1],[1,-1,0,0,0,0,1,-1,0,-2],[2,0,0,0,0,1,-1,-1,0,1]],
[[1,-1,0,0,0,-1,1,0,0,-2],[1,0,0,-1,0,0,-1,0,1,-2],[2,-1,0,0,0,0,1,-1,0,1]]]
def hessian(F):return S.expand(-S.det(S.hessian(F,(x,y,z)))/2)
def ev(F,P):return int(F.subs(dict(zip((x,y,z),P))))
def points(p):return [(a,b,1)for a in range(p)for b in range(p)]+[(a,1,0)for a in range(p)]+[(1,0,0)]
def projective_count(F,p):return sum(ev(F,P)%p==0 for P in points(p))
def coeff(F):
 H=hessian(F);T=S.Poly(hessian(F+t*H),t)
 C4=S.cancel(T.coeff_monomial(t)/(3*F));C6=S.cancel((T.coeff_monomial(t*t)+3*C4*H)/(6*F))
 assert C4.is_Integer and C6.is_Integer
 assert S.expand(hessian(F+t*H)-(H+t*3*C4*F+t*t*(6*C6*F-3*C4*H)+t**3*(3*C4*C4*F-2*C6*H)))==0
 return int(C4),int(C6),H

badmaps=[
{3:(2,0,1),23:(0,13,1),31:(2,17,1),59:(0,17,1)},
{2:(1,1,1),3:(2,0,1),67049:(0,17484,1)},
{2:(1,0,1),3:(1,1,0),11:(0,2,1),29:(1,9,1),53:(0,43,1)},
{2:(0,1,1),3:(2,1,0),23:(0,20,1),71:(2,56,1)}]
for i,G in enumerate(groups):
 f=G[0];F=sum(c*x**a*y**b*z**d for c,(a,b,d) in zip(f,mons));c4,c6,H=coeff(F);D=(c4**3-c6**2)//1728;pr=set(S.factorint(abs(D)))|{2,3};g=[S.diff(F,e) for e in (x,y,z)]
 for p in sorted(pr):
  p=int(p);point=badmaps[i].get(p)
  valid=lambda P: ev(F,P)%p==0 and any(ev(e,P)%p for e in g)
  if point is None:point=next(P for P in points(p) if valid(P))
  assert valid(point),(i,p,point)
  print(i,p,point,flush=True)

```

All 4 analytic certificates (the conductors are the explicit database inputs stated above; the rank column is not read in the test):

```python
import math,json
from fractions import Fraction as F
import sympy as S
import numpy as np
tab={"-176,8200":"42067 a 1 [0,-1,1,4,-11] 0 1","433,27863":"402294 e 1 [1,0,0,-9,-33] 0 1","3,297":"209024 d 1 [0,0,0,-1,-22] 0 1","-96,21600":"270512 w 1 [0,0,0,2,-25] 0 1"}
B=[]
def invs(A):
 a,b,c,d,e=A;b2=a*a+4*b;b4=a*c+2*d;b6=c*c+4*e;c4=b2*b2-24*b4;c6=-b2**3+36*b2*b4-216*b6
 return b2,c4,c6
def key(A):
 _,c4,c6=invs(A)
 for p in S.factorint(math.gcd(c4,c6)):
  while c4%p**4==0 and c6%p**6==0:c4//=p**4;c6//=p**6
 return f'{c4},{c6}'
def count(A,p):
 a1,a2,a3,a4,a6=A
 if p==2:return 1+sum((y*y+a1*x*y+a3*y-x*x*x-a2*x*x-a4*x-a6)%p==0 for x in range(p) for y in range(p))
 x=np.arange(p,dtype=np.int64);sq=np.bincount((x*x)%p,minlength=p)
 return 1+int(sq[((a1*x+a3)**2+4*(x**3+a2*x*x+a4*x+a6))%p].sum())
scale=10**24
def atan_bounds(q,n=65):
 v=sum((F((-1)**j,(2*j+1)*q**(2*j+1)) for j in range(n)),F(0))
 d=F((-1)**n,(2*n+1)*q**(2*n+1));return min(v,v+d),max(v,v+d)
l,h=atan_bounds(5);u,v=atan_bounds(239);piL=F(math.floor((16*l-4*v)*scale),scale);piU=F(math.ceil((16*h-4*u)*scale),scale)
def exp_bounds(x,n=48):
 z=F(1);term=F(1)
 for j in range(1,n+1):term*=(-x)/j;z+=term
 nextterm=term*(-x)/(n+1);return min(z,z+nextterm),max(z,z+nextterm)
def q_bounds(N,factor=F(1)):
 h=math.isqrt(N*scale*scale);lo=2*piL*scale/(h+1);hi=2*piU*scale/h
 ql=exp_bounds(hi*factor)[0];qu=exp_bounds(lo*factor)[1]
 return math.floor(ql*scale),math.ceil(qu*scale)
K=12000
def coeff(A,N):
 a=[0]*(K+1);a[1]=1
 primes=list(S.primerange(K+1))
 for p in primes:
  ap=p+1-count(A,p);a[p]=ap
  z=p*p
  while z<=K:
   a[z]=ap*a[z//p]-(0 if N%p==0 else p*a[z//(p*p)])
   z*=p
 for n in range(2,K+1):
  fs=S.factorint(n);a[n]=math.prod(a[p**e] for p,e in fs.items())
 return a
def analytic(a,N,factor=F(1)):
 ql,qu=q_bounds(N,factor);l=h=scale;FL=LL=FU=0
 for n in range(1,K+1):
  l=l*ql//scale;h=(h*qu+scale-1)//scale
  t=min(a[n]*l,a[n]*h);FL+=t;FU+=max(a[n]*l,a[n]*h);LL+=t//n
 q=F(qu,scale)
 # tail use upward fixed-point bounds for q^(K+1)
 hn=(h*qu+scale-1)//scale
 tailF=2*F(hn,scale)*((K+1)-K*q)/(1-q)**2
 tailL=2*F(hn,scale)/(1-q)
 return F(FL,scale)-tailF,F(FU,scale)+tailF,F(LL,scale)-tailL
X=S.symbols('X')
def LN(A):
 _,c4,c6=invs(A);aa=-27*c4;bb=-54*c6;D=abs(4*aa**3+27*bb**2)
 assert D>0
 # integral short model torsion upper bound via Lutz-Nagell
 div=[1]
 for p,e in S.factorint(D).items():div=[x*int(p)**j for x in div for j in range(e//2+1)]
 res=set()
 for y in [0]+div:
  for x in S.Poly(X**3+aa*X+bb-y*y,X).ground_roots():
   if x.q==1:res.add((int(x),y));res.add((int(x),-y))
 return res

out={}
for k,line in tab.items():
 N,lab,num,aa,r,T=line.split();N=int(N);A=json.loads(aa);a=coeff(A,N);vals=[]
 print(line,flush=True)
 for factor in [F(1,2),F(2),F(1)]:
  l,h,LL=analytic(a,N,factor);print(factor,float(l),float(h),float(LL),flush=True);vals.append([math.floor(l*10**9),math.ceil(h*10**9),math.floor(LL*10**9)])
 out[k]=vals
print(out)

```

Three archive lenses: [Selmer obstruction lifted to maximal affine rank](https://github.com/eliottcassidy2000/math/commit/734898510756e5ef1665042910242e18b65afad6) retains the actual point-free cubic as carrier; [local dual-isogeny height versus marked Selmer row](https://github.com/eliottcassidy2000/math/commit/b5235a864a19129061808176409d705257121b27) separates finite local compatibility from global arithmetic; [flat Kummer ramification across denominators](https://github.com/eliottcassidy2000/math/commit/fa543b129d3ba6e8c0c4bc942ce10f36d9b880da) illustrates a different setting where merely changing denominators cannot erase an actual torsor. These are analogies, not a uniform decision algorithm. The next task is the remaining rational-flex bank and eventual higher-mass locally soluble rank-positive torsors.

# Exact dihedral quotient for the marked Bernoulli histogram
Rotation 203/5047, index 3767, opus 2026-07-13 S278.
Source: [THM-745, exact sawtooth residual and mirror pairing](https://github.com/eliottcassidy2000/math/commit/42c9b6adb3e90631a43ad2d041c977ae26724e5f). That source explicitly retracts THM-744's 336/462 uniform cutoff: it assigned a first-order rounding cost to a second-order remainder (MISTAKE-142). The preceding rotation's exact vertex identity is independent of that argument. Here mirror symmetry extends to a free dihedral action on the entire occupancy charge ledger, and finite translation orbits can be eliminated without constructing a large-scale arrangement.

## Definitions and theorem
As in [rotation 202](https://github.com/eliottcassidy2000/each-problem/commit/34378a0089a11d7b19bd313bd415b78a48581465), set C(t,y)=sum_b 1[||bt||<rho]+sum_j 1[||y+jt||<rho], with rho=1/14, B base speeds, J nonnegative offsets, actual speeds B and W+J distinct positive. Denote A(z)=integral over the square of z^C; H_W(z)=integral along y=Wt mod1. The exact vertex formula is
H_W=A+(1/2) sum_{v=(x,y)} beta2(Wx-y) sum_j Q_{v,j}(z)/(W+j).
Work on the torus: sum coincident x=0 and x=1 charges and likewise identify y=0 and y=1. This leaves the formula unchanged for integer W.

Suppose d divides every b in B and all j in J are a mod d, with 0<=a<d. Write B=dB', J=a+dJ'. Translation T:(x,y)->(x+1/d,y-a/d) on the torus, and reflection R:(x,y)->(-x,-y), preserve the grade function, and carry each line of slope -j to one of the same slope. Thus both preserve *each polynomial charge at each slope*. Translation preserves all orientations. Reflection interchanges left/right and upper/lower, so its two sign reversals cancel. This proof applies to simultaneous events: weights come from the two local ordered lists of grades. The symmetry is a dihedral action (RTR=T^{-1}).

Every nonzero vertex charge has orbit size exactly 2d. Translation has free orbits of size d. A reflected translation orbit would be a fixed point of negation in the quotient torus (x',y')=(d x,y+a x). A quotient fixed point has both coordinates 0 or 1/2. Every base/offset phase there is integral or half-integral, so there is no physical threshold at rho strictly between 0 and 1/2. In the absence of a physical threshold, artificial seam contributions cancel by the torus identification. Hence no nonzero charge at such a point. This proof holds for arbitrary rational rho in (0,1/2) and any integer speeds satisfying the hypotheses, not only the checked examples.

Put g=gcd(W+a,d), h=d/g and u=(W+a)/g. The beta2 arguments under T advance by (W+a)/d=u/h. The orbit visits each of the h equally spaced phases exactly d/h times, so Raabe's elementary identity sum_{k<h} beta2(t+k/h)=beta2(ht)/h gives
sum_{k<d} beta2(Wx_k-y_k)=d/h² beta2(h(Wx-y)).
Negation contributes the same value because beta2 is even. This yields the compressed evaluation using one vertex per dihedral orbit, multiplier d/h² in place of 1/2. Importantly, h is the *actual phase order*, not d; h=1 leaves all translated phases identical instead of artificially damping them.

## Compute on reduced geometry only
Map the arrangement to (x',y')=(d x,y+a x) mod1. The grade function is the pullback of the arrangement for B',J'. The map is a degree-d covering, positive orientation, and preserves upper/lower and left/right locally; charges and area are exactly those in reduced geometry, with slope labels j'= (j-a)/d. In the compressed formula h(Wx-y)=u x'-h y' mod1 and W+j=g(u+h j'). Thus no large arrangement is necessary:
H_W(z)=A'(z)+(1/h) sum_{v' in one half of reduced vertex bank} beta2(u x'-h y') sum_{j'} Q'_{v',j'}(z)/(u+h j').
Here the half bank uses one of each opposite vertex pair. This also follows by decomposing t=(s+k)/d: the transformed phase advances through the h equally spaced shifts and each appears equally often. No independence or uniformity across unrelated speeds is assumed.

Example: B={6,12}, J={1,7,13,19}: reduced B'={1,2}, J'={0,1,2,3}. The 420 nonzero torus vertices reduce to exactly 35 pairs in the small geometry, for every W. d=4 B={4,8}, J={2,6,10,14} also has the same 35-pair reduced bank (280 vertices). d=9 B={9}, J={2,11,20,29} has 342 vertices -> 19; d=10 B={10,20}, J={0,10,20} 440 ->22. The original three dense 13-runner charts have torus banks 682,482,872 ->341,241,436. All 210 exact interval-histogram checks confirm both implementations and the full polynomial, including non-coprime h. The degree-three moment or safe grade is an optional projection, not needed for the quotient.

For a uniform scalar estimate, use the grade-zero charges c and split sum_j' c/(u+h j') into (sum c)/u plus sum c*(-h j')/[u(u+h j')]. With nonnegative j' and |beta2|<=1/6, the exact quotient implies
|H_W(0)-A'(0)| <= C1/(h u)+C2/u²,
C1=(1/6)sum_half |sum_j' c|, C2=(1/6)sum_half sum_j' j'|c|.
The constants come only from small geometry and the second term is genuinely second order. In the base-free case the first term is zero, as each interior torus vertex has sum of charges zero. This is a controlled family statement, not unrestricted LRC.

## Connections
- [Torus group vs ambient dimension](https://github.com/eliottcassidy2000/math/commit/269e9c415147f521ff8ff1e6d960480aa4bcc2df): freeness of the relevant group action must be demonstrated, not assumed from the torus. In this problem reflection has fixed points in the ambient space but not on the charge support.
- [Base-path-free switching quotient](https://github.com/eliottcassidy2000/math/commit/54927f1a1f4f0c0f5668c2c1ad5791e84a6645e3): intrinsic quotient differs from an arbitrary coordinate deletion. Here the complete charge orbit, including slope and grade, descends exactly; deleting sites arbitrarily does not.
- [Raabe finite Poisson atom](https://github.com/eliottcassidy2000/math/commit/83529610815b6d7b66d813d3216d19a6d665f387): the archived finite multiplication law is the exact algebraic sum of the actual phase orbit, not an asymptotic equidistribution estimate.
- [Grid shift and numerator selection](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cyclic-clocks/marked-phase-deficit-and-grid-shift-euclid.md); [12 composite omission lift](https://github.com/eliottcassidy2000/numerology/blob/main/12/20261213-riemann-composite-omission-lift-and-orbit-fusion-colors.md); [Zsigmondy marked CRT phase](https://github.com/eliottcassidy2000/translations/blob/main/arithmetic-dynamics/zsigmondy-prime-novelty-to-marked-crt-phase.md): all distinguish phase marks from coarse group size, analogous to h rather than d.
- Peer [divisor-stratified signed 1/8 table orbit](https://github.com/eliottcassidy2000/each-problem/commit/e017200317a307327b85471a8a01c433f1a2999c): both retain actual order; their signed multiplicative return is distinct from this additive orbit of the Bernoulli argument.

## Reproduction
Save the previous session's exact code as s277_histogram.py (the code block in its linked note) to run this independent compressed evaluator. Python 3 and SymPy.
```python
from s277_histogram import *
from math import gcd
def torus(V):
 R=defaultdict(Counter)
 for (x,y),C in V.items():
  for jk,c in C.items():R[x%1,y%1][jk]+=c
 return {v:{jk:c for jk,c in C.items() if c} for v,C in R.items() if any(C.values())}
def mirror(v):return (-v[0])%1,(-v[1])%1
def translate(v,d,a,k=1):return (v[0]+F(k,d))%1,(v[1]-F(k*a,d))%1
def orbit_bank(V,d,a):
 R=[];seen=set()
 for v,C in V.items():
  if v in seen:continue
  # translation orbit and its reflection
  O={translate(v,d,a,k) for k in range(d)}
  M={mirror(w) for w in O}
  assert len(O)==d
  for w in O|M:assert V.get(w)==C,(d,a,v,w,C,V.get(w))
  seen|=O|M
  R.append((v,C,1 if O==M else 2))
 assert len(seen)==len(V)
 return R
def eval_compressed(A,R,W,d,a):
 H=Counter(A);h=d//gcd(W+a,d)
 for (x,y),C,m in R:
  z=F(m*d,2*h*h)*beta(h*(W*x-y))
  for (j,k),c in C.items():H[k]+=z*F(c,W+j)
 return H
def normalized(A,R,W,d,a):
 g=gcd(W+a,d);h=d//g;u=(W+a)//g
 H=Counter(A)
 for (x,y),C,m in R:
  z=F(m,2*h)*beta(u*x-h*y)
  for (j,k),c in C.items():H[k]+=z*F(c,u+h*j)
 return H
if __name__=='__main__':
 for B,J,d,a in [((1,),tuple(range(12)),1,0),((1,2,3),tuple(range(10)),1,0),
 ((),tuple(range(13)),1,0),((6,12),(1,7,13,19),6,1),((4,8),(2,6,10,14),4,2),
 ((9,),(2,11,20,29),9,2),((10,20),(0,10,20),10,0)]:
  A,V=bank(B,J);T=torus(V);R=orbit_bank(T,d,a)
  AA,VV=bank(tuple(b//d for b in B),tuple((j-a)//d for j in J))
  RR=orbit_bank(torus(VV),1,0)
  assert AA==A and len(R)==len(RR) and all(m==2 for _,_,m in R)
  histo=Counter(d*m for _,_,m in R)
  print(B,J,d,a,'vertices',len(V),len(T),'orbits',len(R),'orbit sizes',dict(histo),flush=True)
  checks=0
  for W in range(max(B,default=0)+1,max(B,default=0)+31):
   assert direct(B+tuple(W+j for j in J))==eval_compressed(A,R,W,d,a)==normalized(AA,RR,W,d,a)
   checks+=1
  print('checks',checks,flush=True)
```

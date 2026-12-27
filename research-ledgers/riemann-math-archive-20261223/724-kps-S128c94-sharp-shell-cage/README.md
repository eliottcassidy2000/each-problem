# Transfer 724 — sharp radius-two onset and a concrete defect-to-exact caging budget

Source [S128c94, HYP-8030](https://github.com/eliottcassidy2000/math/commit/3ae486d350bd7acc20274f19877bf4319feb0701) is a reservation/checkpoint, not a finished theorem: its intended conjunction was structured-pair resonance → radius k≤2 → bounded-defect caging → two-far exclusion. The source's claimed arithmetic elimination is an obligation, and its 85-safe-prime budget (from S128c93) paid a product-height estimate, not the complete Newton tower. The preceding [transfer 723](https://github.com/eliottcassidy2000/each-problem/commit/8dcec74770b725799dd1d8f19711f3065aeb6e54) replaces the last two middle arrows by a direct finite bank for primes >5040. This transfer sharpens its onset and reprices the complete conditional cage.

## 1. Sharp radius-two cutoff: 2339, not 5040

For A={1,...,13}, G={1,...,11,13,24}, an improper folded residue set of size 13 lies in the radius-two shell if some nonzero scalar multiple agrees with at least eleven of either founder's signed labels. The two-color run lemma in 723 shows that such a set has a representative from a fixed bank, either C∪{x,y} or 2C∪{x,y} with C one of 156 named 11-deletion cores. It first requires p≥ceil(8/w(C)) and, for the one-small branch, p≥ceil(4/w(C+x)), where w is the widest continuous safe component for threshold 1/14. The *maximum of these prerequisites is only 1743*, distinct from the final positive-width bound 5040. Therefore the finite bank is complete already at p≥2000.

An integer candidate with positive safe width at least 1/2000 is automatically proper on every prime grid p≥2000. Only **six of the 190,829 distinct candidates** have positive width smaller than 1/2000. Test those intervals exactly: [a,b] contains a p-grid point iff ceil(pa)≤floor(pb). This requires just **1237 candidate-prime decisions**, stopping individually when p*w≥1. There are 14 raw improper hits, including doubled copies:
- A−6+69: p=2053,2213.
- F3={1,...,11,13,36}: p=2011,2069,2081,2129,2269,2339, and precisely the same six hits for 2F3.

At every prime p>2339 the only radius-two improper orbits are A and G. The threshold is sharp: F3 at p=2339 (the radius-one exception already proved in [722](https://github.com/eliottcassidy2000/each-problem/commit/ffa7bbfbe5208bf608078afc11fb1205994e309c)) is distinct from both by canonical scalar-folded normalization. No radius-two-only additional orbit occurs in the tested range ≥2000. The decisive improvement is using each candidate's own *complete* physical interval instead of treating its widest interval as the only possible witness.

## 2. Reprice the conditional integer cage at the archived height target

Fix H=floor(91^12/13)=24,805,806,724,123,444,820,437, the scale used by the archived HYP-8020 analysis. This is a supplied target height, not a new universal height bound. Let V be a primitive 13-element positive integer speed set with max≤H. Assume for each usable prime from a fixed bank above 2339 that V's folded speed residues are improper and within radius two of A or G. A usable prime is one giving no zero residues and 13 distinct folded residues. By Section 1, each such residue orbit is EXACTLY A/G. We can now invoke the degree-six separator and Newton tower of [717](https://github.com/eliottcassidy2000/each-problem/commit/8c7ddf4ef24405e06874aa041444fd936833c44a) without a bounded-defect elimination.

Write E_m(V)=e_m(v_i²). For F=A,G put a_{F,m}/b_{F,m}=E_m(F)/E_1(F)^m reduced, R_{F,m}=a_{F,m}E_1(V)^m−b_{F,m}E_m(V), and C_{F,m}=max(13^m a_{F,m}, binom(13,m)b_{F,m}). Each selecting prime divides R_{F,m}; |R_{F,m}|≤C_{F,m}H^(2m) by positivity. The E3 separator determinant is 315941908946400; exclude its prime divisors and E1(A)E1(G) divisors at bank selection. If the usable prime product exceeds

    T=max(C_A,3 C_G,3 H^12, max_{F,m=2..13} C_F,m H^(2m)),

one of R_A,3,R_G,3 vanishes over Z. The good determinant makes the other family impossible at every usable prime; now the entire Newton tower vanishes by the same product bound. V is the winning family up to positive rational scale, and primitivity forces scale one.

This argument covers two distinct contamination models:
* If every p not dividing prod(v_i) is assumed to have distinct folded residues and to lie in the near shell, the excluded prime product divides prod(v_i)≤H^13; at most six distinct bank primes divide any speed, at most 78 overall. For the first r primes of a fixed list, the retained product is at least max(floor(prod(P)/H^13), product of the first r−78 primes).
* If distinctness is not assumed, exclude all primes dividing prod(v_i) prod_{i<j}(v_j²−v_i²). This positive integer is ≤H^169. The retained product is at least floor(prod(P)/H^169). Assume shell membership only on the remaining usable primes. This handles actual collision loss instead of silently treating duplicate folded labels as thirteen sites.

Exact integer replay gives:
|Model|prime class|prefix length|first, last prime|
|---|---|---:|---|
|zero only; no signed collisions assumed|all|256|2341,4423|
|zero only; no signed collisions assumed|safe p=2q+1|222|2447,29759|
|zero and signed collisions charged|all|1153|2341,12547|
|zero and signed collisions charged|safe p=2q+1|932|2447,159227|

These are first successful prefixes for the displayed *sufficient bound*, not minimal prime banks over all conceivable methods. The archive's 85 safe primes might suffice for another certificate, but do not pay this complete coefficient tower. The same bank can be tested using structured residue search; the unrestricted radius-two membership on it is still the missing step. No LRC claim.

## 3. First nonbinding contacts, exactly where the sharp shell ends

Weil's [first-positive-debt separator](https://github.com/eliottcassidy2000/each-problem/commit/6126edc44b62ed5f99d89c8fc6aac42379f828b3) separates A and G by thresholds 1/1568 versus 1/3360. For F3, the very last radius-two survivor, the interval list includes the same six isolated denominator-14 points as A/G, plus [29/70,209/504] and its reflection. Its strict mass is 1/1260, the widest positive interval is 1/2520, and its component count is eight. At p=2339, the interval endpoints after multiplying by p are 67831/70 and 488851/504, strictly between 969 and 970; reflection gives no integer either. Thus its nonzero real mass does not suffice to clear that particular grid. The half-debt register begins (−1/5040 multiplicity 2, 0 multiplicity 6, 1/7056 multiplicity 2). It separates F3 from both founders at zero volume itself, or from their contact multiplicities before a positive nonbinding wall. A−6+69 has six isolated points and six positive intervals of widths 2/5313 (twice), 1/3864 (four times); strict mass 19/10626, twelve components.

Three fresh archive connections:
* [S253 q-cusp finite-principal-part discipline](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44562-L44576): named finite exceptional addresses close an otherwise infinite tail; here exactly six thin integer candidates replace a blind prime scan.
* [S604 overlap-order calculus](https://github.com/eliottcassidy2000/math/commit/f0db6967227491e316dbf91815ffe44d12e0a136): the Helly cutoff versus a moment-only Vitali wall. One positive component can certify a prime but a width-only scalar may miss others; actual interval endpoints decide the finite exception.
* [S218 off-peak relation-lattice fiber](https://github.com/eliottcassidy2000/math/commit/578e5d67e29e7b8e59ae56422963e026e0216328): a mod-p relation is not an integral relation without a resource bound. The product of surviving primes exceeding a literal integer residual supplies that bound, and charging the discriminant handles coagulating residues.

Searches for defect cage in abstract-structures, numerology and translations returned no indexed hits. The cited archive connections and peer's exact debt formula are used as concrete mathematical distinctions rather than as proof of the unrestricted shell.

## 4. Replay — finite sharp cutoff
```python
from fractions import Fraction as F
from itertools import combinations
from math import lcm,ceil,floor
A=set(range(1,14));G=set(range(1,12))|{13,24}
def safeadd(L,v):
 # intervals as Fraction; only enumerate hits
 R=[]
 for a,b in L:
  for j in range(max(0,ceil(a*v-F(13,14))),min(v-1,floor(b*v-F(1,14)))+1):
   c=max(a,F(14*j+1,14*v));d=min(b,F(14*j+13,14*v))
   if c<=d:R.append((c,d))
 return R
def safe(C):
 L=[(F(0),F(1))]
 for v in sorted(C):L=safeadd(L,v)
 return L
def width(L):return max((b-a for a,b in L),default=F(0))
if __name__=='__main__':
 maxx=maxy=tot=0;tail=0;zeros=set();seen=set();start=0;low=2000;hits=[];checked=0;thin=0
 from math import isqrt
 primes=[p for p in range(low,5041) if all(p%d for d in range(2,isqrt(p)+1))]
 def finite(V,L):
  global checked,thin
  s=width(L)
  if not s or s*low>=1:return
  thin+=1
  for p in primes:
   if p*s>=1:break
   checked+=1
   if not any(ceil(p*a)<=floor(p*b) for a,b in L):
    hits.append((p,V));print('hit',p,V,flush=True)
 for B in (A,G):
  for D in combinations(sorted(B),2):
   C=B-set(D);L=safe(C);w=width(L);assert w>0
   H=floor(F(6,7)/w);HH=floor(F(4,7)/w)
   cut=ceil(8/w);start=max(start,cut);cnt=0;minw=F(1)
   # one small case
   for x in range(1,H+1):
    if x in C:continue
    Lx=safeadd(L,x);wx=width(Lx);assert wx>0,(C,x)
    Y=floor(F(2,7)/wx);maxy=max(maxy,Y);cut=max(cut,ceil(4/wx));start=max(start,ceil(4/wx))
    for y in range(1,Y+1):
     if y in C or y==x:continue
     V=tuple(sorted(C|{x,y}))
     if V in seen:continue
     seen.add(V);LV=safeadd(Lx,y);s=width(LV);finite(V,LV);cnt+=1
     if not s:zeros.add(V)
     else:cut=max(cut,ceil(1/s));minw=min(minw,s)
   # two big case, multiply all speeds by2
   C2={2*c for c in C};L2=safe(C2)
   for x,y in combinations(range(1,HH+1),2):
    if x in C2 or y in C2:continue
    V=tuple(sorted(C2|{x,y}))
    if V in seen:continue
    seen.add(V);LV=safeadd(safeadd(L2,x),y);s=width(LV);finite(V,LV);cnt+=1
    if not s:zeros.add(V)
    else:cut=max(cut,ceil(1/s));minw=min(minw,s)
   maxx=max(maxx,H);tot+=cnt;tail=max(tail,cut)
   print('core',max(B),D,w,H,HH,'count',cnt,'cut',cut,'min',minw,flush=True)
 print('summary',maxx,maxy,tot,tail,sorted(zeros),flush=True)

 print('finite:',start,thin,checked,len(hits),max(hits,default=None),flush=True)

```

Terminal output: 
```
summary 150 124 190829 5040 [(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13), (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 24), (2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26), (2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 26, 48)]
finite: 1743 6 1237 14 (2339, (2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 26, 72))
```

## 5. Replay — exact caging budget
```python
from math import prod,comb,isqrt
from fractions import Fraction as F
H=91**12//13
N=1000000
s=bytearray(b'\x01')*(N+1);s[:2]=b'\0\0'
for p in range(2,isqrt(N)+1):
 if s[p]:s[p*p::p]=b'\0'*((N-p*p)//p+1)
def E(V):
 e=[1]+[0]*13
 for v in V:
  for m in range(13,0,-1):e[m]+=v*v*e[m-1]
 return e
EF=[E(range(1,14)),E([*range(1,12),13,24])]
def ratio(e,m):
 r=F(e[m],e[1]**m)
 return r.numerator,r.denominator
def C(e,m):
 a,b=ratio(e,m)
 return max(a*13**m,b*comb(13,m))
a,b=ratio(EF[0],3);c,d=ratio(EF[1],3)
D=a*d-b*c
X=C(EF[0],3)*C(EF[1],3)*H**12
Y=max(C(e,m)*H**(2*m) for e in EF for m in range(2,14))
T=max(X,Y)
for safeonly in (False,True):
 P=[p for p in range(2340,N) if s[p] and (not safeonly or s[(p-1)//2]) and D%p and all(e[1]%p for e in EF)]
 k=0;q=1
 for p in P:
  if q*p>H:break
  q*=p;k+=1
 for collide in (False,True):
  acc=1
  for i,p in enumerate(P):
   acc*=p
   if i+1<=13*k:continue
   lower=acc//H**169 if collide else max(acc//H**13,prod(P[:i+1-13*k]))
   if lower>T:
    print(safeonly,collide,k,i+1,P[0],p)
    break
```

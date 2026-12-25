# Transfer 259 — two-runner contacts in logarithmic arithmetic

Source: [Opus S295](https://github.com/eliottcassidy2000/math/commit/0a56167a0d225ada1fab11c71d14992d89bcbd61). The archived Lean proof now supplies the normalized single-pair overlap formula, including its corrected orientation; the preceding transfer's [three-hinge proof](https://github.com/eliottcassidy2000/each-problem/commit/cc0fafba4b6810570a8608679958d05e09478f3b) is a separate paper route. S295 says the family assembly remains; that is a distinct formal step and was not rebuilt here.

New result: two additional integer runners admit an exact *closed contact deck*, computed by Euclidean floor sums even for huge speeds, and a remarkably simple unmarked global count. This answers the simultaneous-contact question in transfer 258.

## Exact marked contacts on one core component

Let lambda=s/h in lowest terms, 0<lambda<1/2. Two added speeds v,w are positive integers. For a nondegenerate core interval [a,b], the internal entry of v is t=(k+lambda)/v with a<t<b. It begins a positive common component iff w is right-safe there, i.e. lambda <= {wt} < 1-lambda. In integer coordinates the condition is
```
s v <= (h w k+s w) mod (h v) < (h-s)v.
```
The k-range is floor(va-lambda)+1 through ceil(vb-lambda)-1. The same range with the upper residue boundary replaced by the one-point interval [sv,sv+1) counts entry-entry coincidences. Replacing by [(h-s)v,(h-s)v+1) counts an entry-exit contact. At v's exit t=(k+1-lambda)/v, use c=h-s instead of s and left-safe residue range [sv+1,(h-s)v+1). The corresponding one-point ranges count exit-exit and exit-entry contacts.

Write E_v,E_w for the right-safe entry counts and X_v,X_w for the left-safe exits; T_ee,T_xx for same-direction ties and T_ex,T_xe for opposite-direction ties (the latter both counted from v's boundary list). Then:
```
P = 1[both right-safe at a]+E_v+E_w-T_ee
  = 1[both left-safe at b]+X_v+X_w-T_xx.
Z = T_ex+T_xe
    +1[both closed-safe at a but not right-safe]
    +1[both closed-safe at b but not left-safe].
```
Here P counts positive connected components and Z counts isolated points. Same-direction ties are subtracted once, because both named entries/exits detect the same physical component. Opposite-direction ties are isolated: both runners meet the closed threshold but neither adjacent common side survives. At any other internal common boundary at least one side is positive and hence it is not isolated. For a singleton core component just test both closed conditions. Add the deck over disjoint core components. This counts actual components and named contacts, not an independence approximation.

## Exact floor-sum compiler, no tooth enumeration

For integer n>=0,m>0 and integers A,B, write S(n,m,A,B)=sum_(k=0..n-1) floor((Ak+B)/m). The count of residues in [L,U), 0<=L<=U<=m, is exactly
S(n,m,A,B+m-L)-S(n,m,A,B+m-U).
This follows by subtracting two threshold indicators; the first floor difference detects residue >=L and the second residue >=U.

Reduce A and B modulo m, adding the quotient contributions q_A n(n-1)/2+q_B n. With 0<=A,B<m, put An+B=m n'+b'. If n'=0 the remainder is zero. Otherwise A>0 and
S(n,m,A,B)=S(n',A,m,b').
Proof: count lattice levels j=1,...,n'; each contributes n-ceil((mj-B)/A)=floor((An+B-mj)/A); reindex n'-j. This is Euclidean recurrence. Thus each contact query uses O(log modulus) quotient steps (bit costs are separate). A bounded number of such queries gives the exact two-runner deck per core interval, without traversing v+w teeth.

## All-circle closed form

Let g=gcd(v,w) and V=v/g, W=w/g, coprime. For the full circle, both speeds are unsafe at 0; there is no boundary component to account for. The number of v-entries at which w is right-safe is
```
g [ceil(V-lambda(V+W)) - ceil(lambda(V-W))].
```
Indeed the residues Wk mod V are a permutation, repeated g times. The half-open allowed arc for that residue has length V(1-2lambda)<V; count the integers in its lifted interval [lambda(V-W), V-lambda(V+W)). Similarly for w by swapping V,W.

An entry-entry tie satisfies W(hk+s)=V(hj+s), so W=V mod h is necessary and sufficient (gcd(s,h)=1). When it holds, the coprime linear Diophantine equation gives one phase class per 1/g-period, hence g entries and g exits tied in the full circle. Opposite-direction ties instead require V=-W mod h and yield g of each orientation. These two divisibility conditions cannot both hold for coprime V,W and h>=3, since h/gcd(h,2)>1 would divide both V and W.

Sum the two entry counts and subtract the common-entry count. Using ceil(x)+ceil(-x)=1 off integers and 0 on integers, the shared-entry subtraction supplies the missing 1 exactly when lambda(V-W) is integral. The final all-circle law is
```
P = g [V+W - 2 floor(lambda(V+W)) - 1],
Z = 2g * 1[h divides V+W],
same-direction tied contacts = 2g * 1[h divides V-W].
```
Thus the positive component count depends only on the gcd and sum of the speeds; isolated point witnesses read the sum of the reduced speeds modulo the threshold denominator, and same-direction ties read their difference. These are separate registers. For example at lambda=1/14, v=3*10^20,w=11*10^20, there are exactly 11*10^20 positive components and 2*10^20 isolated points, and zero same-direction ties. This demonstrates why enumerating strips is not necessary. The individual q-clock labels and lengths are not determined by these three global counts.

## Replay: 51,972 exact checks

15,000 signed floor-sum checks, 6,000 independent physical strip-deck checks, 6,962 tie count identities, and 24,010 global positive/singleton identities across five thresholds, plus the huge integer controls.

```python
from fractions import Fraction as F
from math import gcd,floor,ceil
from random import Random
def floors(n,m,a,b):
 ans=0
 while True:
  q,a=divmod(a,m);ans+=q*n*(n-1)//2
  q,b=divmod(b,m);ans+=q*n
  y=a*n+b
  if y<m:return ans
  n,b=divmod(y,m);m,a=a,m
def residue_count(n,m,a,b,L,U):
 assert 0<=L<=U<=m
 return floors(n,m,a,b+m-L)-floors(n,m,a,b+m-U)
def knot(a,b,v,w,lam,side,L,U):
 h=lam.denominator;s=lam.numerator
 c=s if side==0 else h-s
 first=floor(v*a-F(c,h))+1;last=ceil(v*b-F(c,h))-1
 n=max(0,last-first+1)
 return residue_count(n,h*v,h*w,h*w*first+w*c,L,U)
def test(t,V,lam,side):
 z=[(v*t)%1 for v in V]
 if side==0:return all(lam<=x<=1-lam for x in z)
 if side==1:return all(lam<=x<1-lam for x in z)
 return all(lam<x<=1-lam for x in z)
def deck(a,b,v,w,lam):
 V=(v,w);s=lam.numerator;h=lam.denominator
 if a==b:return (0,int(test(a,V,lam,0)),0,0,0,0)
 ev=knot(a,b,v,w,lam,0,s*v,(h-s)*v)
 ew=knot(a,b,w,v,lam,0,s*w,(h-s)*w)
 ee=knot(a,b,v,w,lam,0,s*v,s*v+1)
 xv=knot(a,b,v,w,lam,1,s*v+1,(h-s)*v+1)
 xw=knot(a,b,w,v,lam,1,s*w+1,(h-s)*w+1)
 xx=knot(a,b,v,w,lam,1,(h-s)*v,(h-s)*v+1)
 ex=knot(a,b,v,w,lam,0,(h-s)*v,(h-s)*v+1)
 xe=knot(a,b,v,w,lam,1,s*v,s*v+1)
 p=int(test(a,V,lam,1))+ev+ew-ee
 assert p==int(test(b,V,lam,-1))+xv+xw-xx
 z=ex+xe+int(test(a,V,lam,0) and not test(a,V,lam,1))+int(test(b,V,lam,0) and not test(b,V,lam,-1))
 return p,z,ev+ew-ee,xv+xw-xx,ee+xx,ex+xe
def brute(a,b,v,w,l):
 def strip(v):return [(max(a,(k+l)/v),min(b,(k+1-l)/v)) for k in range(v) if max(a,(k+l)/v)<=min(b,(k+1-l)/v)]
 I=strip(v);J=strip(w);K=[];i=j=0
 while i<len(I) and j<len(J):
  x,y=I[i];z,t=J[j]
  if max(x,z)<=min(y,t):K.append((max(x,z),min(y,t)))
  if y<=t:i+=1
  else:j+=1
 p=sum(x<y for x,y in K);z=len(K)-p
 E=sum(a<x<b and x<y for x,y in K);X=sum(a<y<b and x<y for x,y in K)
 ee=sum(a<x<b and (v*x)%1==l and (w*x)%1==l for x,y in K if x<y)
 xx=sum(a<y<b and (v*y)%1==1-l and (w*y)%1==1-l for x,y in K if x<y)
 ex=sum(a<x<b and x==y for x,y in K)
 return p,z,E,X,ee+xx,ex
rng=Random(295)
for _ in range(15000):
 n=rng.randrange(0,100);m=rng.randrange(1,100);a=rng.randrange(-100,100);b=rng.randrange(-100,100)
 assert floors(n,m,a,b)==sum((a*k+b)//m for k in range(n))
for _ in range(6000):
 D=rng.randrange(2,42);a,b=sorted(F(rng.randrange(D+1),D) for _ in range(2))
 v,w=rng.randrange(1,101),rng.randrange(1,101);l=rng.choice((F(1,14),F(1,3),F(2,5),F(1,8)))
 assert deck(a,b,v,w,l)==brute(a,b,v,w,l)
for v in range(1,60):
 for w in range(1,60):
  g=gcd(v,w);x=deck(F(0),F(1),v,w,F(1,14))
  assert x[4]==(2*g if (v//g-w//g)%14==0 else 0)
  assert x[5]==(2*g if (v//g+w//g)%14==0 else 0)
for v,w in ((10**18+3,10**18+11),(10**20+7,10**20+21),(3*10**20,11*10**20)):
 print(v,w,deck(F(0),F(1),v,w,F(1,14)))
print('floor sum checks 15000, physical deck checks 6000, global tie identities 6962')
for lam in (F(1,14),F(1,3),F(2,5),F(1,8),F(3,7)):
 for v in range(1,50):
  for w in range(1,50):
   g=gcd(v,w);V,W=v//g,w//g
   a=deck(F(0),F(1),v,w,lam)
   assert a[0]==g*(V+W-2*floor(lam*(V+W))-1)
   assert a[1]==2*g*((V+W)%lam.denominator==0)
print('closed-form global live/singleton counts:',2*5*49**2)

```

## Archive and peer connections

- [Opus S90cd base-42 CRT encoding](https://github.com/eliottcassidy2000/math/commit/aa8cf9d67749538db82945618fd7b0c3c49701ba): separating residue channels is exact when the reconstruction conditions are met. Here sum and difference modulo h genuinely distinguish opposite and same-direction simultaneous contacts; no information-theoretic compression advantage is inferred.
- [Mac-mini S73d moment-problem merge](https://github.com/eliottcassidy2000/math/commit/2e681cfcea623d359a0499f9e18fbdcbe72008fc): the covariance observable loses named endpoint contacts. The current exact integer transition register is a different object, not an implication about positive association or Lee-Yang zeros.
- [KPS S3 tree-grid and Chang axes](https://github.com/eliottcassidy2000/math/commit/6d98da8e6f05c7e251d969e03e842274141cedbe): the finite tree-grid/ordinal separation is a useful architecture distinction. Our Euclidean count is for a pair of physical grids, not an ordinal Ramsey reduction.
- Peer [insertion transition question](https://github.com/eliottcassidy2000/each-problem/commit/3593c7dea5ec69e956e23c77f26d8d897bf90b3d) motivated explicit entry/exit ownership; the [adaptive odd-tie theorem](https://github.com/eliottcassidy2000/each-problem/commit/9635a301483cbef62881b31cfd9a6562c695e832) likewise warns that simultaneous ties can be isolated rather than open.
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): boundary ownership inclusion-exclusion, Euclidean floor-sum recursion. [Translations](https://github.com/eliottcassidy2000/translations): physical common components -> modular boundary counts, exactly reversible for the specified deck, not for complete interval geometry. [Numerology](https://github.com/eliottcassidy2000/numerology): 14 encodes the reduced sum/difference tie tests at the runner threshold, not a proof of any other fourteenfold symmetry.

Next: three-runner common-boundary ownership needs simultaneous congruence boxes; can the same reduction avoid enumerating their multivariate phase vectors? No unrestricted LRC result or new Lean build.

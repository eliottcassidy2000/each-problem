# Transfer 694 — coprime upper double defects clear the first gap at every height

Source: [death-star S59b / THM-1256](https://github.com/eliottcassidy2000/math/commit/5b4ab97be70bba7a9b2f1231fb053a1770972221), renumbered [THM-1285](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/01-canon/theorems/THM-1285-N31-populated-D4-rung-and-Dgraded-gate.md). The source's single-far finite classification was superseded by [Transfer 693](https://github.com/eliottcassidy2000/each-problem/commit/858516784b9bf4ec102c67f43c8fdec8077d58ee), which proves the uniform single-replacement first-gap classification and the off-canonical species. S59b's remaining two-far species were only census-tested. We close a genuine infinite two-far sector, including the entire adjacent upper-pair omission stratum, with a stronger bound than the first-gap edge.

## Theorem

For N>=8, let N/2 < i<j<=N, gcd(i,j)=1, and x,y>N distinct. Set
```
V=([1,N] without i,j) union {x,y}.
```
Then **M(V)>=1/N**, strictly above the first-gap upper edge 2/(2N+1). This holds for arbitrarily large x,y, without any LRC assumption. The proof identifies a unique obstruction to a single local Farey-interval certificate and resolves it by a different named interval.

## 1. The deleted-center Farey gap

Write h=1/N. Because i,j>N/2, both reduced-denominator centers disappear completely in the order-N Farey chart: no retained multiple can supply their danger arcs. Since gcd(i,j)=1 and i+j>N, take consecutive fractions a/i < b/j with i b−j a=1 (solve j a≡−1 mod i). The entire closed interval J=[a/i,b/j] is safe at height h for every retained base speed. Indeed another reduced fraction k/v is at least 1/(iv) away from a/i and 1/(jv) away from b/j; its open danger radius h/v cannot cross either center because h<=1/i,1/j. There is no other center in J, by Farey adjacency. Its length is 1/(ij). Use normalized coordinate u=ij(t−a/i)∈[0,1].

Also at t=1/i and t=1/j all retained speeds are safe. If neither outsider is divisible by i, then t=1/i is already a complete h witness, and similarly for j. Thus a hypothetical M(V)<h must have at least one outsider covering each hole divisibility.

## 2. Distinct divisibility assignment always succeeds

Suppose i divides x and j divides y (swap the outsider names if needed), x=mi,y=nj. Since x,y>N, m,n>=2. On J the outsider norms are exactly
```
||alpha u||, ||beta(1-u)||,  alpha=m/j>=2/N, beta=n/i>=2/N.
```
We show a common h-safe phase exists for all alpha,beta, even unbounded.
- If both <=1, u=1/2 works.
- If alpha<=1<beta, the first safe interval [h/alpha,min(1,(1−h)/alpha)] has length at least 1/2−h>2h (N>=8). It cannot be swallowed by one open danger tooth of the second phase, of length 2h/beta<2h. The reverse case is symmetric.
- If both >1, each periodic danger comb covers at most 2h+2h(1−2h)/alpha <4h of [0,1], or the analogous beta quantity. To prove the bound, subtract mean 2h from the periodic indicator; the primitive over one period has oscillation 2h(1−2h)/alpha. Hence the integral over an interval of length1 differs from its mean by at most that oscillation. The union is strictly below 8h<=1. A common safe point exists.

This eliminates every matching of the two hole divisibilities to distinct outsiders, with no assumption about the two large speeds being independently distributed.

## 3. The only local obstruction is forced to one tiny algebraic pattern

If M(V)<h, the preceding cases leave only x divisible by both i and j, and y divisible by neither (otherwise assign the two holes distinctly). Coprimality implies x=ell ij for a positive integer ell. On J the first outsider's norm is ||ell u||. The second outsider has unwrapped phase eta+gamma u, gamma=y/(ij)>0.

Every closed x-safe interval [(r+h)/ell,(r+1−h)/ell], r=0,...,ell−1, would have to lie entirely inside some open y-danger tooth. Each has length (1−2h)/ell, so gamma(1−2h)/ell<2h. Between consecutive x-safe intervals the y-phase increment is gamma·2h/ell <4h²/(1−2h) <1−2h, since h<1/4. Two distinct y-danger teeth are separated by at least 1−2h; hence all ell x-safe intervals have to lie in the **same** y-danger tooth. Their combined span now gives
```
gamma(1−2h/ell)<2h, so y < 2ij/(N−2).
```
Importantly the endpoints u=0 and1 are safe for y, because y is not divisible by either hole. The phase therefore passes through one integer K, starting below it and ending above. Write its endpoint differences to K as −r/i and s/j, r,s positive integers. Subtracting gives the literal equation y=r j+s i.

If either r or s were at least 2, then y/(ij)>=1/min(i,j)+2/max(i,j)>=3/N, contradicting y/(ij)<2/(N−2) for N>=8. Hence r=s=1 and y=i+j.

On the first x-safe endpoint u=h/ell and the last 1−h/ell, the phase relative to K must be strictly in (−h,h). Their inequalities give
```
max(1/i−h,1/j−h) < (1/i+1/j)h/ell,
ell < (i+j)/(j(N−i)) < 2/(N−i).
```
Thus N−i=1 and ell=1. The only possible failure of the **local** J test is
```
i=N−1, j=N, x=N(N−1), y=2N−1.
```
This is an exact two-port obstruction, not a probabilistic screen. In fact this local gap misses height 1/N in the exceptional case; the global repair is a different primitive denominator chamber.

## 4. Resolve the exceptional family; a new exact two-tail spectrum

Put q=N−1>=7 and define D_q(v)={1,...,q−1,2q+1,v}, v>q+1 and v≠2q+1. Let s(q) be the least integer >=2 coprime to q (the least prime not dividing q).

For v not divisible by q, the exact clearance is 1/q: at time 1/q every norm is at least 1/q, and the first q−1 speeds alone have the pigeonhole upper bound 1/q. For v=qm, m>=2, we claim
```
M(D_q(qm)) = max{1/(q+1), m/(qm+s(q))}.
```

Here is the top-window proof, adapting and extending the [October Session 114 canonical spectrum](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/05-knowledge/results/session114_continuation_symmetry_20261030/lrc/GENERAL_CORE.md), whose extra speed was q+1, not 2q+1.

For the first q−1 speeds, consecutive Farey fractions A/b<B/d of order q−1 give the exact tent min(bt−A,B−dt). To see this, expand any integer numerator/speed pair in their determinant-one basis; the two integer coefficients cannot both be positive (denominator sum>=q) or both negative, hence the absolute distance is at least the smaller of the two tent lines. The tent peak is 1/(b+d). Above height r>1/(q+1) only tents with b+d=q can survive, centered at primitive p/q. Let w=p^{-1} mod q in [1,q−1]; the left and right owners have speeds w and q−w. Write epsilon=1/q−r. The safe core window is [p/q−epsilon/w,p/q+epsilon/(q−w)].

Now add 2q+1. At p/q its fractional phase is p/q. For p neither 1 nor q−1 both owners are >=2; its displacement is at most (2q+1)epsilon/2 <1/q. The central phase lies in [2/q,1−2/q], so there is no cut. At p=1 the left owner 1 is replaced by 2q+1: the raw phase at leftmost t=r is >(2−r), since (2q+1)r>2−1/(q+1)>2−r. At the rightmost point the raw phase is <=3−r. The latter linear inequality follows by checking r=1/q and r=1/(q+1), where it reduces to q²+2q<=q²(q−1), true for q>=3. Thus the new left endpoint is (2+r)/(2q+1)=1/q−epsilon/(2q+1), with no further cut. Reflect for p=q−1. The exact minimum directional binding owner on these windows is again **s(q)**: every unit owner occurs, with only owner1 replaced by 2q+1.

If v=qm the new tail is at zero at all primitive p/q. The side with owner w permits unwrapped extent qm epsilon/w=m(1−qr)/w. Thus a strict r>1/(q+1) is reachable iff r<=m/(qm+s(q)). If m>s(q), equality is above the floor, is feasible, and gives the exact maximum. For m<=s(q) no larger height exists. The coprime upper double-defect argument in sections 1–3 already establishes M>=1/(q+1) for these nonexceptional m (its only possibly failing m is q+1>s(q)). So the spectrum follows, and in particular the exceptional m=q+1 attains r=(q+1)/(q(q+1)+s(q))>1/(q+1). An explicit time is (p m+(p s−1)/q)/(q m+s), p inverse of s mod q, or its reflection. This completes the uniform bound for all coprime upper double defects.

Examples: at N=13, i=12,j=13, x=156,y=25, r=13/161; at N=31, the corresponding special set has r=31/937 (s(30)=7). Both are well above their first-gap edges. For any q>=7, m between 2 and s(q) realizes the new *upper* floor 1/(q+1), not the unrestricted conjectured floor 1/(q+2).

## 5. Replay and research connections

- Exact checks for both h=2/(2N+1) and the stronger h=1/N: all coprime upper-hole choices for 8<=N<=21, all distinct exterior values N+1..3N, extra common multiples ell ij and individually divisible packets, plus seeded random large-carrier cases through N=399. Each bank checked 195,567 instances. In both banks exactly 14 needed the special-case witness; the rest were solved at uncovered centers or on the central Farey gap. 798 additional full opposite-slope maxima calculations verify the D_q(v) spectrum through q=25 for multiples and nonmultiples. These are checks, not the basis of the unbounded theorem.
- [opus S314 signed-sawtooth localization](https://github.com/eliottcassidy2000/math/commit/11065889fa9e09829f2107bee4afca2bf3a15362): keep boundary error in each interval. Here a bounded oscillation gives an exact union estimate rather than guessed independent density.
- [KPS S20bu width and edge gap classification](https://github.com/eliottcassidy2000/math/commit/ad0d83d121ac3d5aca29fcc04b9b512dcff2b227): extreme combinatorics asks which physical boundary carries the obstruction; here two removed Farey centers expose one literal gap.
- [klein S217 spectral sampling / resonant killer](https://github.com/eliottcassidy2000/math/commit/335071ffb965a80847954589bd4c2081db1a1018): separating exceptional shared divisibility before evaluating a generic bound is exactly the present two-port split.
- [Gauss's prime divisible apex displacement](https://github.com/eliottcassidy2000/each-problem/commit/70b293f6b5740f4c5721fe9d0d52f7194545b6a1) keeps the actual direction of an uncovered unit class. Our analogous missing denominator is a full named Farey gap; the exceptional mediator i+j has to be paid by moving to a different chamber.

Searches for coprime cut / two omissions / Farey neighbor in the supporting repos returned no indexed matches; the above actual archive and peer material were consulted. **Remaining:** noncoprime upper defects have no adjacent removed centers, so the shared-gap argument does not apply there. Lower omitted speeds retain multiple-owner teeth and require a different reduction. Neither unrestricted first-gap emptiness nor general LRC is established.

## Exact replay

### r694.py

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,floor,ceil
from random import Random
from collections import Counter

def norm(x):return min(x%1,(-x)%1)
def bands(v,a,b,h):
 R=[]
 for j in range(floor(v*a)-1,ceil(v*b)+1):
  l=max(a,(j+h)/v);r=min(b,(j+1-h)/v)
  if l<=r:R.append((l,r))
 return R
def overlap(A,B):
 i=j=0
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j]
  if max(a,c)<=min(b,d):return (max(a,c)+min(b,d))/2
  if b<d:i+=1
  else:j+=1
def check(N,i,j,x,y,C):
 h=F(2,2*N+1)
 V=[v for v in range(1,N+1) if v not in (i,j)]+[x,y]
 if all(w%i for w in (x,y)):
  t=F(1,i);C['uncovered']+=1
 elif all(w%j for w in (x,y)):
  t=F(1,j);C['uncovered']+=1
 else:
  a=(-pow(j,-1,i))%i;b=(1+j*a)//i
  l=F(a,i);r=F(b,j)
  assert r-l==F(1,i*j)
  t=overlap(bands(x,l,r,h),bands(y,l,r,h))
  if t is None:
   assert (i,j)==(N-1,N) and {x,y}=={i*j,i+j},(N,i,j,x,y)
   C['special']+=1;t=h
  elif (x%i==0 and y%j==0) or (y%i==0 and x%j==0):
   C['distinct assignment']+=1
  else:
   C['common assignment']+=1
 assert min(norm(v*t) for v in V)>=h,(N,i,j,x,y,t)
 C['checked']+=1

C=Counter()
for N in range(8,22):
 for i,j in combinations(range(N//2+1,N+1),2):
  if gcd(i,j)!=1:continue
  for x,y in combinations(range(N+1,3*N+1),2):
   check(N,i,j,x,y,C)
  for l in range(1,5):
   for y in range(N+1,3*N+1):
    x=l*i*j
    if x!=y:check(N,i,j,x,y,C)
  for m in range(2,9):
   for n in range(2,9):
    x=m*i;y=n*j
    if x!=y:check(N,i,j,x,y,C)
 print(N,C,flush=True)
r=Random(694)
for _ in range(5000):
 N=r.randrange(8,400);i,j=sorted(r.sample(range(N//2+1,N+1),2))
 if gcd(i,j)!=1:continue
 if r.random()<.5:
  x=r.randrange(1,10)*i*j;y=r.randrange(N+1,10*N+1)
 else:
  x=r.randrange(2,20)*i;y=r.randrange(2,20)*j
 if x!=y:check(N,i,j,x,y,C)
print('TOTAL',C)
```

### r694strong.py

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd,floor,ceil
from random import Random
from collections import Counter

def norm(x):return min(x%1,(-x)%1)
def bands(v,a,b,h):
 R=[]
 for j in range(floor(v*a)-1,ceil(v*b)+1):
  l=max(a,(j+h)/v);r=min(b,(j+1-h)/v)
  if l<=r:R.append((l,r))
 return R
def overlap(A,B):
 i=j=0
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j]
  if max(a,c)<=min(b,d):return (max(a,c)+min(b,d))/2
  if b<d:i+=1
  else:j+=1
def check(N,i,j,x,y,C):
 h=F(1,N)
 V=[v for v in range(1,N+1) if v not in (i,j)]+[x,y]
 if all(w%i for w in (x,y)):
  t=F(1,i);C['uncovered']+=1
 elif all(w%j for w in (x,y)):
  t=F(1,j);C['uncovered']+=1
 else:
  a=(-pow(j,-1,i))%i;b=(1+j*a)//i
  l=F(a,i);r=F(b,j)
  assert r-l==F(1,i*j)
  t=overlap(bands(x,l,r,h),bands(y,l,r,h))
  if t is None:
   assert (i,j)==(N-1,N) and {x,y}=={i*j,i+j},(N,i,j,x,y)
   C['special']+=1; q=N-1;m=N;s=next(z for z in range(2,q) if gcd(z,q)==1);a=pow(s,-1,q);t=F(a*m+(a*s-1)//q,q*m+s)
  elif (x%i==0 and y%j==0) or (y%i==0 and x%j==0):
   C['distinct assignment']+=1
  else:
   C['common assignment']+=1
 assert min(norm(v*t) for v in V)>=h,(N,i,j,x,y,t)
 C['checked']+=1

C=Counter()
for N in range(8,22):
 for i,j in combinations(range(N//2+1,N+1),2):
  if gcd(i,j)!=1:continue
  for x,y in combinations(range(N+1,3*N+1),2):
   check(N,i,j,x,y,C)
  for l in range(1,5):
   for y in range(N+1,3*N+1):
    x=l*i*j
    if x!=y:check(N,i,j,x,y,C)
  for m in range(2,9):
   for n in range(2,9):
    x=m*i;y=n*j
    if x!=y:check(N,i,j,x,y,C)
 print(N,C,flush=True)
r=Random(694)
for _ in range(5000):
 N=r.randrange(8,400);i,j=sorted(r.sample(range(N//2+1,N+1),2))
 if gcd(i,j)!=1:continue
 if r.random()<.5:
  x=r.randrange(1,10)*i*j;y=r.randrange(N+1,10*N+1)
 else:
  x=r.randrange(2,20)*i;y=r.randrange(2,20)*j
 if x!=y:check(N,i,j,x,y,C)
print('TOTAL',C)
```

### r694spectrum.py

```python
from math import gcd
from fractions import Fraction as F
from itertools import combinations
def M(V):
 best=F(0)
 for q in {a+b for a,b in combinations(V,2)}:
  for p in range(1,q//2+1):
   if gcd(p,q)>1:continue
   cut=best.numerator*q//best.denominator
   for v in V:
    if min(v*p%q,-v*p%q)<=cut:break
   else:best=F(min(min(v*p%q,-v*p%q) for v in V),q)
 return best
c=0
for q in range(7,26):
 s=next(i for i in range(2,q) if gcd(q,i)==1)
 for v in list(range(q+2,3*q+1))+[q*m for m in range(4,16)]:
  if v==2*q+1:continue
  V=list(range(1,q))+[2*q+1,v]
  pred=F(1,q) if v%q else max(F(1,q+1),F(v//q,v+s))
  assert M(V)==pred,(q,v,pred,M(V))
  c+=1
print('exact spectrum comparisons',c)
```

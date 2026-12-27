# Transfer 693 — complete all-order single-replacement classification of the first gap

Source: [death-star S59 / THM-1255](https://github.com/eliottcassidy2000/math/commit/048fd945d6633c0cc9bcaa7f46851d579f6bb58a), as renumbered [THM-1284](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/01-canon/theorems/THM-1284-crossN-firstgap-band-and-singlefar-classification.md). Later [S59b / THM-1285](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/01-canon/theorems/THM-1285-N31-populated-D4-rung-and-Dgraded-gate.md) had already refuted the old N=31 band prediction and classified N<=31; S59c checked N=61. [October Session 114](https://github.com/eliottcassidy2000/math/blob/18dd82ea9ca6d001285c17fd663ad2b551c8ddc4/05-knowledge/results/session114_continuation_symmetry_20261030/lrc/GENERAL_CORE.md) proved the full canonical i=N−1 spectrum. We now remove the restriction that the defect is N−1. No open LRC theorem is used.

## The theorem

For N>=14 let 1<=i<=N and x>N be integers, V=[1,N] without i augmented by x, and h0=1/(N+1), H=2/(2N+1). Then
```
h0 < M(V) < H
```
if and only if
```
i > N/2,
x = m i, m integer >=2,
k = N-i,
s = min{q>k : gcd(q,i)=1},
s/(k+1) < m < 2s/(2k+1).
```
When this holds the exact maximum is **m/(mi+s)**.

For 6<=N<=13 the same classification holds by the archived finite theorem and independent exact replay below. In particular this classifies all single far replacements, at every N>=6, not merely the canonical subfamily. The first noncanonical defect occurs at N=212, i=210, x=840, giving M=4/851. At N=213, i=210, x=630 gives M=3/641. Both are strict members of their own first gaps. This does not characterize sets with multiple replacements or arbitrary speeds.

## 1. Exact local Farey intervals after deleting *any* named speed

Fix h∈(h0,H], so h<1/N. The open danger arcs around a reduced fraction p/q in the order-N Farey sequence have radius h/q, since the least speed realizing that center is q. Higher multiples only produce nested narrower arcs. After omission of i, the radius is unaltered except at centers with reduced denominator exactly i:
- if 2i<=N the smallest remaining multiple is 2i, hence radius h/(2i);
- if 2i>N the radius disappears.

No danger arc can cross a different reduced Farey center a/b, because their distance is at least 1/(bq), while h/q<1/(bq). Consequently on a gap between consecutive fractions p/q,r/d only the two endpoint arcs can cover a point. The elementary Farey neighbor identities q r−p d=1 and q+d>=N+1 give full-AP overlap since h(q+d)>1. Thus points safe for every retained speed occur only on gaps adjacent to a denominator-i center.

For i<=N/2 and a neighbor of denominator q the surviving **closed** interval has length
```
ell = 1/(iq)-h/(2i)-h/q
    = (1-h(i+q/2))/(iq).
```
At h=H it is strictly positive: q+2i<=2N. At either side of any center p/i the endpoint closest to the center is p/i±h/(2i); both endpoints are therefore safe for the base. For i=1 these are interpreted on the circle by reflection around 0.

For i>N/2 the two intervals meet across the deleted center; if its neighbors have denominators q_- and q_+, the full safe interval is
```
[p/i - (1/i-h)/q_- , p/i + (1/i-h)/q_+].
```
Both adjacent denominators lie in (N-i,N] and are coprime to i. Conversely every q in that interval coprime to i occurs as an adjacent denominator: choose p satisfying p q≡1 mod i (or its reflected sign), and the determinant-one pair with denominator sum>N is a Farey neighbor. For i=1 the only neighbor denominator is N. These descriptions are exact, not just lower bounds.

## 2. Small defects i<=N/2 are impossible below the upper first-gap edge

Suppose M(V)<H, with h=H. Then each full closed safe interval of the base lies in a single **open** danger tooth of x, whose length is 2H/x. For an interval with neighbor q the length from section 1 forces
```
x/i < 4q/(2N+1−2i−q).
```
Choose the smallest integer q>N−i coprime to i.

We need a short elementary coprime-gap bound. For i>=7 the largest cyclic gap between units mod i is at most i/2. For odd i, use the units ±1 and (i±1)/2; for i divisible by 4, use ±1 and i/2±1; for i≡2 mod4 with i>=10, use ±1 and i/2±2. In every case these named units alone have gaps at most i/2 (the largest central gap in the last case is 4). For i<=6 the maximum gap is at most 4 by inspection. Therefore for i>=7, q<=N-i/2, and
```
x/i < 4(N-i/2)/(N+1-3i/2)
    <= 12N/(N+4) < 12.
```
The middle expression increases with i for N>=14, with maximum at i=N/2. For i<=6, q<=N−i+4 and q<=N, so
```
x/i < 4N/(N−9) <= 56/5 < 12   (N>=14).
```

Now fix any primitive center p/i and its two closest safe endpoints p/i±H/(2i). Under multiplication by x, their two phases differ by 2delta, where delta=x/(i(2N+1)). Since x>N>=2i, delta>H. The bound x/i<12 gives delta<12/(2N+1)<1/2−H for every N>=14. Their circular separation is thus min(2delta,1−2delta)>2H. They cannot both belong to the open danger arc of length 2H. At least one is a literal H witness for all speeds, contradicting M(V)<H. This closes *all* small-defect cases without any finite-height assumption.

## 3. Large defects: one named least-neighbor denominator reads the entire first gap

Let i>N/2. At time 1/i, every retained base speed is at distance at least 1/i>H, since no retained speed is a multiple of i. If i does not divide x the new speed is also at distance at least 1/i. Thus below H necessarily x=mi, with m>=2.

For such x, the phase at every primitive p/i is exactly zero. On each side of its closed safe interval from section 1 the unwrapped x-phase ranges from zero to
```
m(1−ih)/q_side.
```
If this extent is >=h, continuity supplies a point with phase exactly ±h and all base speeds safe. If the extent is <h the entire side is unsafe. This holds regardless of how many times a longer phase would wrap. Taking the smallest available denominator s= min{q>N−i:gcd(q,i)=1} therefore gives the equivalence, for every h0<h<=H:
```
M(V) >= h   iff   m(1−ih)/s >= h
             iff   m/(mi+s) >= h.
```
Here s<=N because the i consecutive candidate denominators contain one complete residue system. Consequently the maximum lies strictly between h0 and H precisely when that rational number does, and equals it in that window. Eliminating i=N−k gives m(k+1)>s and m(2k+1)<2s, the claimed range. Equalities are explicitly excluded; outside the first gap we are not asserting this formula remains valid for the full spectrum.

## 4. Off-canonical rungs and arbitrarily deep defects

The October canonical result is the k=1 specialization, with s the least prime not dividing i. In its first gap the full multiplicity is the number of integers s/2<m<2s/3: for odd prime s>=5 it is floor((s+1)/6), and it is zero for s=2,3. In particular at N=211, i=210, there are TWO first-gap members, 6/1271 and 7/1481, not only the slack-one member.

For k=2 take i=210. The smallest integer >2 coprime to 210 is 11. Then 11/3<m<22/5 permits m=4, and N=212, x=840 gives 4/851 (witness 77/851). For k=3 the interval 11/4<m<22/7 permits m=3, and N=213, x=630 gives 3/641 (witness 58/641). The analogous N=422,423 cases use i=420, giving 4/1691 and 3/1271. The explicit formula scan through N=500 finds no noncanonical k>=2 before N=212, and only k=2,3 there through N=500. These are corroborated by independent enumeration, not fitted.

For **every fixed k>=1**, choose a prime s>(k+1)(2k+1), and i divisible by every smaller prime but not s, with i>k. Every integer in (k,s) has a prime factor less than s, so the least neighbor is exactly s. The open interval (s/(k+1), 2s/(2k+1)) has length s/((k+1)(2k+1))>1 and contains an integer m>=2. There are infinitely many choices of i (multiply the primorial by powers of any smaller prime). Hence every fixed defect distance k from the upper endpoint has infinitely many first-gap realizations, and arbitrarily many separate m values can occur for a fixed i if s is chosen sufficiently large. The original conjectural cross-order band and any universal restriction to the penultimate defect alone are false. No assertion about all unrestricted first-gap members follows.

## 5. Exact replay, source associations, and residual

The Farey compiler scans only lengths and literal tooth containment. For h=H, closed intervals must lie strictly in open danger teeth; for h=h0, to disprove M>h0 every **positive-length** base interval must lie in a closed danger tooth. Isolated h0 contacts do not witness strictness. For below-H candidates the code checks the opposite-slope pair sums directly to compute M. The theorem supplies the uniform classification; the finite tests are independent checks.

- N=6..160 and selected 211,241,421: 553,166 outlier candidates after absorption, all 13,738 defect rows; 31 first-gap members. 
- Extra orders 212,213,214,422,423: 145,573 candidates, all 1,484 defect rows; four noncanonical members, matching the formula. These scans require no assertion of a settled general LRC floor.
- Literal interval intersections against the Farey chart, every deletion and both thresholds for N=6..40: 1,610 exact comparisons, all matched.
- [mac-mini S7 Angle B](https://github.com/eliottcassidy2000/math/commit/20704eb6db9d47890ca1865064d0c8ed5d336aed): symbolic Farey/cutting sequences retain neighboring contacts; the named denominator, not just its density, is decisive here.
- [opus S69 Gerbicz nice-pair gates](https://github.com/eliottcassidy2000/math/commit/a3cac9ae22056e8c667ed1a8e74e9aa456e59520): normalization matters for a sharp onset, just as missing a different denominator i changes the unit gate.
- [kind-pasteur S1 projection-defect layers](https://github.com/eliottcassidy2000/math/commit/2118a7a61959643d46c4fee9b11f6e527ea6cc97): a defect in the projected chart must be priced in the literal carrier; here deleting i either halves its radius or erases the center.
- [Gauss's exact owner bank](https://github.com/eliottcassidy2000/each-problem/commit/28111739351c2f7b4f34abdd05921967ce545cac) motivated retaining the actual directional binding pair. The q-side neighbor above determines the active pair (s,x) by construction rather than a brute rational scan.

Searches for Farey interval / 851 / single far in abstract-structures, numerology and translations gave no indexed hits; actual archive and peer sources above were consulted. This closes the original single-far class, not the multi-far species, unrestricted gap emptiness, or LRC.

## Exact replay scripts

### r693.py

```python
from fractions import Fraction as F
from math import floor,gcd
from collections import defaultdict,Counter
import sys

def farey(N):
 a,b,c,d=0,1,1,N
 out=[(a,b)]
 while c<=N:
  out.append((c,d));k=(N+b)//d
  a,b,c,d=c,d,k*c-a,k*d-b
 return out

def intervals(N,seq,h):
 out=[[] for i in range(N+1)]
 # finish around each retained center with changed radius
 for (p,b),(q,d) in zip(seq,seq[1:]):
  if 2*b<=N:
   x=F(p,b)+h/(2*b);y=F(q,d)-h/d
   if x<y:out[b].append((x,y))
  if 2*d<=N:
   x=F(p,b)+h/b;y=F(q,d)-h/(2*d)
   if x<y:out[d].append((x,y))
 for (p,b),(q,d),(r,e) in zip(seq,seq[1:],seq[2:]):
  if 2*d>N:
   x=F(p,b)+h/b;y=F(r,e)-h/e
   assert x<y
   out[d].append((x,y))
 # sort longest first, retain just reflected half through canonical choice
 return [sorted({min((a,b),(1-b,1-a)) for a,b in S}, key=lambda z:z[0]-z[1]) for S in out]

def prep(S):return [(a.numerator,a.denominator,b.numerator,b.denominator) for a,b in S]
def covers(S,h,x,strict):
 p,q=h.numerator,h.denominator
 for a,b,c,d in S:
  k=(x*a*q+p*b)//(b*q)
  u=x*a*q-(k*q-p)*b;v=(k*q+p)*d-x*c*q
  if (min(u,v)<=0 if strict else min(u,v)<0):return False
 return True
def exact(N,i,x):
 V=[v for v in range(1,N+1) if v!=i]+[x]
 # every interior first-gap peak at opposite slope crossing
 qs={a+b for j,a in enumerate(V) for b in V[j+1:]}
 low=F(1,N+1); best=low
 for q in qs:
  for p in range(1,q//2+1):
   if gcd(p,q)>1:continue
   val= (best.numerator*q)//best.denominator
   for v in V:
    r=v*p%q
    if min(r,q-r)<=val:break
   else:best=max(best,F(min(min(v*p%q,-v*p%q) for v in V),q))
 return best

C=Counter();members=[];MX=(0,None)
for N in list(range(6,int(sys.argv[1])+1))+([211,241,421] if int(sys.argv[1])<211 else []):
 seq=farey(N);h0=F(1,N+1);h=F(2,2*N+1)
 L=intervals(N,seq,h0);H=intervals(N,seq,h)
 hits=[]
 for i in range(1,N+1):
  assert H[i],(N,i)
  W=floor(2*h/(H[i][0][1]-H[i][0][0]))
  MX=max(MX,(W,(N,i)))
  C['defects']+=1
  P,Q=prep(H[i]),prep(L[i])
  for x in range(N+1,W+1):
   C['candidates']+=1
   if not covers(P,h,x,True):continue
   C['below upper']+=1
   if covers(Q,h0,x,False):continue
   val=exact(N,i,x)
   assert h0<val<h,(N,i,x,val)
   hits.append((i,x,val));members.append((N,i,x,val))
 if hits:print('HITS',N,hits,flush=True)
 if N%20==0 or N>200:print('PROGRESS',N,C,'max',MX,flush=True)
print('TOTAL',C,'max',MX,'members',members,flush=True)
```

### r693special.py

```python
from fractions import Fraction as F
from math import floor,gcd
from collections import defaultdict,Counter
import sys

def farey(N):
 a,b,c,d=0,1,1,N
 out=[(a,b)]
 while c<=N:
  out.append((c,d));k=(N+b)//d
  a,b,c,d=c,d,k*c-a,k*d-b
 return out

def intervals(N,seq,h):
 out=[[] for i in range(N+1)]
 # finish around each retained center with changed radius
 for (p,b),(q,d) in zip(seq,seq[1:]):
  if 2*b<=N:
   x=F(p,b)+h/(2*b);y=F(q,d)-h/d
   if x<y:out[b].append((x,y))
  if 2*d<=N:
   x=F(p,b)+h/b;y=F(q,d)-h/(2*d)
   if x<y:out[d].append((x,y))
 for (p,b),(q,d),(r,e) in zip(seq,seq[1:],seq[2:]):
  if 2*d>N:
   x=F(p,b)+h/b;y=F(r,e)-h/e
   assert x<y
   out[d].append((x,y))
 # sort longest first, retain just reflected half through canonical choice
 return [sorted({min((a,b),(1-b,1-a)) for a,b in S}, key=lambda z:z[0]-z[1]) for S in out]

def prep(S):return [(a.numerator,a.denominator,b.numerator,b.denominator) for a,b in S]
def covers(S,h,x,strict):
 p,q=h.numerator,h.denominator
 for a,b,c,d in S:
  k=(x*a*q+p*b)//(b*q)
  u=x*a*q-(k*q-p)*b;v=(k*q+p)*d-x*c*q
  if (min(u,v)<=0 if strict else min(u,v)<0):return False
 return True
def exact(N,i,x):
 V=[v for v in range(1,N+1) if v!=i]+[x]
 # every interior first-gap peak at opposite slope crossing
 qs={a+b for j,a in enumerate(V) for b in V[j+1:]}
 low=F(1,N+1); best=low
 for q in qs:
  for p in range(1,q//2+1):
   if gcd(p,q)>1:continue
   val= (best.numerator*q)//best.denominator
   for v in V:
    r=v*p%q
    if min(r,q-r)<=val:break
   else:best=max(best,F(min(min(v*p%q,-v*p%q) for v in V),q))
 return best

C=Counter();members=[];MX=(0,None)
for N in (212,213,214,422,423):
 seq=farey(N);h0=F(1,N+1);h=F(2,2*N+1)
 L=intervals(N,seq,h0);H=intervals(N,seq,h)
 hits=[]
 for i in range(1,N+1):
  assert H[i],(N,i)
  W=floor(2*h/(H[i][0][1]-H[i][0][0]))
  MX=max(MX,(W,(N,i)))
  C['defects']+=1
  P,Q=prep(H[i]),prep(L[i])
  for x in range(N+1,W+1):
   C['candidates']+=1
   if not covers(P,h,x,True):continue
   C['below upper']+=1
   if covers(Q,h0,x,False):continue
   val=exact(N,i,x)
   assert h0<val<h,(N,i,x,val)
   hits.append((i,x,val));members.append((N,i,x,val))
 pred=[]
 for i in range(N//2+1,N+1):
  k=N-i;s=next(q for q in range(k+1,N+1) if gcd(q,i)==1)
  for m in range(max(2,s//(k+1)+1), (2*s-1)//(2*k+1)+1):
   pred.append((i,m*i,F(m,m*i+s)))
 assert hits==pred,(N,hits,pred)
 if hits:print('HITS',N,hits,flush=True)
 if N%20==0 or N>200:print('PROGRESS',N,C,'max',MX,flush=True)
print('TOTAL',C,'max',MX,'members',members,flush=True)
```

### r693cross.py

```python
# Import definitions without running main.
exec(open('r693.py').read().split('C=Counter();members=[]')[0])
def inter(A,B):
 out=[];i=j=0
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j]
  if max(a,c)<min(b,d):out.append((max(a,c),min(b,d)))
  if b<=d:i+=1
  else:j+=1
 return out
checks=0
for N in range(6,41):
 seq=farey(N)
 for h in (F(1,N+1),F(2,2*N+1)):
  I=intervals(N,seq,h)
  for i in range(1,N+1):
   P=[(F(0),F(1))]
   for v in range(1,N+1):
    if v==i:continue
    P=inter(P,[(F(j,v)+h/v,F(j+1,v)-h/v) for j in range(v)])
   assert set(I[i])=={min((a,b),(1-b,1-a)) for a,b in P},(N,i,h)
   checks+=1
print('literal intersection comparison',checks)
```

### Formula-only scan through N=500

```python
from math import gcd
from fractions import Fraction as F
from collections import defaultdict
D=defaultdict(list)
for N in range(6,501):
 for i in range(N//2+1,N+1):
  k=N-i;s=next(q for q in range(k+1,N+1) if gcd(q,i)==1)
  for m in range(max(2,s//(k+1)+1),(2*s-1)//(2*k+1)+1):
   D[k].append((N,i,s,m,F(m,m*i+s)))
print({k:(len(v),v[:6]) for k,v in D.items()})
```

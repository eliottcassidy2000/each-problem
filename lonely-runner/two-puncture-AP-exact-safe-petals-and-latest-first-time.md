# Two punctures: exact marked safe corridors and the unique latest first-time family

Transfer of [Oracle S582o](https://github.com/eliottcassidy2000/math/commit/bf36046ebab3a8b9bcd517cb378677ecf2366c71), whose bounded-ratio first-passage interval is correct, but empirical constant-first-window idea has been refuted in the [exact one-puncture theorem](https://github.com/eliottcassidy2000/each-problem/commit/e30259dd58ac46c5793cfdd40d500b9d7d0942f2). Here we extend the literal corridor formula to **any two deleted speeds** and prove the unique latest first-safe time over the enlarged finite family.

For n≥3, choose distinct holes H={i,j}⊂[1,n+1], V=[1,n+1]\\H (n−1 runners), threshold δ=1/n. For every d∈H and reduced fraction a/d modulo one (include 0/1), use both signs s≥0. At the time a/d+ε s, ε=±1, define r_v=(ε av mod d) for v∈V. Put
L = max(0, max_{v∈V}(δ−r_v/d)/v),
U = min(1/(nd), min_{v∈V}(1−δ−r_v/d)/v).
Retain the closed interval from a/d+ε L to a/d+ε U if L≤U, interpreted modulo one.

**Theorem:** the union of these literal petals is exactly the full safe time set at threshold1/n. It can be computed with O(n[φ(i)+φ(j)]) rational arithmetic before sorting/merging, without scanning the common lcm or all speed event endpoints. In particular the total number of candidate intervals before wrapping is at most 2[φ(i)+φ(j)].

**Proof.** The full interval [1,n+1] cannot clear1/n: n+2 equally generated points 0,t,...,(n+1)t force a pair distance ≤1/(n+2), with difference speed inside [1,n+1]. Hence some missing h has ||ht||<1/n at any safe t. Write t=a'/h+εs with 0≤s<1/(nh), and reduce the center fraction to a/d. If d is retained, ||dt||≤ds<1/n, contradiction. Thus d∈H and s<1/(nd). Reflect the whole circle if ε=−1, so each candidate phase is r_v/d+vs. This quantity is nonnegative and below
(d−1)/d + (n+1)/(nd)=1+1/(nd).
If it wraps past 1, the fractional part is <1/(nd)≤1/n, impossible for a safe time. It must therefore belong to the literal interval [δ,1−δ]. Intersecting those affine inequalities and s≥0 gives precisely [L,U] (possibly allowing the boundary s=1/(nd)). Every such retained closed interval really is safe by the literal nonwrapped inequalities, even at that boundary; the strict localization already covers every true safe point. Hence equality of sets.

This is an exact finite compiler in the double-hole family. It retains all actual endpoints, not just zero/nonzero or an indicator of near a center.

## Unique latest first-safe time

Among all pairs H, the latest earliest safe time is uniquely attained at H={2,n+1}, i.e. the previous puncture-2 family [1,n]\\{2}. Its first time is
t₀ = 1/2 − (n−2)/(2 n o), with o the largest odd ≤n.

For H containing n+1 this follows from the earlier exact one-puncture theorem. Suppose both holes lie in [1,n]. For H={1,2}, the bounded-ratio first interval yields t=1/(3n) safe. Otherwise let d=max H≥3. We explicitly produce a safe time no later than 1/d+1/(2dn), which is ≤1/3+1/(6n), strictly below the displayed puncture-2 maximum for n≥4:
* If there are no retained multiples of d, the center 1/d itself is safe because d≤n.
* If 2d≤n−1, take t=1/d+1/(2dn). Retained multiples of d are ≥2d and have phase between1/n and (n+1)/(2dn)≤1/2. Nonmultiples have residue at least1/d, and their phase is at most 1−1/d+(n+1)/(2dn)≤1−1/n.
* If n=2d, the same positive perturbation works. The largest retained v of residue d−1 mod d is at most 2d−1=n−1 (not n+1), so it cannot overshoot the right safe endpoint. Every other residue is at most d−2 and has more room. Multiples are safe as above.
* If n=2d−1, take t=1/d−1/(2dn). After reflecting, the tight residue is original v≡1 mod d, whose largest possible v is d+1≤2d−2 since d≥3. Thus its right endpoint constraint is satisfied; all other nonzero residues have at least one additional 1/d of room. Multiples again safe. These cases exhaust 2d≤n+1.
For n=3, direct substitution of the six hole pairs in the interval formula yields largest 4/9 only at {2,4}.

For n≥4, the puncture-2 time is strictly greater than1/2−1/(2n)≥1/3+1/(6n), proving uniqueness. This result concerns only the double-punctured AP family, NOT all speed sets; it also shows that adding a second small hole does not create a later-first configuration within that family.

## Exact replay

Intersected the actual closed good intervals [(nk+1)/(nv),(n(k+1)−1)/(nv)] for every retained speed v, and compared the complete merged endpoints with the prediction for every hole pair with n=3,...,30. **4,956 configurations, 83,270 actual components, zero endpoint discrepancies.** For n=3..20, independently found a unique latest-first pair {2,n+1}, agreeing with the proof. No approximate grid needed.

```python
from fractions import Fraction as F
from itertools import combinations
from math import gcd
def intersect(A,B):
 i=j=0;out=[]
 while i<len(A) and j<len(B):
  a,b=A[i];c,d=B[j]
  if max(a,c)<=min(b,d):out.append((max(a,c),min(b,d)))
  if b<d:i+=1
  elif d<b:j+=1
  else:i+=1;j+=1
 return out
def union(A):
 out=[]
 for a,b in sorted(A):
  if out and a<=out[-1][1]:out[-1]=(out[-1][0],max(b,out[-1][1]))
  else:out.append((a,b))
 return out
def actual(n,V):
 A=[(F(0),F(1))]
 for v in V:A=intersect(A,[(F(n*k+1,n*v),F(n*(k+1)-1,n*v)) for k in range(v)])
 return A
def predicted(n,H):
 V=[v for v in range(1,n+2) if v not in H];out=[]
 for d in H:
  for a in range(d):
   if gcd(a,d)!=1:continue
   c=F(a,d);cap=F(1,n*d)
   for sign in (-1,1):
    r=[(sign*a*v)%d for v in V]
    lo=max([F(0)]+[(F(1,n)-F(z,d))/v for z,v in zip(r,V)])
    hi=min([cap]+[(F(n-1,n)-F(z,d))/v for z,v in zip(r,V)])
    if lo>hi:continue
    # allowing cap as closed is safe: the literal nonwrapped affine inequalities verify all
    u,w=sorted([c+sign*lo,c+sign*hi])
    if u<0:u+=1;w+=1
    if u>1:u-=1;w-=1
    if w>1:out.extend([(u,F(1)),(F(0),w-1)])
    else:out.append((u,w))
 return union(out)
nchk=cnt=0
for n in range(3,31):
 for H in combinations(range(1,n+2),2):
  V=[v for v in range(1,n+2) if v not in H]
  a,b=actual(n,V),predicted(n,H)
  assert a==b,(n,H,a,b)
  nchk+=1;cnt+=len(a)
print(nchk,cnt)

```
Three archive lenses: [longest-AP confound versus Fourier correlation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16824-L16830) motivates literal interval structure; [cyclotomic stability sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42110-L42116) distinguishes an unverified proxy from the actual sign-preserving marked center; [projection-defect computation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60511-L60517) shows how a missing row can require a separate witness, here exactly the deleted denominators. Compare the peer's [relative-gap affine cell compiler](https://github.com/eliottcassidy2000/each-problem/commit/924151c0d2a5aaca735e0f79be4dbebe3dd3df7c), which also retains a literal intersection after eliminating common phase. No unrestricted Lonely Runner result.

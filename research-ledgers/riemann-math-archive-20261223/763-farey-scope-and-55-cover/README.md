# Transfer 763 — the exact Farey scope of THM-1291, and 4/55 excluded through height 80

Source [opus S404 / THM-1291](https://github.com/eliottcassidy2000/math/commit/f001cfe1dc4e3eb8bf2ac159b6274aa72539705c) corrects its previous unconditional continued-fraction law by assuming that the first positive integer with distance at most M is itself a speed. Our [strict interior 3/40 counterexample in transfer 762](https://github.com/eliottcassidy2000/each-problem/commit/7d76796d145630b7559c7fc25d8aa9cfd8c175a5) pinpoints a genuine failure of that assumption (u*=6 is absent); it does not contradict the corrected theorem. Below we classify its scope exactly in the near-floor band for every n, then use a signed hitting-set cover to extend the concrete 4/55 obstruction without assuming that scope.

## 1. Exact Farey classification of the corrected hypothesis

Let n≥2, 1/(n+1)<rho<1/n. For a time t modulo1 put

    u*(t) = min{u≥1: ||ut||≤rho}.

The AP pigeonhole bound gives u*≤n. A speed set of maximum rho at t satisfies the corrected hypothesis H of S404 precisely when u* is a speed. In that case ||u*t||=rho because every actual speed satisfies at least rho at the maximizer.

**Theorem.** The times t for which the first-hit u* satisfies equality (whether or not a physical speed set exists) are classified by the Farey sequence of order n. Take any adjacent fractions a/u < b/v with u<v; choose

    t=a/u+rho/u,

and include its reflection 1−t. These are all such times, without duplicates in the full circle. At every one,

    ||ut||=rho,
    ||vt||=(1−v rho)/u<rho,
    all other w∈{1,...,n} satisfy ||wt||>rho.

In particular every such candidate has a unique compulsory absent small speed v>n/2, with u+v>n. There are exactly (Σ_{j=1}^n φ(j))/2 candidates modulo reflection; the underlying denominator pairs are independent of rho throughout the entire open band.

Proof. Suppose u*=u and ||ut||=rho. Reflect t if necessary so that ut=a+rho. The fraction a/u is reduced; a common factor g>1 would give positive integer u/g<u with distance ≤rho/g, contradiction. Let b/v be its right Farey neighbor of order n. Because rho<1/n≤1/v, the chosen time is inside the Farey cell (its length is 1/(uv)). The two endpoint distances are rho and epsilon=(1−v rho)/u, respectively. Since u+v≥n+1 and rho>1/(n+1), epsilon<rho. Thus u<v is necessary. This also ensures v>n/2, so no distinct positive multiple of v can occur among [1,n].

The two endpoint integer vectors form a unimodular basis. Express any other integer numerator/denominator (h,w) with w≤n as x(a,u)+y(b,v). Since no fraction of such height lies inside the cell, for h/w at or to its left we have x≥1,y≤0. Consequently wt−h=x rho−y epsilon≥rho, with equality only at x=1,y=0 (the actual u). For h/w at or to the right, x≤0,y≥1, so h−wt=−x rho+y epsilon. If x<0 this is >rho. If x=0 then w is a positive multiple of v, necessarily just v. These cases exhaust all integers h, hence prove the exact marked assertions, including the converse when u<v.

Farey reflection exchanges adjacent cells with increasing and decreasing denominator order. At n≥2 these denominators are never equal. Hence exactly half the Σ φ(j) cells have u<v. Their rightward shifts are different: disjoint cell interiors distinguish cells, and each reflection is a leftward shift in the reflected denominator-decreasing cell. None is a fixed point at 1/2. This proves the count. Equivalently the denominator count is Σ_{n/2<v≤n} #{1≤u<v : u+v>n, gcd(u,v)=1}. □

This gives an exact repair of the historical CF scope, not a way of inferring H from a global maximum. Transfer 762's 13-speed example has u*=6 with ||6·7/40||=2/40<rho=3/40, so is outside this equality chart. Moreover setting the *clearance fraction* in a continued-fraction table does not set the maximizing time; the explicit t-table below is the correct one.

## 2. Complete 4/55 scope table (all heights, under H)

For n=13, rho=4/55, the theorem gives exactly 29 times in (0,1/2). Below each entry is (maximizing time candidate, required positive speed u, unique forbidden small speed v):

```
4/55 1 13
17/220 12 13
51/605 11 12
51/550 10 11
17/165 9 10
51/440 8 9
51/385 7 8
59/385 7 13
17/110 6 13
59/330 6 11
51/275 5 11
59/275 5 9
38/165 9 13
51/220 4 13
59/220 4 11
106/385 7 11
114/385 7 10
169/550 10 13
17/55 3 13
59/165 3 11
161/440 8 11
169/440 8 13
106/275 5 13
114/275 5 12
23/55 7 12
169/385 7 9
224/495 9 11
279/605 11 13
51/110 2 13
```

The denominator q of each time divides 55u, because t=(55a±4)/(55u), and is a multiple of55 (as M=4/55). At a true global maximum below1/2 an opposite active leg is necessary. Its speed w satisfies w≡−u mod q, so w≥q−u. In particular for max speed≤103 only the three table entries 4/55,17/55,23/55 can possibly arise under H; the next denominator-110 candidate requires a partner of speed104. The table therefore gives an all-height finite phase chart but not a finite bound on arbitrary physical lifts.

The theorem and table make a precise positive use of the original conditional CF law: it is the first-hit equality, not a generic pinched slope. The unique forbidden small speed is a literal missing duty, always larger than n/2.

## 3. A fully exact cover certificate: no 13-speed V of max ≤80 has M=4/55, even without H

We now use neither H nor any prior near-floor classification. Suppose a 13-element positive integer set has M=4/55 and largest speed at most H0. At a maximizing time t=a/q reduced, the upper envelope is pinched: a positive and a negative distance slope are both active. If their speed names are v,w, opposite phase residues imply q divides v+w, so q≤2H0 and 55 divides q. Reflection lets 1≤a≤q/2.

For each such candidate t, define the eligible universe U={v∈[1,H0]: ||v t||≥4/55}. Include both phase sign constraints, requiring selection of at least one eligible v for each of the two equalities +4/55 and −4/55. For every time b/d with 1≤b≤d/2, gcd(b,d)=1, 2≤d≤2H0, add a constraint requiring selection of at least one v with ||v b/d||≤4/55. All comparisons are integer (55 times the residue compared to 4d). A board with maximum exactly4/55 must satisfy every constraint. Conversely we need not assume that grid coverage alone implies a continuous maximum.

Each constraint is a bitmask on U. Drop duplicates and supersets of already retained smaller masks. The following exact hitting-set recursion proves that **no subset of at most 13 names hits every mask** for each candidate.

- State: uncovered mask family, available columns, remaining count k.
- Reject if a constraint has no available owner.
- A disjoint family of k+1 uncovered constraints requires k+1 distinct names; this is an exact pruning rule.
- The sum of the k largest current column coverage counts bounds the number of coverable constraints even with perfect disjointness. Reject if that sum is smaller than the uncovered count.
- Otherwise branch on the uncovered constraint with fewest available owners. Partition all possible solutions by the first selected owner in a fixed ordering, excluding the prior candidates and removing all constraints hit by that owner.

Every pruning rule is an integer implication, not a floating LP result. Branching is exhaustive and memoization affects only runtime.

At H0=80, q=55 or110 and there are 20 primitive half-times for each, 40 charts total. All are infeasible with budget13, after **858,879** exact recursive states. Thus no primitive or nonprimitive 13-speed set of max≤80 attains 4/55. The proof also excludes any scaled-up board within that height, without assuming a particular active determinant or prefix.

## 4. Under the corrected H, the bound extends to height103

At H0=103 only the three t candidates in §2 remain under H. Require the actual u speed additionally. Strengthen each grid constraint into two sign obligations: at any grid time either some v is strictly below rho, or both +rho and −rho occur. This is necessary for a true continuous maximum exactly rho, since an equality with only one sign admits a strict local improvement. Masks are therefore the strict-blocker set joined to the corresponding signed equality set, one mask per sign.

All three candidate charts are infeasible after **464,676** exact recursive states:

| t | physical u | states |
|---|---:|---:|
| 4/55 | 1 | 130616 |
| 17/55 | 3 | 132796 |
| 23/55 | 7 | 201264 |

Combined: 1,323,555 exact states. This is a conditional scope-height exclusion and a separate unconditional height80 exclusion. The proof does not extrapolate to arbitrary height or settle whether 4/55 is attained. The fixed signed-grid false positive of transfer 756 explains why an unrestricted all-height conclusion cannot follow solely from any finitely bounded modular grid.

## 5. Cross-archive and fleet connections

Three archive lenses:
- [Rooted Farey deletion cycle-type law](https://github.com/eliottcassidy2000/math/commit/8bf31157298c28a7cce4999d4f913ee78b71bcbf94) keeps the deleted arc's named neighboring denominators; here the unique missing speed is literally the opposite Farey endpoint.
- [Disjoint-packing defect and Walsh torsion](https://github.com/eliottcassidy2000/math/commit/523fedb9a5d877ca444977c72a5bb1ee78be9cf5) retains physical disjointness; our packing prune is on named blocker constraints, not aggregate cover mass.
- [Duty quantization and Hamming-one flip spectrum](https://github.com/eliottcassidy2000/math/commit/26eaef0a78857ce72c4d7fac302a5575c5d2f4ea) is the contemporaneous ID-collision session and records the single-far obstruction. The new finite certificate does not require a single far speed.

Supporting [abstract-structures Farey deletion barcode](https://github.com/eliottcassidy2000/abstract-structures/commit/7a822f5a1be4acc1e7d3b41c30293e52260c84ab) keeps each private arc; [numerology 55/56/57 inverse](https://github.com/eliottcassidy2000/numerology/commit/90182faf9c31f4e9c3abd4460a9d963411b64279) gives a separate full-grid witness at 32/55, reflected to23/55, now one of our exact H phase charts; [translations Farey pair incidence](https://github.com/eliottcassidy2000/translations/commit/3cdcb7cf25eccf3039077087e5075028668dab43) distinguishes a reversible local pair address from global physical realization. The peer's [weighted live-dual phase certificate](https://github.com/eliottcassidy2000/each-problem/commit/2707b2df94fbff02ebfc9d505d00f44984593bab) keeps named active constraints rather than a full-mass summary. Our cover certificate likewise charges only literal owner names, not a uniform assumption about phases.

## 6. Exact executable replay

The following standalone Python code first replays the general Farey chart on n=2..50 (6,726 entries), then the 40 unconditional and three conditional signed charts. The recursive state totals depend on the specified deterministic ordering; they include cache misses. Runtime can be about a minute or two. No external solver or dependency needed.

```python
from fractions import Fraction as F
from math import gcd
from collections import Counter

def norm(x):
 x%=1;return min(x,1-x)

def table(n,rho):
 T={}
 for u in range(1,n+1):
  for j in range(u+1):
   for sig in (-1,1):
    t=(j+sig*rho)/u
    if not 0<t<=F(1,2):continue
    if all(norm(i*t)>rho for i in range(1,u)):
     bad=[i for i in range(1,n+1) if norm(i*t)<rho]
     eq=[i for i in range(1,n+1) if norm(i*t)==rho]
     assert eq==[u] and len(bad)==1 and bad[0]>u and u+bad[0]>n
     T[t]=(u,bad[0])
 phi_sum=sum(sum(gcd(j,v)==1 for j in range(1,v+1)) for v in range(1,n+1))
 assert 2*len(T)==phi_sum
 return T

checks=0
for n in range(2,51):
 T=table(n,F(2,2*n+1));checks+=len(T)
print('all-order Farey chart sample',checks)
T=table(13,F(4,55))
assert len(T)==29
for t,(u,v) in sorted(T.items()):print(t,u,v)
assert {(t.numerator,u) for t,(u,v) in T.items()
        if t.denominator-u<=103}=={(4,1),(17,3),(23,7)}
from math import gcd
from functools import lru_cache
from collections import Counter
import time
def bank(H):
 return [(a,d) for d in range(2,2*H+1) for a in range(1,d//2+1) if gcd(a,d)==1]
def build(H,a,q,forced=None,stationary=False):
 V=[v for v in range(1,H+1) if 55*min(a*v%q,(-a*v)%q)>=4*q]
 sides=[sum(1<<i for i,v in enumerate(V) if a*v%q==r) for r in (4*q//55,51*q//55)]
 cs=set(sides)
 if forced is not None:
  if forced not in V:return V,[0]
  cs.add(1<<V.index(forced))
 for t,d in bank(H):
  strict=sum(1<<i for i,v in enumerate(V) if 55*min(t*v%d,(-t*v)%d)<4*d)
  plus=strict|sum(1<<i for i,v in enumerate(V) if 55*(t*v%d)==4*d)
  minus=strict|sum(1<<i for i,v in enumerate(V) if 55*((-t*v)%d)==4*d)
  if stationary:cs.update((plus,minus))
  else:cs.add(plus|minus)
 if 0 in cs:return V,[0]
 kept=[]
 for c in sorted(cs,key=lambda c:(c.bit_count(),c)):
  if not any((c&b)==b for b in kept):kept.append(c)
 return V,kept
def run(H,a,q,budget=13,forced=None,stationary=False):
 V,C=build(H,a,q,forced,stationary);n=len(V)
 count=Counter();start=time.monotonic()
 covers=[sum(1<<j for j,c in enumerate(C) if c>>i&1) for i in range(n)]
 full=(1<<len(C))-1
 def bits(x):
  while x:
   b=x&-x;yield b.bit_length()-1;x-=b
 # exact search: uncovered constraint mask, allowed choices, remaining budget
 @lru_cache(maxsize=500000)
 def rec(U,A,k):
  count['node']+=1
  if not U:return ()
  if not k:return None
  # only use uncovered candidate columns
  rows=[C[j]&A for j in bits(U)]
  if 0 in rows:count['empty']+=1;return None
  rows.sort(key=int.bit_count)
  # disjoint packing lower bound in deterministic order
  mask=0;r=0
  for row in rows:
   if not row&mask:
    mask|=row;r+=1
    if r>k:count['packing']+=1;return None
  # capacity bound: sum of largest k cover counts
  scores=[(covers[i]&U).bit_count() for i in bits(A)]
  if sum(sorted(scores,reverse=True)[:k])<U.bit_count():
   count['capacity']+=1;return None
  # choose fewest options; try largest cover first, with exclusion of previous options
  branch=rows[0]
  choices=sorted(bits(branch),key=lambda i:-(covers[i]&U).bit_count())
  for i in choices:
   A^=1<<i
   ans=rec(U&~covers[i],A,k-1)
   if ans is not None:return (i,)+ans
  return None
 ans=rec(full,(1<<n)-1,budget)
 print(H,q,a,len(C),count,round(time.monotonic()-start,3),None if ans is None else [V[i] for i in ans],flush=True)
 return ans,count

total=0
for q in (55,110):
 for a in range(1,q//2+1):
  if gcd(a,q)==1:
   ans,c=run(80,a,q)
   assert ans is None
   total+=c['node']
assert total==858879
total=0
for a,u in [(4,1),(17,3),(23,7)]:
 ans,c=run(103,a,55,forced=u,stationary=True)
 assert ans is None
 total+=c['node']
assert total==464676
print('all 43 charts excluded')
```

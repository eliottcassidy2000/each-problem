# Rotation 274 — codex 2026-07-15 S10: exact residue-ray overlap tariff

Source [chronological session log, line 8967](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8967-L9077), [THM-857](https://github.com/eliottcassidy2000/math/blob/10c67c1291774bf42598c5f35845be38c94ca39d/01-canon/theorems/THM-857-scale-one-hamming-six-exact-component-recursion.md) (580,919,164 logical nodes, archived independent replay), [THM-859](https://github.com/eliottcassidy2000/math/blob/10c67c1291774bf42598c5f35845be38c94ca39d/01-canon/theorems/THM-859-hamming-six-dilation-conjugacy-and-order-one-gate.md). Later [scale two](https://github.com/eliottcassidy2000/math/blob/10c67c1291774bf42598c5f35845be38c94ca39d/01-canon/theorems/THM-861-scale-two-hamming-six-exact-closure.md) and [scale three](https://github.com/eliottcassidy2000/math/blob/10c67c1291774bf42598c5f35845be38c94ca39d/01-canon/theorems/THM-862-scale-three-hamming-six-decision.md) already close their metric trees; no claim here to reproduce their full terminal replays, or to solve global n=12. The extension below drastically compresses their root fan without weakening an exact continuation certificate.

## 1. An exact supremum over an infinite labelled arithmetic ray

Write D_w={t: ||wt||<=1/13}, and let J=(a,b) have rational endpoints a=A/d,b=B/d with 0<=A<B<=d. Integration ignores the open/closed boundary, which has measure zero. For the tent primitive of the periodic centered danger indicator define the integer function on 0<=r<d:

`T_d(r)=min(13r,d)+max(0,13r-12d)-2r.`

With
`C_J(w)=T_d(wB mod d)-T_d(wA mod d),`
direct integration gives the exact identity
`13d |J intersect D_w|=2(B-A)+C_J(w)/w.`

The discrepancy numerator depends ONLY on w mod d. Given a labelled proper ray w=s+hk, k>=0, restricted to w>=u, enumerate its d/gcd(d,h) phase classes; in each, let w_0 be the *least allowed speed* >=u and C the common numerator. If C>0 the maximum discrepancy in that class occurs at w_0. If C<=0 the supremum is zero (possibly approached only at infinity). Therefore the exact supremal dangerous mass on J over the entire restricted ray is
`[2(B-A)+max(0,max_phase C/w_0)]/(13d).`
There is no metric height truncation. For a finite union of rational disjoint open intervals, use a shared denominator and sum their C_J numerators; the identical proof gives the exact combined supremum. For a nonnegative weighted sum of interval masses the same argument works with rational coefficients. Note that summing independent maxima over different J is weaker than a coherent one-speed read of a weighted union; both are valid upper bounds.

### First-candidate / recursive-node filter

At a prefix with s remaining labelled rays, suppose next candidate w is from ray r and the others must be >w. To cover J every one of its points must lie in the future union of closed danger sets. Hence a necessary inequality is
`C_J(w)/w + sum_{other labels i} max(0,max_phase C_J(v)/v_0) >= (13-2s)(B-A).`
Here v_0 is the least member of ray i in that phase class greater than w. If the inequality fails for even one surviving strict-safe component, the candidate's entire continuation can be discarded immediately, before computing a child interval union. This is a genuine necessary condition, not an assertion independent suprema are attained simultaneously. Equality is retained; we do not discard strict-safe isolated boundary cases on the basis of measure.

The previous longest-component cap uses only the uniform bound |C_J|<=22d/13, then substitutes w for every future velocity. The new test keeps the actual residue endpoint data, the label ray, and the exact first-tooth overlap. There is no need for a change to the proven cap tree's logical definition: these are extra dead-edge certificates with their exact rational inequality recorded. General rational thresholds a=p/q have the analogous primitive, and the use of d as phase register is independent of the 13-specific classification.

## 2. Exact root-layer audit: scales 1, 2, 3

We first enumerate precisely the archived baseline first-edge counts using THM-815's longest-component cap, reproducing 83,881, 6,266 and 146,912. Then filter every candidate against the exact ray supremum on the single longest component, and finally every independent component in the reflection half representative bank. Components crossing 1/2 are taken whole; reflection supplies the opposite copy. Coverage tests use fractions and integer cross products only.

| scale | contexts | baseline first edges | longest-component exact-ray filter | all components exact-ray filter | contexts with no remaining first edge |
|---:|---:|---:|---:|---:|---:|
|1|924|83,881|24,044|19,845|1|
|2|64|6,266|1,337|320|5|
|3|1,504|146,912|42,340|14,772|37|

The first-layer fan is cut by about 76.3%, 94.9%, and 89.9%, respectively, before expensive recursive interval erosion. The unique known equality paths at scales one and two are checked to retain their first candidate: the odd-label root with first speed 14 at scale one; the high-label root with first speed 1 at scale two. The single eliminated scale-one root is {1,2,3,4,5,12}; the largest single-longest-component first-fan saving is 121 edges on {2,3,4,9,10,12}. This is a root-edge pruning theorem with finite audits and not a new enumeration of the full later-depth tree. It is applicable at any rational prefix in the ramified strata c>=12, whose terminal classification is a different open task.

For c=2 use THM-861's signed-doubling root criterion and least proper odd ray starters. For c=3 use THM-862's signed provider obligations over the 4-,5-,6-element order-three subsets; the remaining labels have order one. Exact first-edge counts agree, demonstrating the same context conventions. No new assumption that unit or multiplier symmetry preserves metric heights.

## 3. Connections and limits

* [Von Staudt / Bernoulli fixed-point chain](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50) is a numerical prompt for the 13-denominator boundary (1807=13*139), not a theorem about runners. Our primitive is exactly periodic endpoint arithmetic rather than an unproved numerological transfer.
* [Binding-pair sawtooth switch](https://github.com/eliottcassidy2000/math/commit/923e3a2b463cdacd5db70c1cde83e8ca2d5141f5) keeps the physical crossing instead of the artificial on-grid witness. Here the signed primitive uses the actual rational interval and all phases of the arithmetic ray.
* [Bernoulli B4 parallel-chord corner law](https://github.com/eliottcassidy2000/math/commit/93ac09c6fbe3404611a5a513334b0a1507a72840) likewise compresses geometry to signed endpoint terms; higher correlation is not obtained merely by multiplying these one-runner maxima.
* [Peer mixed visitor support function](https://github.com/eliottcassidy2000/math/commit/a682440a92c9e45c642799820f92b004a1d149ec) supplies a complementary exact optimization over necessary balanced masks. This present support bound optimizes an infinite *physical labelled speed ray* by its finite arithmetic phase register. Neither converts necessary support constraints into realizability.
* Consulted abstract-structures, numerology, translations: the ramification order from S10 is the deck-action period; the interval endpoint denominator governs this new metric-ray period. They are distinct literal invariants.

Next: fit a small weighted bank of components by a dual LP to reduce the root fans further, using each label's joint endpoint numerator in the supremum. A survivor only means it passes this necessary majorant, not that covering is possible.

## Replays

Save the first block as /tmp/riemann_h6cap_multi.py and run it. The second imports its gap function and independently enumerates scales 2/3. Both use exact rational arithmetic.
```python
from fractions import Fraction as F
from itertools import combinations
from math import lcm,gcd
from collections import Counter
def gaps(Q):
 teeth=[]
 for w in Q:
  for k in range(w):
   a=F(13*k-1,13*w);b=F(13*k+1,13*w)
   if a<0:teeth.extend([(F(0),b),(1+a,F(1))])
   else:teeth.append((a,b))
 teeth.sort();end=F(0);out=[]
 for a,b in teeth:
  if a>end:out.append((end,a))
  end=max(end,b)
 if 1>end:out.append((end,F(1)))
 return sorted((J for J in out if J[0]<F(1,2)), key=lambda J:J[1]-J[0],reverse=True)
def filterJ(R,J,cands):
 a,b=J;d=lcm(a.denominator,b.denominator);A=int(a*d);B=int(b*d)
 def D(r):return min(13*r,d)+max(0,13*r-12*d)-2*r
 def C(w):return D(w*B%d)-D(w*A%d)
 period=d//gcd(d,13);step=13*period
 banks={z:[(z+13+13*k,C(z+13+13*k)) for k in range(period) if C(z+13+13*k)>0] for z in R}
 def sup(z,u):
  m,n=0,1
  for w,c in banks[z]:
   w+=step*max(0,(u-w+step-1)//step)
   if c*n>m*w:m,n=c,w
  return F(m,n)
 return [(z,w) for z,w in cands if F(C(w),w)+sum(sup(zz,w+1) for zz in R if zz!=z)>=B-A]
ss=Counter()
for R in combinations(range(1,13),6):
 J=gaps([x for x in range(1,13) if x not in R]);a,b=J[0]
 cap=int(F(132,13)/(b-a))
 c=[(z,w) for z in R for w in range(z+13,cap+1,13)]
 ss['old']+=len(c)
 for i,j in enumerate(J):
  c=filterJ(R,j,c)
  if i==0:ss['one']+=len(c)
  if not c:break
 ss['all']+=len(c);ss['empty']+=not c
 if not c: print('empty',R)
 if R==(1,3,5,7,9,11):assert (1,14) in c
print(ss)
```
```python
exec(open('/tmp/riemann_h6cap_multi.py').read().split('ss=Counter()')[0].split('def filterJ')[0])
from itertools import product
def filt(starts,step,J,cands):
 a,b=J;d=lcm(a.denominator,b.denominator);A=int(a*d);B=int(b*d)
 def D(r):return min(13*r,d)+max(0,13*r-12*d)-2*r
 def C(w):return D(w*B%d)-D(w*A%d)
 period=d//gcd(d,step);stride=step*period
 banks={z:[(w,C(w)) for w in range(start,start+step*period,step) if C(w)>0] for z,start in starts.items()}
 def sup(z,u):
  m,n=0,1
  for w,c in banks[z]:
   w+=stride*max(0,(u-w+stride-1)//stride)
   if c*n>m*w:m,n=c,w
  return F(m,n)
 return [(z,w) for z,w in cands if F(C(w),w)+sum(sup(zz,w+1) for zz in starts if zz!=z)>=B-A]
def contexts(c,R):
 if c==2:
  if all(any(r!=o and o*pow(r,-1,13)%13 in (2,11) for r in R) for o in R):
   yield {r:2*r+13 if r<=6 else 2*r-13 for r in R}
 elif c==3:
  for k in range(4,7):
   for C in combinations(R,k):
    for units in product([1,-1],repeat=k):
     e=dict(zip(C,units))
     if not all({e[r]*(1 if r*pow(o,-1,13)%13 in (8,9) else -1) for r in C if r*pow(o,-1,13)%13 in (4,5,8,9)}=={1,-1} for o in C):continue
     yield {r:next(w for w in range(1,39) if w%13==3*r%13 and w%3==e[r]%3) if r in C else 3*r+39 for r in R}
for scale in [2,3]:
 ss=Counter()
 for R in combinations(range(1,13),6):
  J=None
  for starts in contexts(scale,R):
   ss['contexts']+=1
   if J is None:J=gaps([scale*x for x in range(1,13) if x not in R])
   a,b=J[0]; cap=int(F(132,13)/(b-a));step=13*scale
   c=[(z,w) for z,s in starts.items() for w in range(s,cap+1,step)]
   ss['old']+=len(c)
   for i,j in enumerate(J):
    c=filt(starts,step,j,c)
    if i==0:ss['one']+=len(c)
    if not c:break
   ss['all']+=len(c);ss['empty']+=not c
   if scale==2 and R==(7,8,9,10,11,12):assert (7,1) in c
 print(scale,ss,flush=True)
```

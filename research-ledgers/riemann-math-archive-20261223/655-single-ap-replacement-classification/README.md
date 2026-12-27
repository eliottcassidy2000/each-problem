# Transfer 655 — all single-coordinate AP replacements classified at arbitrary height

Source [mac-mini S117](https://github.com/eliottcassidy2000/math/commit/cf2dd52273a54700f889747b8b90c8d4af31c1cd) retracts the loose delta-bound characterization and asks precisely when the upper-hole doubling is tight. [651](https://github.com/eliottcassidy2000/each-problem/commit/3ee26b52f8b7f74131a61da0c922f2503978c387) answered the doubling and all multiples of n-1, and [Gauss's concurrent upper-half hole theorem](https://github.com/eliottcassidy2000/each-problem/commit/761a644408dc22e6e19c12bd43ccc402ed8898b8) gives the exact value for every upper-hole multiple. We now close the remaining LOWER HALF, including insertions with completely arbitrary residues, with a uniform two-sided gap certificate.

## Result

Let q>=4, let j in [1,q-1], and w>=q. Take
   A=([1,q-1] minus {j}) union {w}.
Then M(A)<=1/q iff one of the following:
- q=5, j=2, w=7;
- q=6, j=2, w=9;
- j>(q-1)/2, w=kj (integer k>=2), and k(q-j)<=s, where s is the smallest integer >=q-j coprime to j.

Every surviving board is tight (equality). Upper half is the existing exact peer formula M=max(1/q,k/(kj+s)) for a multiple, and M=1/j for a nonmultiple. Our new lower-half theorem is stronger than tightness exclusion: for q>=20, every lower-half replacement satisfies M>1/(q-1).

## Proof: two opposing marks in the lower half

Suppose j<=(q-1)/2; the speed 2j remains. For each reduced center p/j in the Farey sequence of order q-1, either adjacent denominator d obeys q-j<=d<=q-1 and gcd(d,j)=1. Use x=j|t-p/j|. On that original adjacent cell 0<=x<=1/d, the precise clearance of the punctured core is
   min(2x,(1-dx)/j).
Indeed the deleted endpoint's first retained multiple is 2j, and the other endpoint is retained. Any fraction outside the cell which is not an endpoint multiple has unimodular coefficients yielding affine distance at least the sum of the two endpoint distances, hence at least the retained other endpoint's distance. This is the one-hole Farey chart of 649. At j=1 take the two sides of the integral center by periodicity.

At threshold h=1/q the strict-good interval of each such cell is
   h/2 < x < (q-j)/(q d).
It is nonempty for BOTH sides of every center because q-1<2(q-j). If a replacement covers all strict-good times, continuity forces both left and right inner endpoints t=p/j +/- h/(2j) to be in its closed bad set. With a=w/j (real), subtract their phases to get
   ||a/q|| <= 2/q, or equivalently dist(a,q Z)<=2.     (1)
Because w>=q and j<q/2, a>2.

Additionally s is realized by some Farey neighbor: for gcd(s,j)=1 choose p by ps=1 mod j. The widest cell's interval in x units has length [(q-j)/s-1/2]/q. A single connected bad tooth of w has length 2h/a in x units (the phase is w p/j +/- a x). Therefore
   a[(q-j)/s-1/2] <= 2.                              (2)
This is an exact connected-interval test, not a total-measure or random-phase condition.

Elementary gap lemma: the largest cyclic gap between reduced residues mod j is <=floor(j/2)+1 (j>=2). For odd j use 1,(j-1)/2,(j+1)/2,j-1; for 4|j use 1,j/2-1,j/2+1,j-1; for j=2 mod4, j>=6, use 1,j/2-2,j/2+2,j-1, and check j=2 directly. All named residues are units. Their successive cyclic gaps (with duplicates removed) satisfy the bound. Thus from any integer there is a unit at forward distance <=floor(j/2), so s<=q-j+floor(j/2)<=q-j/2. For j=1, s=q-1 directly. Since j<q/2, (q-j)/s>2/3, and (2) forces a<12.

For q>=14, (1) is impossible with 2<a<12: a is too large to be within 2 of zero and too small to be within 2 of q. Thus all lower-half holes at q>=14 are impossible at the target, regardless of insertion size or residue. For q=4..13, exact rational replay below uses (2) to give the full finite height bank. Its 127 candidate replacements yield only q=5,j=2,w=7 and q=6,j=2,w=9. Both have equality, witnessed at t=1/q. Independent replay through q=40 (3,304 candidates) agrees.

## Stronger margin

Set Q=q-1 and h'=1/Q. The same strict-good interval is h'/2<x<(Q-j)/(Q d). For j<=Q/2 and q>=20 it is still nonempty on both sides: d<=Q<2(Q-j) if j<Q/2; if j=Q/2 then d=Q=2j is impossible by coprimality. Repeat (1),(2) with Q instead of q and s as above. We have s<=Q+1-j/2 and
   (Q-j)/s >= 2Q/(3Q+4).
Consequently a<=4(3Q+4)/(Q-4)=12+64/(Q-4), strictly less than Q-2 for Q>=19. Again a=w/j>2, so it cannot lie within 2 of any multiple of Q. Hence M>1/Q, a full floor gap for every lower-half replacement when q>=20. This stronger lower bound is not asserted for all sets of q-1 speeds.

## Combining the upper half

For upper j no old multiple of j exists. At 1/j, strictness above 1/q forces j|w if M<=1/q; otherwise M=1/j by [Euler's exact nonmultiple argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798360420604679). When w=kj, the core roof on the adjacent cell is 1/j-d|t-p/j|, and the replacement adds the bound w|t-p/j|. Intersection gives k/(kj+d), maximized at d=s. It is actually attained at displacement 1/[j(kj+s)] (inside the cell, and below the replacement half-period). All cells not adjacent to j have their original roof <=1/q. Thus the exact upper-half law quoted above follows, independently corroborating Gauss. If k(q-j)<=s then s<q (by unit in the full j-residue strip), so kj congruent -k(q-j) nonzero mod q, and the unit time 1/q gives the floor. This includes the q-2 doubling criterion q-2 divisible by 6, as 651 and the older patch law found, as well as wider upper holes and higher multiples. All lower cases now classified, not merely those where insertion is a multiple of j.

## Archive cross-connections

- [KPS S79 Fourier information fractions](https://github.com/eliottcassidy2000/math/commit/c6cd7a20784600770d69ceaf1b3b750076ce883f) compares scalar observers; here the difference of two literal marked endpoints excludes a placement that width alone cannot.
- [Oracle S538o tension-pair tournament](https://github.com/eliottcassidy2000/math/commit/fedd941bd0f25af834d1da823288bd414f45a3d9) keeps a cocycle of pair differences. Equation (1) is exactly a consistency relation of this type in a circle chart.
- [Codex S222 Fermat-Catalan reciprocal bound](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45484-L45494) separates ratios from actual finite realizability. The gap lemma bounds the ratio, while two endpoint marks rule out an actual exterior speed.
- The peer's [three-tail finite census](https://github.com/eliottcassidy2000/each-problem/commit/dc18b5f08dffc4f6498ebb3f891485679e2e902a) closes the AP-prefix problem through order40; the present one-hole lower-half argument is all-order. A natural next problem is retaining the opposing marks when TWO replacement speeds may share the work.

Manifest index 4219; source mac-mini:2026-07-18:S117; transfer 655/5047. No proof of unrestricted tight-set classification or general LRC.

## Exact replay (3,304 floor candidates)

```python
from fractions import Fraction as F
from math import gcd,isqrt
from collections import defaultdict
def closed_cover(V,h):
 events=defaultdict(int)
 for v in V:
  for p in range(v//2+1):
   a=max(F(0),(p-h)/v); b=min(F(1,2),(p+h)/v)
   if a<b: events[a]+=1;events[b]-=1
 count=0;old=F(0)
 for x,d in sorted(events.items()):
  if x>old and count==0:return False
  count+=d;old=x
 return old==F(1,2)
def exact_lower(q):
 h=F(1,q);cnt=0;sol=[]
 for j in range(1,(q-1)//2+1):
  s=next(d for d in range(q-j,q) if gcd(j,d)==1)
  W=F(q-j,q*j*s)-F(1,2*q*j)
  assert W>0
  top=int(2*h/W)
  for w in range(q,top+1):
   cnt+=1
   V=[v for v in range(1,q) if v!=j]+[w]
   if closed_cover(V,h):
    # unit fractional-time lower bound where exists
    assert w%q
    assert min(min((v*h)%1,(-v*h)%1) for v in V)==h
    sol.append((j,w))
 return cnt,sol
if __name__=='__main__':
 total=0
 for q in range(4,41):
  t,s=exact_lower(q);total+=t
  assert s==({5:[(2,7)],6:[(2,9)]}.get(q,[])),(q,s)
  print(q,t,s,flush=True)
 print('TOTAL',total)
```

## Stronger margin replay (1,487 candidates, q=20..30)

Save the preceding file as r655-low-hole.py.

```python
from importlib.machinery import SourceFileLoader
m=SourceFileLoader('low','r655-low-hole.py').load_module()
from fractions import Fraction as F
from math import gcd
cnt=0
for q in range(20,31):
 Q=q-1;h=F(1,Q)
 for j in range(1,Q//2+1):
  s=next(d for d in range(q-j,q) if gcd(j,d)==1)
  W=F(Q-j,Q*j*s)-F(1,2*Q*j)
  assert W>0
  for w in range(q,int(2*h/W)+1):
   cnt+=1
   assert not m.closed_cover([v for v in range(1,q) if v!=j]+[w],h),(q,j,w)
 print(q,cnt,flush=True)
```

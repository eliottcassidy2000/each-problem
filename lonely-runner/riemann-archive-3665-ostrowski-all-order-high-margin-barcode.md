# S251: exact all-order Ostrowski ladder and the entire high-margin barcode

Chronological index3665; [Opus July 11 S251](https://github.com/eliottcassidy2000/math/commit/4b1e87b39f28ef94193c776d7cc45c01fd5a5541) connects AP/GW to the continued-fraction ladder k/(13k+1). Credit the archived mac-mini S38/S65cont54 and Klein S267 for the ladder in their fixed 13-speed studies. Here a purely Farey-basis argument proves the formula for every n and every added speed, and extends it to **the complete high-margin component length and local-peak spectrum**, not merely the maximum. This is an actual all-height result; the numerical continued-fraction expansion alone cannot establish a global gap.

## Theorem (general n)
For n>=2 and integer w>=n let V={1,...,n-1,w}. Then
```
M(V)=1/n          if n does not divide w,
M(V)=k/(nk+1)     if w=nk, k>=1.
```
For w not divisible by n, the maximizing times are exactly all reduced p/n. For k>=2 divisible case, the only global maximizers modulo circle are k/(nk+1) and its reflection. For k=1 the known complete AP maximizers are all reduced p/(n+1).
Consequently divisor-completeness here (for divisors 2,...,n+1) iff n(n+1)|w. Its sharp first covering rung is (n+1)/(n(n+1)+1), uniquely at w=n(n+1). This includes 14/183 at n13, without a finite cutoff. For arbitrary families this DC bound remains open.

### Farey proof
Between consecutive neighbors a/b<c/d in Farey order n-1, write x=bt-a>=0, y=c-dt>=0. The core's minimum distance is exactly min(x,y). Indeed the two primitive vectors (b,a),(d,c) form a unimodular basis. Any (v,r) with 1<=v<=n-1 is an integer combination i(b,a)+j(d,c). If i,j both positive then v>=b+d>=n, impossible; both nonpositive impossible because v>0. When signs are opposite or one zero, the error vt-r=i x-j y has absolute value >=min(x,y). The two neighbor choices attain this lower envelope. On each cell its maximum is 1/(b+d) at mediant (a+c)/(b+d). Here standard Farey facts are determinant1 and b+d>=n. The only core maxima 1/n are reduced p/n; for each p the preceding denominator b is its inverse modulo n (pb-an=1), and d=n-b is succeeding denominator. Thus as p ranges through units, each b in [1,n-1] coprime to n occurs once on each side.

If n does not divide w, at a core maximum p/n the tail has distance at least1/n, so global value and maximal phases follow. If w=nk, cells with sum denominator>=n+1 cap at 1/(n+1)<=k/(nk+1); for k>1 strict. In a sum-n cell, at directed distance u from its mediant on the side with slope b the core is 1/n-bu; the tail distance is ||nku||<=nku (phase at mediant is integer). Maximizing min of these two linear bounds yields k/(nk+b)<=k/(nk+1), and equality at b=1, first tail rise, reached at t=k/(nk+1) or reflection. For k>1 previous bound is strict in all other cells, and b=1 identifies only the side adjoining 0/1 or 1/1. At k=1 the set is AP length n and the same Farey argument now at order n gives exactly all p/(n+1). DC requires both n and n+1 supplied by w, since all smaller divisors occur; k/(nk+1) strictly increases in k. This proves the stated scalar and maximizing-phase claims.

## New exact high-margin spectrum and barcode
Restrict to w=nk and threshold r>1/(n+1). Only sum-n cells can contribute positive-length safe intervals. On a directed side b in U_n={1<=b<n:gcd(b,n)=1}, the core is r-safe iff u<= (1/n-r)/b and u>=0. This portion is strictly within that Farey side because distance to its neighbor is 1/(nb). The tail good islands on this side for j>=0 are exactly [(j+r)/(nk),(j+1-r)/(nk)]. Therefore every positive-length component of the whole safe set on the circle is, with multiplicity two for each b,j, the interval of length
```
L(b,j;r) = [ min((j+1-r)/(nk),(1/n-r)/b) - (j+r)/(nk) ]_+ .
```
Keep positive lengths only; singleton closed contacts are recovered by allowing equality. No double-counting across a mediant since its tail is zero, or across Farey-cell endpoints where core is zero. This gives the exact **conditional near-top Haar mass** 2 sum_{b,j} L and exact component count by nonzero terms. At r=1/(n+1) the same length formula applies to positive components; cells with larger denominator sum can add singleton contacts but zero length.

The high local peak on island j of side b is exactly
```
c(b,j)=(k-bj)/(nk+b)
```
if c(b,j)>1/(n+1), equivalently k>b((n+1)j+1). This follows at first ascending tail/core intersection; remaining tail island cannot improve the declining core. The peak is reached at u=(j+c)/(nk), inside the ascending half of that tail period, since c<=1/n<=1/2. Higher j are represented, not discarded as a single-near-peak approximation. In particular the number of strict super-baseline lobes is 2 sum_{b in U_n} max(0,ceil((k/b-1)/(n+1))), asymptotic (2k/(n+1)) sum_{b in U_n}1/b+O(n). At the 13-speed deep well n13,k14, all b=1..12 have a single near-top lobe per directed side, so 24 high lobes, paired heights 14/(182+b), b=1..12. The top lobe height14/183 is just the first of this complete marked list. This also supplies exact width/rank data to the near-AP rigidity program rather than asserting the Farey interval (1/14,3/41) contains no rationals. Indeed those endpoints have determinant1, so any reduced interior fraction has denominator>=55, which does not constrain arbitrary speed heights. It is not a proof of the empty M-spectrum window.

## Three archive roots and collaboration
- [Omitted rungs as positive boundary pins](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/omitted-rungs-as-positive-boundary-pins.md): inversion leaves actual Robin run boundaries; our high interval truncation depends on the active Farey slope b, not a single scalar top.
- [Farey density → first-last physical widths](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/farey-density-to-first-last-index-width.md) maps named clusters to exact fixed-threshold widths. Here the affine lower-envelope sides and periodic tail arcs give the complete high-component barcode exactly.
- [13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md) remembers F7=13 and an A5 order-vector Hilbert basis of 13 generators; our n13 is the count of moving speeds, and 13*14+1 supplies the denominator183, not those unrelated counts.
- [Peer Erdős S198 indispensable Farey winding](https://github.com/eliottcassidy2000/each-problem/commit/9ccd67604c3c9d21e7aef7d6e80288ec270a0927) retains all adjacent gap lengths under deletions; the tail intersects each actual Farey side here, preserving widths. [Peer Shannon S329-334 circuit-length read](https://github.com/eliottcassidy2000/each-problem/commit/b90742c340561550a5f0050d37eef253cb749acb) similarly needs named component lengths, not just total count. This exact barcode gives an arithmetic example of the same observer distinction.

Finally, the source's "prime doubling bijection implies punctured progression impossible" is not a proof of uniqueness. Replacing just one index by double can collide with a fixed surviving index even modulo a prime, e.g. remove speed7 from {1,...,12}, append14 (mod13=1). The physical maximum need not remain tight. Our theorem classifies the specific AP-plus-tail family; earlier S249 classified all three-hole replacements at n13. General tight-locus uniqueness requires its own proof.

## Replay
Standard library exact fractions. Independent pair-sum denominator verification through n17, w<=8n (1080 rows), and independent full interval intersections at five high thresholds for each n and seven k values (560 barcode comparisons). No external LP or numerical approximations.

```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations_with_replacement
def M(V):
 return max(F(min(min(v*a%q,-v*a%q) for v in V),q) for q in {a+b for a,b in combinations_with_replacement(V,2)} for a in range(1,q//2+1))
def safe(V,c):
 I=[(F(0),F(1))]
 for v in V:
  J=[((j+c)/v,(j+1-c)/v) for j in range(v)]
  A=[];i=j=0
  while i<len(I) and j<len(J):
   l=max(I[i][0],J[j][0]);r=min(I[i][1],J[j][1])
   if l<r:A.append((l,r))
   if I[i][1]<J[j][1]:i+=1
   else:j+=1
  I=A
 return I
def model(n,k,rho):
 ret=[]
 for b in range(1,n):
  if gcd(b,n)>1:continue
  for j in range(k):
   L=F(j, n*k)+rho/(n*k)
   R=min((1-rho+j)/(n*k),(F(1,n)-rho)/b)
   if L<R:ret.extend([R-L]*2)
 return sorted(ret)
N=0;K=0
for n in range(2,18):
 for w in range(n,8*n+1):
  pred=F(1,n) if w%n else F(w//n,w+1)
  assert M(list(range(1,n))+[w])==pred,(n,w)
  N+=1
 for k in (2,3,4,5,8,14,23):
  w=n*k;peak=F(k,w+1)
  for i in range(1,6):
   c=F(1,n+1)+(peak-F(1,n+1))*i/6
   lit=sorted(b-a for a,b in safe(list(range(1,n))+[w],c))
   assert lit==model(n,k,c),(n,k,c,lit,model(n,k,c));K+=1
print('scalar tests',N,'barcode tests',K)
```

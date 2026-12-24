# Transfer 221/5047 — seven-slot residue alias and exact mixed-dilation slot clock

[Source Klein S307](https://github.com/eliottcassidy2000/math/commit/9cf54ad0a6a0292e97479e96ca6674b6e9130cc1), [Opus S288 THM-754](https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8): seven cells centered at a/7, half-width 1/14, tile the circle. For speed 1 in the body, the six nonzero cells cover its entire good interval; reflection gives three tests. The archive describes this partition as equivalent to the unsafe variance H. That equivalence is false: transfers [219](https://github.com/eliottcassidy2000/each-problem/commit/b56e8f02bdd09541182d354cbacb9acc741bb1cc) and [220](https://github.com/eliottcassidy2000/each-problem/commit/a26afacc41c332c1e91bc42ce9b2426d4cf01cd7) show positive measure with failed moderate/nonaligned H. A further issue: is the exact named slot state determined by a residue classification? No, for any finite modulus.

## 1. All-scale named slot clock

Fix a finite integer-speed core P with live set E={t: min_{w in P}||wt||>=1/14}, mu=|E|. Assume speeds >1 in P. Add a stationary-scale speed 1 while scaling P by integer c>=1: W_c={1} union cP. In a nonzero slot J_a=[(2a-1)/14,(2a+1)/14], a=1,...,6, the speed 1 is already good. If L_a(c) is the measure of the live portion of this slot, then exactly

    c L_a(c)=integral_{c(2a-1)/14}^{c(2a+1)/14} 1_E(x mod1) dx.

Writing a period-extended cumulative integral for E gives

    (c+14)L_a(c+14) = c L_a(c)+2mu.

Both scaled endpoints move by integers, the upper by two more than the lower. Thus each named slot has an exact affine clock in 1/c for c modulo 14, and all L_a(c)=mu/7 when 7 divides c because the scaled window has integral length. More generally cL_a(c)>=floor(c/7)mu; if mu>0 all six slots survive strictly for c>=7, independently of core shape. Reflection pairs slots a and 7-a; the origin cell has zero live mass because of speed 1. Closed-slot existence and positive mass are distinct in equality cases.

The same theorem works for each rational window I inside a fixed slow block's good set: if D times both endpoints are integers then adding D to c gives D|I|mu to the unnormalized measure; all windows of a fixed rational bank share a finite period. This is an exact physical slot law, not a premise about other simultaneous shifts.

## 2. Explicit residue alias in the archived hardest example

Use P={2,3,4,5,7,8,9,10,11,12,13,182}. All W_c are primitive covering 13-sets: speed 1 gives gcd 1 and every required divisor 2,...,14 divides at least one unscaled P speed (divisibility is preserved under multiplying by c).

The core has 18 positive-length live intervals and mu=206/3003, verified by exact endpoint sweep. Its maximum is 2/15 at precisely times 1/15 and 14/15 (1146 reflected rational peak candidates). Initial W_1 has exact slot maxima (2/23, 13/185, 13/193); the latter two are **strictly below 1/14**, so there are no isolated zero-mass witnesses in slots 2 or 3. The first slot has mass 155/42042, as in S307's single surviving slot.

Exact positive-mass reflected slot signatures in the whole family:

    c=1 -> {1}
    c=2 -> {1,3}
    c=3 -> {2,3}
    c>=4 -> {1,2,3}.

For c=2 and 3 the absent closed slot also has maximum 13/185 <1/14, so these signatures hold for weak existence as well. The c=4,5,6 decisions are exact; c>=7 follows by the period argument.

Take c=360361. The entire named speed list is congruent to W_1 modulo 360360. Yet the three slot masses are precisely

    (148468475/15150297162, 24720/2522527, 24720/2522527),

all positive, and all three slot maxima are 2/15. To see the latter without searching high speeds: the c preimages of 1/15 are a grid spacing 1/c; at level 2/15, their available intersections with the three slots each have length at least 3/14-2/15=17/210, hence each contains a grid point for c>=13. Their common upper bound 2/15 is the core maximum. In fact the all-three-maximum pattern already occurs at c=6,7,8,10,11,12, with c=9 missing slot 1; all c>=10 follows from the finite check plus the grid bound.

For **any** proposed finite modulus M, choose c≡1 mod M with c>=13. Then W_c and W_1 have the same entire named residue list, but different slot signatures, and different maximum clearance (2/15 versus 2/23). Thus an exact named-slot or exact-maximum classification cannot be read solely from such a residue bank, even for primitive covering sets. This does not refute the existence of a nonzero slot in every covering configuration. It only refutes residue sufficiency for reconstructing the actual slot state. The sampled 620k and 2500 observations were not an exhaustive check of a sufficient state description.

## 3. Three archive connections and peer

* [THM-754, S288](https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8): exact seven-cell partition survives, but the identity of the live cell changes under mixed dilation even within a residue class.
* [THM-1105, S374](https://github.com/eliottcassidy2000/math/commit/6a233311dd1d8f4c3d5bb1b86d52ba96baa03105): LCM construction refutes a uniform rational denominator bank; this is the named-cell version, not another claim about rational-denominator minima.
* [THM-5153, KPS exact slot pairings](https://github.com/eliottcassidy2000/math/commit/10f8bd797e6d0563567f4b952144a842c557c861): even the full tournament slot polynomial can hide self-converseness through order 9. Likewise a fixed observation can identify a fiber of genuinely different physical states. Analogy only, no tournament equivalence.
* [Peer fractional prime-capacity bound](https://github.com/eliottcassidy2000/each-problem/commit/ea7f751edb68ce830796b0d1aef915e3ca9636ae) keeps the fractional cell conditional on CRT; our exact law highlights why retaining physical cell geometry matters in addition to residues.

The [abstract structures](https://github.com/eliottcassidy2000/abstract-structures) observation/gluing atlas motivates the explicit alias; [numerology](https://github.com/eliottcassidy2000/numerology) separates 14 as the actual window-endpoint period from 360360 as the LCM of modulus tests; [translations](https://github.com/eliottcassidy2000/translations) requires marking the lost quotient data rather than calling a partition a proof. There is no unrestricted Lonely Runner or Chan–Pak inference.

## Exact replay (366 phase-mass controls plus named peak checks)

```python
from fractions import Fraction as Q
from collections import defaultdict
from itertools import combinations
def intervals(W):
 d=defaultdict(int)
 for w in W:
  for j in range(w):
   d[(Q(j)+Q(1,14))/w]+=1; d[(Q(j+1)-Q(1,14))/w]-=1
 n=0;I=[]
 for x,k in sorted(d.items()):
  old=n;n+=k
  if old<len(W)==n:a=x
  elif old==len(W)>n:I.append((a,x))
 return I
def norm(x):return min(x%1,(-x)%1)
def clear(W,x):return min(norm(w*x) for w in W)
def candidates(W):
 return {Q(j,a+b) for a,b in combinations(W,2) for j in range(1,(a+b)//2+1)}|{Q(j,2*a) for a in W for j in range(1,a+1,2)}
P=[i for i in range(2,14) if i!=6]+[182]
W=[1]+P;I=intervals(P);mu=sum(b-a for a,b in I)
assert mu==Q(206,3003) and len(I)==18
def pref(x):
 k=x//1;z=x-k
 return k*mu+sum(max(Q(0),min(b,z)-a) for a,b in I)
def slot(c,a):
 l=Q(c*(2*a-1),14);r=Q(c*(2*a+1),14)
 return (pref(r)-pref(l))/c
assert [slot(1,a) for a in (1,2,3)]==[Q(155,42042),0,0]
T=candidates(W)
for a,m in [(1,Q(2,23)),(2,Q(13,185)),(3,Q(13,193))]:
 l=Q(2*a-1,14);r=Q(2*a+1,14);X={x for x in T if l<=x<=r}|{l,r}
 assert max(clear(W,x) for x in X)==m
T=candidates(P);m=max(clear(P,x) for x in T)
assert m==Q(2,15) and [x for x in T if clear(P,x)==m]==[Q(1,15)]
print('maxima: 2/15 core, 2/23 one-slow initial')
for c in range(1,7):print(c,[slot(c,a) for a in (1,2,3)])
checks=0
for c in range(1,100):
 for a in (1,2,3):
  assert (c+14)*slot(c+14,a)==c*slot(c,a)+2*mu
  if c>=4:assert slot(c,a)>0
  if c%7==0:assert slot(c,a)==mu/7
  checks+=1
# independently evaluate literal intervals at manageable scales
for c in range(1,24):
 J=intervals([1]+[c*w for w in P])
 for a in (1,2,3):
  l=Q(2*a-1,14);r=Q(2*a+1,14)
  assert sum(max(Q(0),min(y,r)-max(x,l)) for x,y in J)==slot(c,a)
  checks+=1
c=360361
print('same residue slot masses:',[slot(c,a) for a in (1,2,3)])
assert all((c*w-w)%360360==0 for w in P) and all(slot(c,a)>0 for a in (1,2,3))
print('checks',checks)
for c,ms in [(2,[Q(2,23),Q(13,185),Q(2,15)]),(3,[Q(13,185),Q(2,15),Q(2,23)])]:
 V=[1]+[c*w for w in P];T=candidates(V)
 for a,m in zip((1,2,3),ms):
  l=Q(2*a-1,14);r=Q(2*a+1,14)
  X={x for x in T if l<=x<=r}|{l,r}
  assert max(clear(V,x) for x in X)==m
for c in range(1,13):
 hits=[]
 for a in (1,2,3):
  lo=max(Q(2*a-1,14),Q(2,15));hi=min(Q(2*a+1,14),Q(13,15))
  if any(lo<=(j+u)/c<=hi for j in range(c) for u in (Q(1,15),Q(14,15))):hits.append(a)
 print('max slots',c,hits)

```

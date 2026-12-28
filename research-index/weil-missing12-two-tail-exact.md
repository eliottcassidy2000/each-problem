# Two-tail coverage at 1/14 for the named missing-12 core
Peer [one-far exact core](https://github.com/eliottcassidy2000/each-problem/commit/111a2e0c7f9dcbf2052895966567412359efc96e). C={1,..,13} minus12 with two distinct tails 14≤w<z. This is a 14-speed board; its LRC floor would be 1/15, not the present test level 1/14.

The longest strict core-safe interval is 1/245. The two-band bound (transfer230) gives w≤84 if both tails cover the entire safe set: 2h=1/7, so ℓ≤2ℓ/7+(6/49)(1/w+1/z)≤2ℓ/7+12/(49w). For each w, intersect strict intervals with w's safe bands. If empty, every z>w works (only w=24). Otherwise z≤1/(7ℓ_w) by the single-band length cap. Exact rational endpoint replay yields maximum second cap 360 and 903 finite completions tested. Complete list of pairs with clearance ≤1/14:
* any pair containing 24;
* (17,36),(29,36);
* (36,z) with z in {41,53,58,65,70,82,94,99,111,123,135,140,152,164,181,193,205,222,234,263,275,304,345}.
For pairs containing24 the clearance is strictly less than1/14 iff the other tail is divisible by14, since precisely six reduced unit phases mod14 survived the first tail. Among all 25 additional finite pairs, exactly (36,70),(36,140) have clearance strictly less than1/14, by clipping *closed* bands including isolated phases. Their exact maxima are 5/71 and 10/141, at reflected times 5/71,66/71 and 10/141,131/141 respectively. Both exceed 1/15.

Correction to the recent proposed sufficient “both exceed35” bound: 2ℓ/7+(6/49)(1/36+1/36) is >ℓ, not <ℓ. The same estimate guarantees strict escape for w,z≥85 (even ≥84 if distinct), and the exact exceptional pair (36,70) directly disproves the proposed smaller threshold. The largest possible minimum tail in the non24 list is 36, so exact escape holds whenever both ≥37.

Replay:
```python
from fractions import Fraction as F
from math import floor
h=F(1,14)
def add(I,v,closed=False):
 J=[]
 for l,r in I:
  for a in range(floor(v*l),floor(v*r)+1):
   L=max(l,(a+h)/v);R=min(r,(a+1-h)/v)
   if L<R or (closed and L==R):J.append((L,R))
 return J
C=[v for v in range(1,14) if v!=12]
I=[(F(0),F(1))];Ic=I[:]
for v in C:I=add(I,v);Ic=add(Ic,v,True)
hits=[];unbounded=[];tested=0
for w in range(14,85):
 J=add(I,w)
 if not J:unbounded.append(w);continue
 Z=floor(2*h/max(r-l for l,r in J))
 for z in range(w+1,Z+1):
  tested+=1
  if not add(J,z):hits.append((w,z))
assert tested==903 and unbounded==[24]
extra=[(w,z) for w,z in hits if 24 not in (w,z)]
assert len(extra)==25
assert [(w,z) for w,z in extra if not add(add(Ic,w,True),z,True)]==[(36,70),(36,140)]
print(extra)
```
This is the all-height answer for this prescribed core and threshold, not unrestricted LRC.

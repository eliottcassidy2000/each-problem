# A two-vector certificate for the whole guarded true-exit cone

Compare the [94-row true-exit bound](https://github.com/eliottcassidy2000/each-problem/commit/eb6222eedb8b10462fedd8a36453b0102a1394e5), [near-cap spacing test](https://github.com/eliottcassidy2000/each-problem/commit/a76246ccde2830bc507d44b5846c67a2629a4ae3) and [Principia's verified ledger, rows 563–564](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d). We use the elementary segment hypotheses, not a claim of a compiled Lean extension.

Let a shortcut segment of h>0 steps have m odd inputs and start at x≥X. Suppose every input is at least x, its final output is at least x, and 3^m < 2^h. This includes a true exit followed by its next drift minimum, and also allows equality of endpoints and repeated sites. Then these **simultaneous** bounds hold:

|X|h at least|m at least|7m−4h at least|
|---|---:|---:|---:|
|2000|149|94|62|
|2^71|114208327604|72057431991|47568713521|
|2^72|217976794617|137528045312|90789138716|

Indeed multiplication of step ratios gives 0 < R(h,m) = h log 2 − m log 3 ≤ Σ log(1+1/(3z)) < m/(3X), summed over odd inputs z. Necessarily m>0. In each row choose (u,p),(v,q) as below, with uq−vp=1 and

    R(u,p)>p/(3X),     R(v,q)<0.

The open strip in slope lies strictly between these directions. Therefore (h,m)=a(u,p)+b(v,q) with **positive integers** a,b. Both basis debts 7p−4u and 7q−4v are positive, so the mediant vector bounds all three quantities simultaneously. For X=2^72, even R(u+v,p+q)>(p+q)/(3X), hence b>a, giving the second mediant. The minimum vectors actually satisfy the two strict strip inequalities, so this is sharp for that relaxation, NOT necessarily for legal orbits.

This proves the debt lower bounds without testing individual clocks. Under a fixed debt cap the starting height of such segments is bounded: for X≥2000, the strip gives h/m < log₂3+1/(3X log 2), hence 7m−4h grows at least linearly in m. Each fixed admissible pair bounds x by m/(3R). No argument says every divergent trajectory has such a segment of bounded debt. The first row does not replace the earlier 1135 cutoff under the stronger distinctness and strict endpoint assumptions.

Exact arithmetic replay (56 terms of the atanh series with geometric remainder):

```python
from fractions import Fraction as F
def L(x):
 r=F(x-1,x+1)
 s=2*sum(r**(2*j+1)/(2*j+1) for j in range(56))
 return s,s+2*r**113/(113*(1-r*r))
l,L2=L(2);m,M=L(3)
for X,u,p,v,q in [(2000,65,41,84,53),
 (2**71,10439860591,6586818670,103768467013,65470613321),
 (2**72,10439860591,6586818670,103768467013,65470613321)]:
 assert u*q-v*p==1 and u*l-p*M>F(p,3*X) and v*L2-q*m<0
 assert min(7*p-4*u,7*q-4*v)>0
 b=2 if X==2**72 else 1
 if b==2: assert (u+v)*l-(p+q)*M>F(p+q,3*X)
 h=u+b*v; k=p+b*q
 assert 0<h*l-k*M<h*L2-k*m<F(k,3*X)
 print(X,h,k,7*k-4*h)
```

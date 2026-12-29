# Punctured core, complete branch and first-absent-prime law (transfer 584)

Source [opus July19 S411 E1/E2, full script and close-out](https://github.com/eliottcassidy2000/math/commit/58d06f36628752b5a891194bf2e51afafc6a34ee). The D=3 anomaly at N=31 is not exceptional. Extends [our previous transfer455 least-absent-prime value theorem](https://github.com/eliottcassidy2000/each-problem/commit/d6991f74b7d771479d56bdc6c314fdb311e78888), whose large-multiple range was K>=p, and [transfer582 K=2 phase theorem](https://github.com/eliottcassidy2000/each-problem/commit/160a7bf67004a705bbd4c9cc0b281013fcc928cd). The new proof resolves all small multiples, every high phase including wrapped far teeth, and every global maximizing phase.

For g>=3, integer K>=2, V={1,...,g−1,g+1,Kg}; p the least prime not dividing g. Then

    M(V)=max(1/(g+2), K/(Kg+p)).

Equivalently: if p<2K there is exactly one reflected maximizer, at t=(r−1/(Kg+p))/g, r inverse of p mod g; if p>2K, exactly the units a/(g+2) maximize. Equality p=2K is impossible for K>=2.

More strongly, at any real clearance M>1/(g+2) the complete set of feasible phases modulo reflection is as follows. For each gcd(r,g)=1, 1<=r<g, let u=r^(-1) mod g, d=u if u>=2, d=g+1 if u=1. Then
    t=(r−f)/g,
    (l+M)/K <= f <= min((l+1−M)/K, (1−gM)/d), l>=0 integer.
A tooth is nonempty iff M<=(K−d*l)/(Kg+d). It can rise above the floor iff 2K>d[(g+2)l+1]. Total Haar measure of the high set is twice the sum of actual interval lengths (length in time = f interval length/g). No enumeration in speed height or denominator is needed.

Proof: Consider M>=1/(g+2), and f=||gt||. If f>=M, [1,...,g+1] is all safe, forcing M<=1/(g+2) by circular packing. At equality this yields precisely unit grid times (as in transfer582). If f<M, reflect so t=(r−f)/g. Positive f is forced by Kg. Core packing gives M<=1/g; gcd(r,g)>1 is impossible by testing speed g/gcd(r,g). Core min is exactly (1−uf)/g by the same residue-permutation argument as transfer579. If r>=2, f<=(1−gM)/u<=2/[u(g+2)]<=1/(g+2); the phase of g+1=(r−(g+1)f)/g modulo1 lies between 1/g and 1−1/g. Thus g+1 imposes nothing new. If r=1, that displacement is (1−(g+1)f)/g. It cannot be negative with magnitude >=M since f<M and (g+1)M−1<gM. Hence it forces f<=(1−gM)/(g+1), giving effective d=g+1 instead of 1. The far speed gives ||Kf||>=M, precisely the indexed closed intervals [(l+M)/K,(l+1−M)/K]. Conversely these inequalities imply f<=1−gM<=2/(g+2) and actually f<M for M>floor because d>=2. At equality floor and d>=2, f<=M; the same residue calculation remains valid with f=M, since f<1/g; endpoint duplicates do not invalidate the direct inequalities. Thus all listed phases work. The branch-max condition follows by comparing endpoints; at its maximum the lower f endpoint equals the core clipped endpoint. In the strict high regime M<=1/g<=1/3, so upper far endpoint never makes an interval empty when the lower endpoint fits the core. Since d>=p and l>=0, the largest peak is K/(Kg+p), uniquely d=p,l=0. If p>2K every branch is strictly below floor. At unit grid times with denominator g+2 all speeds are nonzero modulo g+2 when p>2K because 2K< p<=g−1 (g>=3), and Kg≡−2K. Hence every unit phase attains floor and none other does. QED.

For K=3, g>=3, the possible least missing prime p is 2,3,5 or >=7. Therefore N=g+1 has M:
    3/(3N−1) for N even (p2)
    1/N for N odd with N≠1 mod3 (p3)
    3/(3N+2) when 6|g but 5∤g (p5)
    1/(N+1) when 30|g.
The actual F3(31) hits floor exactly because g=30 contains all primes less than 6. The apparent anomaly is compulsory. For K=2 the theorem agrees completely with GW. For g=12, p=5, K=2 floor1/14, K>=3 ceiling K/(12K+5), completing the small-K gap of the previous value result.

**Exact replay:** 392 boards g=3..30,K=2..15, every pair-sum denominator and reduced reflected time. Actual global values and complete maximizing-time sets agree. At any maximum <1/2 a pair of opposite-slope active functions is necessary, so pair sums capture every maximum. The displayed proof does not depend on this finite check.

```python
from fractions import Fraction as F
from math import gcd
checks=0
for g in range(3,31):
 for K in range(2,16):
  V=list(range(1,g))+[g+1,K*g]
  p=next(i for i in range(2,g+1) if gcd(i,g)==1)
  want=max(F(1,g+2),F(K,K*g+p))
  if p<2*K:
   r=pow(p,-1,g); t=(r-F(1,K*g+p))/g
   expected={min(t,1-t)}
  else: expected={F(a,g+2) for a in range(1,(g+2)//2+1) if gcd(a,g+2)==1}
  best=F(0); seen=set()
  for q in {v+w for j,v in enumerate(V) for w in V[j+1:]}:
   for a in range(1,q//2+1):
    val=F(min(min(v*a%q,q-v*a%q) for v in V),q)
    if val>best: best=val; seen=set()
    if val==best: seen.add(F(a,q))
  assert best==want and seen==expected,(g,K,best,want,seen,expected)
  checks+=1
print(checks) # 392
```

The cutoff 2K (not K) is the exact primorial gate for these single-hole families. This arithmetic mechanism does not universalize to arbitrary speed sets or prove prime infinitude. The archive's c-sheet branch E3 also requires the single exception actually be coprime to c, or use the reduced sheet order c/gcd(c,b), which is at least 2 if c does not divide b. And E5's singleton weighted actives reveal finite-grid rather than genuine maximization (except a tent kink). Cross-topic: [Weil's common shifted gcd clock](https://github.com/eliottcassidy2000/each-problem/commit/e41e380becea0042a5a26e93aea0d0b38a8cabaf) also retains a least unblocked divisor gate rather than conflating sieve escape and prime output. No unrestricted LRC claim.

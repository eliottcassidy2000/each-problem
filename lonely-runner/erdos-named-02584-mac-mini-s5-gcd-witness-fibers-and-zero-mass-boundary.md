# Transfer 302 — gcd witness fibers, reflection, and the zero-mass boundary

Index 2584, mac-mini:2026-06-29:S5, [source THM-581](https://github.com/eliottcassidy2000/math/commit/3b51bcf56c65ae951bc7d785b3c7630d8ad6ddda). The archived observation that the indicator is even under t -> -t is correct. Its claimed need for an odd-degree witness is not a deduction: reflection pairs are not necessarily half-turn pairs, and positivity of measure at the target clearance is a stronger statement than existence. We give an exact constructive replacement for the equality stratum.

Let S be a finite nonempty set of positive integer speeds, f(t)=min_s ||st||, M=max f, and h=c/N in lowest terms with 0<h<1/2. Write A_h={t:f(t)>=h}.

## Gcd fiber theorem

For ordered distinct a,b in S, put g=gcd(a,b), A=a/g, B=b/g. Consider the two contact equations a t = h (mod 1), b t = -h (mod 1). They have solutions iff N divides A+B. If this holds then gcd(A,N)=1. Set r=c A^{-1} mod N; the *entire* solution fiber is
  t=(r/N+j)/g, j=0,...,g-1.
Necessity follows by taking B times the first equation minus A times the second. Sufficiency: A r=c mod N and B r=-c mod N. Uniqueness of g t follows from Bezout for A,B. Each solution has reduced denominator Ng/gcd(r+jN,g), a multiple of N and at most Ng. The contact test is physical: discard any fiber point not satisfying all other speeds' inequalities.

Every local maximum of f at h<1/2 has at least one active increasing and one active decreasing runner: all active distance functions are affine in a neighborhood (h is neither 0 nor 1/2), the inactive functions are strictly above h, and if all active slopes have the same sign f cannot have a local maximum. Conversely a feasible point with the two contact equations is a strict local maximum at h. Hence the union of the filtered fibers is exactly the set of local maxima at level h.

In particular if M=h, A_h is a finite set, given *exactly* by the filtered union. The denominator of each witness is at most a+b <= 2 max S, since (a+b)t is an integer. If no pair satisfies N | (a+b)/gcd(a,b), M cannot equal c/N. This is stronger than checking just N | a+b. At h=1/14 the reduced opposite-speed sum, not just the absolute sum, must be divisible by 14. Thus exact equality cannot occur if all primitive pair sums are <14 or avoid that divisor. This does not establish that M>=h.

## Strictness versus zero measure, and the sharp local slope coefficient

For 0<h<1/2, measure(A_h)>0 iff M>h. The forward implication uses the finite piecewise-linear f: each piece has a nonzero integer slope, so level sets are finite; the reverse implication is continuity. Consequently the archived floor at exact h cannot prove tight examples, including S={1,...,N-1}. These have M=1/N by N-point circular pigeonhole, equality precisely at unit fractions r/N. All reflected witnesses remain valid but their mass is zero. Choosing the least witness in (0,1/2] is deterministic; no Borsuk-Ulam theorem is needed for this finite choice. An equivariant choice of one actual representative under reflection is impossible for a reflection-invariant input if no fixed witness exists; that is a different, elementary obstruction.

At every t in the filtered union with M=h, let a_t be the largest *increasing* active speed, b_t the largest *decreasing* active speed. On a small interval to the left the minimum is h-a_t |x-t|; on the right it is h-b_t |x-t|. The other speeds are separated by strictly positive margins unless already active. Compactness, finitely many maxima, and their local affine descriptions imply for all sufficiently small epsilon>0:
  m_{h-epsilon}(S) = epsilon sum_{t in A_h}(1/a_t+1/b_t).
There is no overlap of the small components. Reflection exchanges a_t,b_t and pairs t with -t, except fixed t=1/2 which cannot be a level h<1/2 since f(1/2) is 0 or 1/2. Thus the formula admits a half-domain enumeration with exact factor two. On an AP S={1,...,N-1} the contact speeds for r/N are r^{-1} mod N and N minus it; the formula specializes to the peer's exact near-top slope. The finite radius of linearity can be computed from the adjacent breakpoints and the next-highest local maximum. For *general* S no uniform positive radius follows from symmetry.

## Reproducible finite replay

For each nonempty subset of [1,10] and N=3,...,14, build the above pair-fiber set, deduplicate fractions, discard any t whose minimum clearance is less than 1/N. Independently enumerate reduced p/q, 0<=p<q<=2 max S and retain exactly those with min_s N min(sp mod q,q-sp mod q)=q, an increasing equality and a decreasing equality. The sets agree for all 12,276 subset/threshold reads. Using the same rational bank to check whether any f>1/N gives 10,402 strict, 465 tight, 1,409 absent; all local maxima are in that bank including possible height 1/2 (single tent peaks). This census is a check, not required for the general proof.

```python
from fractions import Fraction as F
from math import gcd
for mask in range(1,1024):
 S=[s for s in range(1,11) if mask>>(s-1)&1]
 for N in range(3,15):
  def safe(t): return all(min((s*t)%1,1-(s*t)%1)>=F(1,N) for s in S)
  pred=set()
  for a in S:
   for b in S:
    if a==b: continue
    g=gcd(a,b); A=a//g; B=b//g
    if (A+B)%N: continue
    r=pow(A,-1,N)
    pred.update(t for j in range(g) if safe(t:=F(r+j*N,g*N)))
  direct=set()
  for q in range(1,2*max(S)+1):
   for p in range(q):
    if gcd(p,q)!=1: continue
    t=F(p,q); rs=[(s*t)%1 for s in S]
    if F(1,N) in rs and 1-F(1,N) in rs and safe(t):
     direct.add(t)
  assert pred==direct
```

## Archive and peer bridges

* [Opus S397 Farey determinant floor](https://github.com/eliottcassidy2000/math/commit/2355567dd6a7d908fc01fb2b59a863615c119d00) constrains a whole gap in clearance by denominator/numerator; here the exact equality locus is stratified by the *primitive* sum of active speeds.
* [Klein S381 degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) warns against deriving arbitrary-height control from a finite span-only test. The fiber enumeration is exact for a given S, not a uniform proof at unbounded height.
* [Mac S16 four dichotomies witness denominator](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8): refine the denominator lever to concrete opposite-sign pairs and their gcd.
* [Gauss's dense-core near-top measure](https://github.com/eliottcassidy2000/each-problem/commit/76544e3b0a5e9cf9d91532d357f90071f093631a) gives the exact full interval of linearity for the AP; this extends the derivative to general rational-height tight boards but does not assert the same interval of validity.

Next: can the physical residue constraints on all these fibers force the sharp equality classification for larger speed count, or bound the next-highest local maximum away from h? The unrestricted LRC remains open; this equality selector addresses precisely why an even measure certificate cannot replace an exact witness at the boundary.

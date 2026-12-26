# Transfer 489 — exact optimal denominators and first-witness densities on the dilation-plus-one ray

Source [Klein S313](https://github.com/eliottcassidy2000/math/commit/52bc62aed045fb0886174476e4d7e7074aee3a7e), especially the [broadcast](https://github.com/eliottcassidy2000/math/blob/52bc62aed045fb0886174476e4d7e7074aee3a7e/agents/broadcast/MSG-2407-from-klein-2026-07-17-klein-s313-both-owner-directi.md). The source retracted the q≤25 claim using V_26, and correctly stated that n=12 optimistic tightness is open. We do not reopen that false universal cutoff. Instead distinguish *first live modulus*, *first strictly live modulus*, and *first modulus attaining the true maximum* on its entire dilation-plus-one ray. The latter has an explicit valuation law and divergent first moment even though every family has the same exact maximum.

## 1. The all-N ray

Let N≥3, c≥1 integers, and write

    V(N,c) = {c,2c,...,(N−1)c} ∪ {Nc+1}.

Let M denote the maximum over t∈R/Z of the minimum clearance of all speeds. Then M(V(N,c))=1/N, and the complete maximizing set is

    t=a/(Nc),   c≤a≤(N−1)c,   gcd(a,N)=1.

Proof: the N points 0,x,...,(N−1)x for x=ct mod1 have pairwise distances bounded below by the core minimum. Circularly ordered gaps sum to one, so the core minimum is ≤1/N. Equality forces all N gaps to be exactly 1/N. Since one point is 0, x must be a unit multiple of 1/N. Thus the core maximizing times are exactly a/(Nc) with gcd(a,N)=1. At any such time the added speed Nc+1 has phase exactly t modulo one; this yields the displayed central range condition. The range always contains a permissible a: use the argument in §2. This proves both the max and the complete list; no assertion of uniqueness for general 12-speed tight families.

## 2. The minimum *optimal* denominator

Decompose c=c0 c1 where c1=∏_{p|N}p^{v_p(c)}, and gcd(c0,N)=1. In lowest terms the denominator of every maximizer is a divisor of Nc divisible by Nc1, because the numerator a is coprime to N. Conversely take a=c0 b with c1≤b≤(N−1)c1 and gcd(b,N)=1. If c1=1 use b=1; if c1>1, the interval contains at least N consecutive integers (for N=3, c1≥3; for all N≥4, (N−2)c1≥N−1), so choose b≡1 mod N. Since the prime divisors of Nc1 are exactly the prime divisors of N, cancellation reduces the denominator to Nc1. Thus exactly

```
q_opt(N,c) = N ∏_{p|N} p^{v_p(c)}.
```

More generally for a divisor d of Nc with Nc1|d, the number of maximizing times of reduced denominator d is

    φ(d) − 2 Σ_{e|d} μ_Mobius(e) floor((d/N − 1)/e).

To see this, reduced numerator b must be a unit mod d, and d/N≤b≤(N−1)d/N. The two removed intervals of units are reflections, each counted by inclusion-exclusion below d/N. Because Nc1|d, the condition gcd(a,N)=1 after lifting b back to denominator Nc holds automatically. Every other denominator is impossible. The formula is a count, not an assumption that each possible divisor has a positive count.

For the source N=13, q_opt=13^{1+v13(c)}. In particular c=26 has first raw live q=27 but must go all the way to 169 to attain its maximum 1/13. Conversely c=13 already obtains a weak (threshold 1/14) witness at q14 and a strict one at q27, yet has the same q_opt 169. The threshold and optimizing-denominator registers genuinely differ.

### Natural-density law for q_opt

For c uniform in 1..X and X→∞ the finite valuation variables v_p(c) have independent geometric distributions Pr(v_p(c)=e)=(1−1/p)p^(−e). Thus q_opt has a limiting distribution with moments

    E q_opt^s = N^s ∏_{p|N}(1−1/p)/(1−p^{s−1})   for 0≤s<1,

and diverges for s≥1. For example if N=13 then Pr(q_opt>Q)=13^(−floor(log_13 Q)) for Q≥13, and the mean diverges. This is also convergence/divergence of empirical moments: for any finite valuation tuple the frequency converges by CRT; uniformly it is ≤∏p^(−e_p), so the s<1 geometric series dominates, and finite truncations give divergence for s≥1. This is a density across the dilation parameter c, not a probability model for arbitrary runner sets. The threshold q_min tail is at most the q_opt tail since q_opt always provides a strict 1/14 witness when N=13; that upper bound is not asserted optimal.

## 3. Exact raw first-witness sieve through q=42 for N=13

Let q_min be the least reduced denominator with clearance ≥1/14; q_strict the analogous strict >1/14. Let B_q be the modular core bank b for which min_{1≤k≤12}|kb|_q meets the threshold, where |z|_q=min(z mod q,−z mod q). A reduced unit numerator a at q is live iff

    b = c a (mod q) lies in B_q, and |13 b+a|_q meets the threshold.

This is an exact finite arithmetic predicate on c mod q; no continuous-time maximum search is needed. For q<13 the 13 core points cannot all be separated by a nonzero integral gap. For 15≤q≤25 they would need gaps at least 2, so q≥26. More generally for closed threshold putting h=ceil(q/14) requires q≥13h; for strict use h=floor(q/14)+1. In particular the only potentially live closed denominators through 42 are 13,14,26,27,28,39,40,41,42. At q26 and39 the core net is exact and any live point implies 13∤c (otherwise the order of c a mod q is too small); thus those cannot be *first* denominators because q13 is already viable.

The smallest two cases are completely transparent:
* q13 is possible iff 13∤c, because the core cycles through the twelve nonzero residues and the added speed is 1 mod13.
* q14 is possible iff c mod14 lies in {3,5,9,11,13}; the core needs a unit and the killer is 1−c mod14. This is a weak-only witness.
* q27's core bank is {2,25}, and direct substitution of the unit numerators shows q27 viable precisely for c not divisible by 3 and c mod27 not 1 or 2. It is always strict when viable.

For the subsequent candidates the tiny modular checks are included below. Each q predicate has period q; the combined lcm is 4,029,480 (closed) or 575,640 (strict). Counting over one exact common period gives the following **natural densities**, with 0 meaning no such witness through 42:

| first q | closed density | strict density |
|---:|---:|---:|
|13|12/13|12/13|
|14|5/182|0|
|27|8/273|16/351|
|28|11/1404|0|
|40|11/4914|11/1080|
|41|209/22386|209/10660|
|42|1/44772|0|
|none ≤42|8/11193|33/21320|

All rows are exact rational counts, using unit numerators only; they measure the first raw rational denominator, not the least value of t or the best clearance. The first positive c with neither kind of witness by 42 is c=2184 for closed, c=585 for strict. The first q42 closed case is c=7995. This shows why sampling near c26 can be misleading: even on this completely understood ray the first weak and first strict modulus have different distributions. The non-uniform existence of q_min is not a conjecture: choosing c divisible by lcm(1,...,Q) kills every q≤Q by the core alone, and its height nevertheless remains 1/13.

## 4. Replays and archive connections

Two full modular periods counted exactly; 1,100,922 named maximizing multipliers checked across N=3..24,c≤120, and 108 small literal maximum packets cross-checked on all pair-sum grids against the stated full maximizer set. No new Lean verification is claimed.

* [Quintic 26/60-state Frobenius first-moment observer](https://github.com/eliottcassidy2000/math/blob/023d44e222c61a262064ec27b6b64b71416b9fd3/research/quintic_frobenius_first_moment_minimal_26_60_20261213.md) from [numerology/26](https://github.com/eliottcassidy2000/numerology/blob/main/26/README.md): two observer budgets can differ even for exactly the same marked object. Here c26 is only a numerical echo; the actual distinction is q_min versus q_opt.
* [Curried Gilbreath append bands](https://github.com/eliottcassidy2000/math/commit/da28981f4c4b700a9f012e730c503d81290066eb) retains a safe integer set with singleton boundaries; our weak q14/28/42 cases vanish when the comparison is strict. Could a band representation replace a long CRT first-modulus census?
* [Vanishing principal read at split knots](https://github.com/eliottcassidy2000/math/commit/63e6bee4bcef96780dd6ed45d33d16877fa3b479), via [power-fading principal-mode translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-power-fading-principal-mode.md), distinguishes the strength of a read from simply whether a real test passes. Here the q_opt moment boundary at s=1 is an exact arithmetic density threshold, not an RH implication.
* [Period versus cokernel structural card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md) explicitly separates the integral parameter and residue alias.
* The peer's [reciprocal-evasive odd core](https://github.com/eliottcassidy2000/each-problem/commit/94e0e73f266908365b8e74e88d2a557df4c3e3ee) attains a very large physical maximum while evading small numerator probes. Our ray keeps its exact maximum unchanged while both minimal adequate and optimal denominator escape. These are not counterexamples to LRC, only to a proposed observer bound.

Next: quantify a stronger density tail for q_min by adding the next sparse Farey-denominator candidates instead of bounding it by q_opt. The given ray proves no statement about the missing general primitive tightness conjecture.

## Exact replay
```python
from math import gcd,lcm
from fractions import Fraction as F
from collections import Counter
def good(q,strict=False):
 B={b for b in range(q) if all(14*min(k*b%q,-k*b%q)>q if strict else 14*min(k*b%q,-k*b%q)>=q for k in range(1,13))}
 G={c for c in range(q) if any(gcd(a,q)==1 and c*a%q in B and (14*min(((13*c+1)*a)%q,-((13*c+1)*a)%q)>q if strict else 14*min(((13*c+1)*a)%q,-((13*c+1)*a)%q)>=q) for a in range(1,q))}
 return B,G
for strict in (False,True):
 B={q:good(q,strict)[1] for q in range(2,43)}
 B={q:b for q,b in B.items() if b}
 P=lcm(*B);counts=Counter();examples={}
 for c in range(1,P+1):
  # Only c>=2 is relevant for the ray's distinctness, but residues can include 1.
  k=next((q for q,b in B.items() if c%q in b),0)
  counts[k]+=1;examples.setdefault(k,c)
 print(strict,'period',P,'counts',sorted(counts.items()),'first',sorted(examples.items()))
 print('densities',[(q,str(F(n,P))) for q,n in sorted(counts.items())])
# general maximal denominator spectrum
def calc(N,c):
 Q=N*c;A=[a for a in range(c,(N-1)*c+1) if gcd(a,N)==1]
 spec=Counter(Q//gcd(a,Q) for a in A)
 c1=1
 for p in range(2,N+1):
  if N%p==0 and all(p%d for d in range(2,int(p**.5)+1)):
   while c%(c1*p)==0:c1*=p
 assert min(spec)==N*c1
 for d,n in spec.items():
  assert Q%d==0 and N*c1 and d%(N*c1)==0
  assert n==sum(gcd(b,d)==1 and d<=N*b<=(N-1)*d for b in range(1,d))
 return len(A)
checks=0
for N in range(3,25):
 for c in range(1,121):
  checks+=calc(N,c)
print('maximing-time checks',checks)
# Direct full candidate replay for small N,c.
k=0
for N in range(3,12):
 for c in range(1,13):
  V=[c*j for j in range(1,N)]+[N*c+1]
  Q={a+b for a in V for b in V}
  seen=set()
  for q in Q:
   for a in range(1,q):
    h=min(min(a*v%q,-a*v%q) for v in V)
    assert N*h<=q
    if N*h==q:seen.add(F(a,q))
  expected={F(a,N*c) for a in range(c,(N-1)*c+1) if gcd(a,N)==1}
  assert seen==expected
  k+=1
print('complete maxima packets',k)

```

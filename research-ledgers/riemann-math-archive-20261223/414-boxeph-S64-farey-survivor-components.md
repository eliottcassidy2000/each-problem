# Transfer 414 / 5047 — Boxeph S64: Farey rather than sporadic survivor columns

Source [LEM-035 and actual carry analysis](https://github.com/eliottcassidy2000/math/commit/7b4483d37bd4fde1a8e3552488e614313ed3f44f). Its family70 r=1 clean progression and r=M/6 boundary rescue are correct. Its finite M=11,12 examples are part of a whole rational interval, as Transfer 413 proved. Here generalize beyond seven: prove that the apparent slack slot is never used in an open cell of the consecutive core, classify two all-order maximal families, give sharp finite prime evidence and an exact counting method.

## 1. Slack disappears on the consecutive core

For any q≥3 let E={1,...,q−1,qm}, where m≥1. At the large owner's class-zero crossing t=k/(qm), put y=q t=k/m. Its left bin is q−1; the other bins are ceil(fy)-1 mod q, f=1,...,q−1. Split [0,q] by the cuts j/f (f≤q−1), using left-open, right-closed cells for left limits. On each open cell the slow bins are floor(fy) mod q.

Claim: on an open cell, survival is equivalent to the q−1 slow bins being a **permutation of 1,...,q−1**. The naive slack condition asks that no slow bin be 0 and every bin 1,...,q−2 occur. If the last bin q−1 is also absent, write x=y/q. All fractional parts {f x} for 1≤f≤q−1 would be strictly between 1/q and 1−1/q (no cell boundary). The q points {0,x,2x,...,(q−1)x} would then have every circular pair distance strictly more than 1/q, as each difference has multiplier 1≤f≤q−1. Their q successive circular gaps sum to one, contradiction. Therefore q−1 is occupied, and the q−1 slow labels are all distinct. This holds for every q, prime or composite.

Consequence: every successful open cell is an entire maximal component. At its right cut one or more slow labels change by +1 mod q. If both sides were permutations, the set of changed bins would be invariant under cyclic shift +1. This is impossible: a nonempty invariant set must be all q bins, whereas bin 0 is never among the changing old positions. Similarly a successful cell cannot be joined to another from the left. Thus each component is exactly one Farey cell of order q−1 on [0,q], not a cluster of merged cells. Both endpoints have denominators at most q−1. The large owner retains exactly the strictly interior grid points; a successful right endpoint is intrinsically an exit but a smaller runner also changes there.

## 2. Two disjoint (apart from one common cell) uniform component families

Write n=q−1.

**Clean family.** For each unit a modulo q, a=1,...,q−1, the cell (a,a+1/n] is successful: for y in its interior floor(fy)=f a, and residues permute the nonzero labels. It is a Farey cell since the determinant of its bounding fractions is one and their denominators sum to n+1. Its right endpoint has denominator n.

**Inverse/Farey family.** For every j∈{1,...,n−1} coprime to n, set u=j^(-1) mod n in [1,n−1]. Then the cell

    (q j/n - 1/(n u), q j/n]

is successful. At B=qj/n, x=j/n. For f=1,...,n−1, the fractional parts {f x}=r_f/n are the permutation of 1/n,...,(n−1)/n. Their q-bin labels just before B are r_f (because q r_f/n = r_f+r_f/n). The final runner f=n is in bin n just before B. Hence the cell immediately to the left of B is successful. Its exact width is 1/(nu): for f≤n−1 the preceding cut is distance r_f/(nf), and r_f u≡f mod n, so r_f u≥f. Equality is attained at f=u. For f=n the preceding cut is distance 1/n, no closer. This proves the formula without a search. Right numerator qj is coprime to n.

The two collections coincide only at j=a=1: equality of right endpoints requires na+1=qj, hence j≡1 mod n and a=1. All others are disjoint maximal cells by section 1. Thus for every q there are at least phi(q)+phi(q−1)−1 successful cells and their total y-length is at least

    [phi(q)-1 + sum_(u∈U_(q−1)) 1/u]/(q−1).

Normalized crossing density is this length divided by q. This identifies the archived q=7 sporadic component as j=q−2, u=q−2, with length 1/[(q−1)(q−2)]. Its complete column is (q−1−1/(q−2), q−1−1/(q−1)], not merely one integer residue at two isolated M.

For every such cell (a,b], the intrinsic survivor count at scale m is floor(mb)−floor(ma). The attributed count is ceil(mb)−1−floor(ma), with one removed precisely if n divides m. These formulas give explicit lower bounds on both survivor counts for every q,m. More generally, the same formula works for every successful Farey cell, with right endpoint denominator d replacing n.

At composite q the lower bound can be strict: q=6 has one additional component (13/3,22/5]. For prime q=3,...,73 our exact sweep found no additional component (20 prime sizes, plus other q through 20). The separate sweep through every q≤100 found every successful right endpoint satisfies nB∈Z. These are finite observations, not a proof of either all-prime completeness or all-order right-endpoint denominator. The next question is to prove them or find the first counterexample. For any odd prime q and right endpoint B=j/d, a necessary test follows from the permutation sum: sum_(f=1)^(q−1)(1+((fj−1) mod d)) ≡0 mod q, since d times the sum of the left labels equals j q(q−1)/2 minus that residue sum. The test excluded all d<q−1 for every odd prime through149 in an exact scan; an all-order proof is still needed.

## 3. Replay

The source's full carry formula is equivalent to the following exact sweep. It handles simultaneous changes together and never attributes a fractional boundary to just one of its co-owners. The first run reported 603,144 distinct cut events across q≤20 and prime q≤73. The separate q≤100 run returned no counterexample to right-endpoint denominator. The moment-sum scan is included below. No new Lean kernel claim.

```python
from fractions import Fraction as F
from collections import defaultdict
from math import gcd,isqrt
def prime(q):
 return q>=2 and all(q%d for d in range(2,isqrt(q)+1))
def components(q):
 events=defaultdict(list)
 for f in range(1,q):
  for j in range(1,q*f+1):events[F(j,f)].append(f)
 bins=[0]*q;bins[0]=q-1;bins[-1]+=1
 pos=[0]*q;good=False;I=[]
 for y,fs in sorted(events.items()):
  old=good
  for f in fs:
   bins[pos[f]]-=1;pos[f]=(pos[f]+1)%q;bins[pos[f]]+=1
  good=bins[0]==0 and all(bins[1:])
  if good and not old:lo=y
  if old and not good:I.append((lo,y))
 return set(I),len(events)
def predicted(q):
 n=q-1
 return {(F(a),F(a)+F(1,n)) for a in range(1,q) if gcd(a,q)==1}|{
 (F(q*j,n)-F(1,n*pow(j,-1,n)),F(q*j,n))
 for j in range(1,n) if gcd(j,n)==1}
checks=0
for q in range(3,74):
 if q>20 and not prime(q):continue
 A,num=components(q);B=predicted(q);checks+=num
 assert B<=A
 if prime(q):assert A==B
 if q==6:assert A-B=={(F(13,3),F(22,5))}
assert checks==603144
# Separate all-size scan; takes longer.
for q in range(3,101):
 A,_=components(q)
 assert all((q-1)%b.denominator==0 for a,b in A)
for q in range(5,150,2):
 if not prime(q):continue
 for d in range(1,q-1):
  a,b=divmod(q-1,d)
  for j in range(1,d+1):
   if gcd(j,d)==1:
    S=a*d*(d+1)//2+sum(((f*j-1)%d)+1 for f in range(1,b+1))
    assert S%q
```

## 4. Fresh cross-archive connections

- [Coupled denominator rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) and its [multi-clock theorem](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3): continuous scale does not recover finite components; our Farey intervals and the grid denominator give separate geometry and attribution.
- [N31 populated D4 slack-one rung](https://github.com/eliottcassidy2000/math/blob/5b4ab97be70bba7a9b2f1231fb053a1770972221/01-canon/theorems/THM-1256-N31-populated-D4-rung-and-Dgraded-gate.md), from [numerology/31](https://github.com/eliottcassidy2000/numerology/blob/main/31/README.md): a real slack rung survives there, whereas the apparent slack slot in our consecutive-core circle is impossible by pair distances. The occurrence is not an equivalence.
- [Golay octad exterior parity at 23 and 31](https://github.com/eliottcassidy2000/math/blob/f5d54e9568204aa2fac704031d16ca93f485d79a/research/paley-golay-octad-exterior-parity-at-23-and-31.md): low-prime template stability can break at a later prime; hence the prime completeness remains explicit finite evidence.
- [Translations proper-coset label budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md): a coverage equality can force disjointness on actual labels. The q circular gaps replace the subspace count in this proof; no GRH inference.
- Peer [valuation gate compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798248813084459) uses the actual free bit to locate a first mismatch. The inverse u in our Farey family locates exactly the first impending core cut; the cell length is a physical minimum, not a generic CRT assumption. Can the permutation sum constraint and a complementary f ↔ q−f pairing close the remaining prime case?

No unrestricted LRC or Collatz proof follows.

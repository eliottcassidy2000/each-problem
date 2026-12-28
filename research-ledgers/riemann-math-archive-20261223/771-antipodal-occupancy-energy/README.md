# Transfer 771 — the full antipodal energy register and the collision-free F3 law

Source [opus S412, HYP-8060](https://github.com/eliottcassidy2000/math/commit/bf7b729e730d35100de08d77bf1061ceeb0cee63). The archived observations are the fixed GW four-triangle deficit, the strict F3 phase law at odd ungated N, and the single colliding pair at GW. Credit is retained to the canonical s470/s577 incomplete-round-tournament and antipodal-tie census cited in S412. The previous [one-hole theorem](https://github.com/eliottcassidy2000/each-problem/commit/802e0d9350695c2ff6b44077802a35ad55368408) proves the F3 phase/value law and the canonical four-triangle calculation. Rather than recertify those alone, we now classify every collision layout of a marked grid with zero reflection-averaged deficit, and show that strict F3 has *no* triangle deficit even without any antipodal ties.

## 1. Exact even-grid reflection energy, arbitrary occupancies

Let Q=2h, and place Q named points on the Q-site uniform circular grid with integral occupancies n_0,...,n_(Q-1)>=0, sum n_j=Q. Orient the half-turn comparator strictly in the forward open semicircle, and resolve both coincident and antipodal ties by any fixed common total label order. Use the same order after reflecting every phase. The maximum triangle count on Q vertices is Cmax=Q(Q^2-4)/24.

For each antipodal group j=0,...,h-1 put

    t_j=n_j+n_(j+h),   a_j=n_j-n_(j+h),
    sigma_j=sum_(k>j) a_k - sum_(k<j) a_k.

The mean of the two triangle deficits at the original and reflected phase configurations is exactly

    Dbar = [sum_j t_j sigma_j^2
            + sum_j t_j(t_j^2-1)/3 - Q]/8.              (1)

This is a marked quadratic energy plus a tie-size correction, not an approximation. A point at phase j has strict external score sigma_j, one at phase j+h has its negative. All t_j tied points are ordered transitively by labels, with score contributions t_j+1-2r for ranks r. Their squares sum to t_j(t_j^2-1)/3. Reflection negates the strict score at each physical name and leaves its tied score unchanged, so the cross term cancels in the average. Summing squared scores and using c3=Q(Q^2-1)/24-sum_i score_i^2/8 gives (1).

**Zero-deficit rigidity.** If h is even, Dbar=0 iff the occupancy is the uniform grid. If h is odd, there are precisely three possibilities: the uniform grid, or doubling every even site and deleting every odd site, or the other parity choice.

Proof: on the nonnegative integers g(t)=t(t^2-1)/3 is convex with forward difference t(t+1). Since sum t_j=2h, sum g(t_j)>=2h=Q, with equality iff every t_j=2. Both terms in (1) are then nonnegative and zero forces every sigma_j=0. The identity

    sigma_(j+1)-sigma_j=-(a_j+a_(j+1))

gives a_j=(-1)^j a_0. Also sigma_0=sum_(k>=1) a_k=0. For even h this forces a_0=0. For odd h any constant alternating a_0 in {-2,0,2} works, since each group has total 2. Translating back gives exactly the three listed grids. In particular on a Q=14 grid, seven physical moves (not two, and not one) can conceal the entire reflection statistic. On Q with h even no nonuniform occupancy is invisible at all.

In fact every positive Dbar is at least 1. If all t_j=2, put b_j=a_j/2; the energy is a sum of integer squares of signed prefix/suffix differences of b. Otherwise the tie-size surplus in (1) is at least 4. If it is only 4 the group sizes must have one 1 and one 3 instead of two 2s; their strict scores are odd because sigma_j≡a_j≡t_j mod2, contributing at least 1+3=4 to the first term. Any group-size profile further from 2 incurs surplus at least 8 by successive discrete convexity. Thus no positive deficit lies strictly between 0 and 1.

### Named recovery versus scalar collapse

With all t_j positive, the named score difference across reflection reveals sigma_j up to the known orientation of its phase half, as (score_i(original)-score_i(reflected))/2. The recurrence above then reconstructs all a_j from one initial value and sigma_0. If h is even the initial value is uniquely determined; if h is odd the sole ambiguity is addition of an alternating sequence, constrained by integrality, parity and |a_j|<=t_j. Thus the zero case's odd alternating profile is the precise kernel of the strict register, not a general nonidentifiability of marked occupancies. Scalar Dbar loses substantially more.

## 2. Exactly two moved marks: sharp minimum and equality configurations

Require two distinct original deleted sites, and two additions at sites not deleted (they may coincide), so the genuine occupancy change is two moves, with no cancelled substitution. For h>=3 the minimum reflection-averaged deficit is **1**, attained by exactly 4h distinct occupancy vectors. No two-move grid can have Dbar=0. For h=2 the minimum is 2.

Derive the lower bound and classification as follows. If all groups have size 2, two moves mean b=a/2 has exactly two nonzero entries ±1. For equal signs at indices i<j, Dbar=2+4(h-(j-i)-1); for opposite signs, Dbar=2+4(j-i-1), directly from their signed prefix/suffix differences. Hence Dbar>=2.

If group sizes are not all balanced, Dbar>=1 by section 1, and equality requires one singleton group, one triple group and all other groups size 2, with strict scores ±1 at the odd groups and zero elsewhere. With two true moves, there are two possibilities: the triple group contains three copies of one phase and zero of its antipode (so its imbalance is ±3 and singleton strict score has magnitude 3, impossible for equality), or the singleton and triple groups have imbalances ±1 and a third group of size 2 has imbalance ±2. All other groups have imbalance zero. Extend a and sigma antiperiodically across the half-grid index boundary. At the marked ±2 group its two neighbors must have imbalance of magnitude 1, because its strict score is zero, and sigma_(j+1)-sigma_j=-(a_j+a_(j+1)) would otherwise force strict score magnitude 2 at a balanced unmarked neighbor. Thus the three marked groups are consecutive in the circular half-grid, with the balanced-but-moved group in the middle. Rotate this triple into positions 0,1,2; sigma_1=0 forces the outer signs equal, and the endpoint strict-score magnitudes force the middle sign opposite. The imbalances are (+1,-2,+1) or (-1,+2,-1). They meet all constraints (strict score 0 outside the triple and magnitude 1 at the endpoints).

There are h choices of middle group, two assignments of singleton/triple to its two neighbors, and two sign choices in this oriented chart. Each determines one distinct occupancy vector, hence exactly 4h. At h=2 no such triple exists; a direct examination of the remaining group sizes gives deficit >=2, and two opposite-pair moves give 2. This is an exact sharp answer to Transfer 768's question about compensation between two moves. Compensation can make the deficit smaller than the sum of the two individual deficits, but not zero. For example the two copies at neighboring phases 1,h+1 after moving 0,h-1 yield the minimal deficit 1 for every h>=3.

## 3. Odd-grid single moves and strict one-hole phases

For an odd uniform grid of size Q=2h+1, remove one mark x and duplicate y at circular distance d=min((y-x) mod Q,(x-y) mod Q), 0<=d<=h. The triangle deficit relative to Q(Q^2-1)/24 is **exactly d** for every fixed label order, even without reflection averaging. Indeed rotate x=0,y=d. For d>0 the only ties are the coincident pair at y. The strict score of an ordinary point changes by f(d-z)-f(-z), where f is +1 on 1..h, -1 on h+1..2h and zero at 0. Exactly d-1 ordinary points z=1..d-1 have score +2 and d ordinary points z=h+1..h+d have score -2. Both duplicated points at y have strict score +1 and acquire tied contributions ±1, so their final squared scores sum to 4. Thus total square energy is 4(2d-1)+4=8d. The no-move case is regular with deficit zero.

Apply this to the plateau from [Transfer 770](https://github.com/eliottcassidy2000/each-problem/commit/802e0d9350695c2ff6b44077802a35ad55368408). With Q=q+l+1, q omitted and qm added, the primitive phase u/Q has a single displaced mark from x=- (l+1)u to y=-m(l+1)u modulo Q. At a plateau m(l+1)<p<=q+1, so the residue y is nonzero and distinct from x; the base contains every other residue. There is precisely one missing site and one duplicated site (one coincident label pair). The odd-grid deficit is the folded distance of (m-1)(l+1)u mod Q; for even Q the reflection law of Transfer 768 applies. In a strict branch the maximizing phase has reduced denominator qm+p greater than every speed (since p>l and m>=2); no two physical positions, including 0, coincide. Thus the collision-pair signature distinguishes the plateau from its strict escapes for the entire named family, not arbitrary tight sets.

### F3 non-gated odd row has maximal triangle count without ties

Let F3(N)={1,...,N-2,N,3(N-1)} for odd N>=5 with N not congruent to 1 mod 3. In the previous theorem q=N-1, l=1, p=3,m=3 gives M=1/N and exactly two reflected phases. For N≡0 mod3 the numerator N+1 over 3N has (N-1)(N+1)≡-1 mod3N, and for N≡2 mod3 numerator N-1 has (N-1)^2≡1 mod3N. These are exactly the claimed source representatives, with their actual reflected mates (not both plus/minus candidates simultaneously for the same N).

There is a sharper structural law: **the F3 observer at either strict maximizing phase is a near-regular tournament with maximum cyclic-triangle count.** Its reduced denominator 3N is odd and exceeds every speed, so no coincidence or antipodal tie can occur. Choose a=N+1 for N≡0 mod3, or the reflected numerator a=2N+1 for N≡2 mod3. Sorted residues of the speeds including observer 0 fall into three bands:

- N≡0 mod3: 0,3,...,N; N+1,N+4,...,2N-2; 2N+2,2N+5,...,3N-4; then 3N-3 (tail).
- N≡2 mod3: 0,3,...,N-2; N+2,N+5,...,2N; 2N+1,2N+4,...,3N-4; then 3N-3.

The circular gaps are exactly two of length 1, one of length 4, and N-2 of length 3. The count is N+1 points. Let h=(N+1)/2. Any h-1 consecutive gaps span at most 3(h-1)+1 < 3N/2, and by complement any h+1 gaps span more than 3N/2. Each point thus beats exactly h-1 or h others, proving the maximal cyclic-triangle count. This recovers the same near-regularity as AP but with a different *literal* gap deck and no antipodal ties. The binary diameter orientation is readable too: a site beats its h-th successor iff its h-gap window includes both short gaps, or exactly one short gap and not the long gap. This is immediate from the baseline span 3h and the deviation charge -2,-2,+1, since half circumference is 3h-3/2. The source's plateau noise is therefore not an all-purpose certificate of small clearance: the strict escape can itself be perfectly score-regular.

## 4. Supporting archive lenses and peer bridge

- [Abstract structures: exact antipodal variance read budget](https://github.com/eliottcassidy2000/abstract-structures/commit/d8c2ce9dd452a136589fbc56fe285df3e2b700e4) combines physical antipodal constraints with discrete convex energy. Here the half-grid imbalance is explicit, with an exact alternating kernel instead of a generic lower bound.
- [Numerology: seven-carrier prime-lift collision](https://github.com/eliottcassidy2000/numerology/commit/523a04bf1d83125edd336e17ab2ab33ca7594824) retains carrier and residual names rather than matching scalar ratios. Our two move variants meet one energy value for 4h distinct marked occupancies; this is a different collision count, not an identification of the two settings.
- [Translations: sector covariance parity blocks](https://github.com/eliottcassidy2000/translations/commit/247d972f7628e9739d82c9094232aaf6d8b8cd63) restores the marked reflection decomposition before deleting an anchor, just as the sign-odd score register and sign-even tie register must remain separate before averaging.
- [Peer: exact missing-12 two-tail cover](https://github.com/eliottcassidy2000/each-problem/commit/66d080a9942f5345e2031db94ebc80d213fb0ece) demonstrates the physical distinction between isolated phases and strict intervals. In the one-hole chart of Transfer 770, any nonmultiple replacement of the deleted q with q>half the largest original speed is strictly above its ordinary AP floor: phase 1/q works for every nonmultiple extra and all base speeds other than q. For deletions at or below half the largest speed, larger multiples already occur in the base, so this particular argument cannot rule those out. That remaining nonmultiple question is not silently claimed solved.

The source's three observations are now proved for their precise named families and extended to a sharp collision classification. No unrestricted LRC or tournament reconstruction claim is made.

## Exact replay

Executed: 99,310 occupancy compositions through Q=10; 197,322 two-move genuine occupancy choices on Q=6..24; 2,595 direct fixed-order odd/even move checks through Q=100; 332 strict F3 gap decks through N=999. No mismatch.
```python
from itertools import combinations,combinations_with_replacement
from fractions import Fraction as F
from math import gcd
import random
def energy(n):
 h=len(n)//2;t=[n[i]+n[i+h] for i in range(h)];a=[n[i]-n[i+h] for i in range(h)]
 S=sum(a);p=0;E=0
 for i in range(h):
  sig=S-2*p-a[i];p+=a[i]
  E+=t[i]*sig*sig+t[i]*(t[i]*t[i]-1)//3
 return E-2*h # 8* averaged deficit
def compositions(n,k):
 if k==1:yield(n,);return
 for i in range(n+1):
  for v in compositions(n-i,k-1):yield(i,)+v
full=0
for h in range(2,6):
 Q=2*h
 zeros=[]
 for n in compositions(Q,Q):
  d=energy(n);assert d>=0
  if d==0:zeros.append(n)
  else:assert d>=8
  full+=1
 predicted=[(1,)*Q]
 if h%2:
  predicted+=[tuple(2*((j+a)%2) for j in range(Q)) for a in (0,1)]
 assert sorted(zeros)==sorted(predicted)
print('all occupancy compositions',full,flush=True)
two=0
for h in range(3,13):
 Q=2*h;mn=10**10;cnt=0
 for a,b in combinations(range(Q),2):
  for c,d in combinations_with_replacement([i for i in range(Q) if i not in (a,b)],2):
   n=[1]*Q;n[a]-=1;n[b]-=1;n[c]+=1;n[d]+=1
   E=energy(n)
   if E<mn:mn=E;cnt=1
   elif E==mn:cnt+=1
   two+=1
 assert mn==8 and cnt==4*h,(h,mn,cnt)
print('two-move occupancies',two,flush=True)
# Literal scores and reflection averaging, including odd grid single moves.
def scores(P,Q,order):
 s=[0]*len(P)
 for z,i in enumerate(order):
  for j in order[z+1:]:
   d=(P[j]-P[i])%Q
   v=1 if 2*d<=Q else -1
   s[i]+=v;s[j]-=v
 return sum(a*a for a in s)
rng=random.Random(771)
checks=0
for Q in range(4,101):
 for d in range(Q//2+1):
  P=list(range(1,Q))+[d];order=list(range(Q));rng.shuffle(order)
  e1=scores(P,Q,order);e2=scores([-x%Q for x in P],Q,order)
  if Q%2:assert e1==e2==8*d
  else:assert e1+e2==2*Q+16*(d-(d==Q//2))
  checks+=1
print('literal odd/even grid move tests',checks,flush=True)
# F3 strict witness residue gaps, near-regularity.
nf=0
for N in range(5,1001,2):
 if N%3==1:continue
 Q=3*N;a=N+1 if N%3==0 else 2*N+1 # reflected numerator for N=2 mod3
 assert gcd(a,Q)==1
 V=[0]+list(range(1,N-1))+[N,3*(N-1)]
 P=sorted(v*a%Q for v in V)
 gaps=sorted([b-a for a,b in zip(P,P[1:])]+[Q+P[0]-P[-1]])
 assert gaps==[1,1]+[3]*(N-2)+[4]
 if N<=101:assert scores(P,Q,list(range(N+1)))==N+1
 nf+=1
print('F3 strict residue gap decks',nf,flush=True)

```

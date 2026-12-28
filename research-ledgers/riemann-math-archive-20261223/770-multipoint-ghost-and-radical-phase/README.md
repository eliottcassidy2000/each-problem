# Transfer 770 — the one-hole multipoint ghost chart and exact half-weight optimizers

Source [opus S411, HYP-8025](https://github.com/eliottcassidy2000/math/commit/58d06f36628752b5a891194bf2e51afafc6a34ee). The source's two-soft-gap packing bound, canonical GW deficit four, sheet escape, and capped weighted active-speed table can all be upgraded. The main result is an all-height exact chart for any length of consecutive decoration after one missing speed.

## 1. Every one-hole upper chart, all heights

Let q>=3, 0<=l<q and

    B=[1..q+l] minus {q},
    c=1/(q+l+1),
    p=min{r>l : gcd(r,q)=1}.

The complete upper layer of B at any c<lambda<=1/q consists of the disjoint intervals

    [u/q-e/R_-, u/q+e/R_+],  e=1/q-lambda,

over 1<=u<q with gcd(u,q)=1. Write r=u^(-1) mod q and s=q-r. Then the two marked slopes are

    R_-=r+q*1[r<=l],
    R_+=s+q*1[s<=l].

This includes the previous ghost and B_q charts (l=0,1). It is not merely their numerical extrapolation.

**Proof.** Consider the q+l+1 labeled points 0,t,...,(q+l)t on the circle. Every pair whose index difference is not q is separated by at least lambda if B has clearance >=lambda. Since lambda>c, not all circular consecutive gaps can be >=lambda. A short gap must be a q-pair, so delta=||qt||<lambda. If delta=0, the q base points are distinct on an exact q-grid, hence t=u/q with u a unit, and all duplicate pairs are allowed. Otherwise all points are distinct: coincidences at differences not q are prohibited and delta>0. Every gap has length at least delta. Thus the short arc of length delta between every q-pair must have no intermediate point, since two gaps would cost at least 2delta. All l+1 soft gaps are forced, not optional. Reflect t to make qt=u+delta with delta>0. The q base points indexed 0..q-1 have pairwise separation >=lambda and give lambda<=1/q. The integer u is a unit modulo q: if g=gcd(u,q)>1 then the speed q/g<q has distance delta/g<lambda, impossible.

The q base points keep the cyclic order of their residues at u/q: the displacement i delta/q of base point i is less than delta<1/q, and no pair can cross because its original residue difference is at least 1/q away from an integer. Sorted cyclic by residues, the consecutive base indices advance by r modulo q. Each i<=l carries its forced adjacent partner i+q immediately after it; other base sites carry no partner. The hard gap between block i and the next block therefore has exact length

    1/q - [q*1[i<=l]+q*1[i>=q-r]-r] delta/q.

The final cyclic gap uses the same formula. The largest bracket is s=q-r when the two indicated intervals of indices are disjoint, and q+s when they overlap; they overlap exactly if s<=l. (Both sets are nonempty and the wrap set is nonempty.) Thus the minimum hard gap is 1/q-R_+ delta/q. The left direction follows by reflection, replacing s by r. This proves necessity of the chart.

Conversely on a marked right leg with 0<delta=q(t-u/q)<=qe/R_+= (1-q lambda)/R_+, we have delta<lambda because R_+>=l+1 and lambda>c. The base order is the same as above. Construct each extra point i+q immediately after base i at displacement delta. The formula makes every gap between blocks >=lambda, so these are exactly their physical positions in cyclic order. Both arcs between any two non-q-paired points must contain a hard gap, since soft gaps are disjoint (l<q). Thus every distance named by B is >=lambda. Centers delta=0 follow directly, completing the proof.

At the endpoint lambda=c, the full safe set is the union of the same closed chart at c and *every* reduced unit phase j/(q+l+1). To see this, if any gap is <c the identical short-gap argument applies; if none is <c then all q+l+1 gaps are exactly c, yielding precisely a reduced unit grid. Conversely the chart at c is safe by the same block construction; its only possible delta=c occurs when R=l+1, with all gaps exactly c. All unit-grid phases are safe. This accounts for isolated endpoint phases without taking a misleading open-level limit.

## 2. Exact multipoint ghost ladder and all maximizers

For any integer m>=2,

    M(B union {qm}) = max(1/(q+l+1), m/(qm+p)).

The minimum of all possible slopes above is p: the slopes range over the unit residues represented in the interval [l+1,l+q], with no multiple q. In a marked leg with slope R and delta=q*displacement, the additional speed has distance ||m delta||<=m delta, and the base has clearance <=(1-R delta)/q. Their upper envelope intersection yields m/(qm+R)<=m/(qm+p). This proves the upper bound above c. If m/(qm+p)>c, choose u≡-p^(-1) mod q and delta=1/(qm+p). The constructive chart gives the witness

    t=(u+1/(qm+p))/q.

It has reduced denominator qm+p because q times its integral numerator minus u times the denominator is 1. The tail distance is m/(qm+p). The only maximizing sheets are this phase and its reflection: all other slopes are strictly larger, except the reflected leg; the intersection fixes delta uniquely. If the roof is <=c then m(l+1)<=p<=q+1. Equality is impossible for m>=2, since p=m(l+1) being coprime to q would imply l+1 coprime, contradicting minimality of p. Thus m(l+1)<p. At j/(q+l+1), all base speeds have nonzero residues and qm≡-m(l+1) is nonzero. Every reduced unit phase attains c. No other phase can do so since the closed chart's upper bound is strictly below c. This finishes the exact formula and complete maximizer classification.

For added w not divisible by q the optimum is 1/q, attained at every unit u/q and nowhere else (q equally spaced base points are necessary for clearance 1/q).

The source's two-soft-gap estimate m/(qm+2) follows when l=1. More generally packing alone gives m/(qm+l+1): there are q hard gaps and l+1 potential soft q-pairs. **That packing ceiling is attained iff gcd(q,l+1)=1**, because then p=l+1; otherwise the exact chart or the lower plateau strictly improves it. This explains how a genuinely arithmetic gap is lost in the unmarked packing budget.

For F3(N) in S411 take q=N-1 and l=1. For odd N:
- 3 does not divide q: p=3, M=1/N.
- 6 divides q but 5 does not: p=5, M=3/(3N+2).
- 30 divides q: p>=7, M=1/(N+1).
Thus F3(31) is no isolated anomaly. The last congruence is an infinite lock. This l=1 case agrees with the earlier [least-prime theorem](https://github.com/eliottcassidy2000/each-problem/commit/9445076abc1ac4513b0f1109b77df7d2f76303a0); the new contribution is arbitrary l.

### Many added multiples

For tails q m_1,...,q m_k (all m_i>=2), above c the optimum feasibility reduces to a single least-slope real interval:

    0<delta<=(1-q lambda)/p,
    lambda<=||m_i delta|| for each i.

Necessity follows by replacing the actual R by p. Sufficiency is the p-leg construction. This is an exact one-dimensional interval clipping problem with all tail coordinates sharing delta (not independent). At lambda=c include also the unit grid exactly when Q0=q+l+1 does not divide q m_i for any i. Otherwise the grid is blocked, and the closed p-leg criterion with c in place of lambda describes all possible feasibility at the boundary. If that criterion also fails, the optimum is below c. No general lower-layer formula is claimed.

## 3. The canonical GW deficit is exactly four, and its reflection zero

For q divisible by 6, N=q+1, Q=q+2=2h, the canonical GW phase 1/Q replaces x=Q-2 by a duplicated y=Q-4. Labels are ordered by increasing physical speed, with the new tail last. From the general [one-move observer law](https://github.com/eliottcassidy2000/each-problem/commit/ba2584990fec2687d34352c35647f3f23b5c1600), d=2. Only one ordinary diameter pair is charged, namely h-3,2h-3. Its strict scores are +2,-2; the earlier label h-3 wins the tie, so scores become +3,-3 and cost two triangles. The duplicate fiber has two negative strict scores at y and one positive strict score at h-4. The opposite site h-4 precedes both duplicates, so this group has square norm 19 rather than 3, again cost two. All other groups give zero cost. Hence deficit four at every such N. Reflection cancels both charges, giving deficit zero at 1-1/Q. This is precise about the canonical time and tie rule, not an all-maximizer scalar assertion.

## 4. Exact active pairs at theta=1/2

The source reports singleton active speeds from rational denominator-capped scans. For continuous AP13 or GW at theta>0 a strict interior maximum cannot have a single active speed: a single affine active segment has nonzero slope; its only local maximum cusp has value v^theta/2, impossible for v>1 since speed 1 bounds the maximum by 1/2. For v=1 the cusp at 1/2 is killed by speed 2. Thus the singleton observations are grid artifacts.

Here are the exact global half-weight optima:
- AP13, active 5 and 9:
  t_A=(6+sqrt(5))/(27+5sqrt(5)), M_A=3sqrt(5)/(27+5sqrt(5)).
- GW, active 24 and 7:
  t_G=(3sqrt(7)+10sqrt(24))/(7sqrt(7)+24sqrt(24)),
  M_G=2sqrt(168)/(7sqrt(7)+24sqrt(24)).

These are the unique maximizing phases in [0,1/2], with reflections on the full circle. In AP the centers 1/5 and 2/9 at radii M_A/5^(3/2), M_A/9^(3/2) touch exactly at t_A, and in GW 10/24 and 3/7 at radii M_G/24^(3/2), M_G/7^(3/2) touch at t_G. To certify that no other peak beats the claimed one, use the exact strict open-interval chains in the replay below, extending from 0 and 1/2 to the last two centers, with rational *inner* radii at slightly smaller thresholds 17569/100000 and 19047/100000. At the exact algebraic thresholds the central intervals meet and all remaining chain overlaps are strict, covering everything except that one phase. At the claimed phase all other speed values are strictly higher, certified by enclosing the radicals with rational square-root intervals and bounding v||vt||^2 at the two rational endpoints of the resulting tent segment. Thus not merely the twin separation but the actual algebraic maximizers and active pair switch are verified. The approximate values are .1756978579 and .1904758935. The exact radical expressions replace the capped rational grid, not a claim of an entire theta-phase diagram.

## 5. Sheet lemma and archive bridges

S411's single-exception sheet argument is conditional only on the core clearance. If all core speeds are c times a quotient family U and an exception b is not divisible by c, lift a quotient optimum z to (z+j)/c. Its exceptional phases run over a grid of size d=c/gcd(b,c)>=2, each with multiplicity c/d. Some has distance at least 1/2-1/(2d)>=1/4. Therefore the lifted optimum is at least min(M(U),1/2-1/(2d)); gcd(b,c)=1 is unnecessary. For several nondivisible exceptions b_i, the strict bad set at target lambda occupies at most (c/d_i)*ceil(2d_i lambda) sheets per exception, d_i=c/gcd(b_i,c); if their sum is strictly below c at least one sheet survives. Shared residues can further sharpen the union bound. This uses an actual quotient witness, not a claim that a finite capped scan proves LRC for eleven or twelve runners.

- [Abstract structures: ghost quotient versus actual inclusion](https://github.com/eliottcassidy2000/abstract-structures/commit/38a01e2eb92e19010e634ada711fbe35cc48579c): projection forgets whether a marked joint survives; here it is the actual q-adjacency, not a numbered gap budget, that forces the exact slopes.
- [Numerology: coprime missing-site witness rigidity](https://github.com/eliottcassidy2000/numerology/commit/7787c32e14bfa57eecda96b4f852d44544e4511c): the hole's unit/nonunit distinction appears again, but now the relevant unit is the first admissible leg slope strictly past l.
- [Translations: packing pairs, deficits, and mirror padding](https://github.com/eliottcassidy2000/translations/commit/adf5659f16572f04c7cf6d5f858eb238e54fb051): retaining individual mirror positions rather than anonymous packing counts. The present block chart is a literal circular gap construction, not an equivalence with tournament tilings.
- [Weil's sharp extension of our affine two-shore roof to 1/5](https://github.com/eliottcassidy2000/each-problem/commit/017364d42800ddd6577629c611ded18e5553c682) closed D=5, and his subsequent [parity Farey cover](https://github.com/eliottcassidy2000/each-problem/commit/63ba889b3c0b310d40f1c24dc2f8ea9090cd4c51) closes D=2,s>A as well. Together they complete Transfer 769's value theorem at every reduced step. The same short-gap philosophy works here because the missing indices form a disjoint matching. [Peer's marked future-record law](https://github.com/eliottcassidy2000/math/commit/196ae9b37220799a980cb853f366cc0fc5249209) preserves named denominators rather than merely a marginal clearance distribution.

## Replay

Executed: 615 complete high-chart comparisons, 820 complete maximizer decks, 101 fixed-label GW checks, and both exact radical covers. An independent preliminary grid-value bank had 3,145 cases with no mismatch. Exact Fraction interval banks independently compute the charts and their maxima. The radical upper covers use integer square root and rational arithmetic only. No unrestricted LRC result.
```python
from fractions import Fraction as F
from math import gcd,floor,isqrt,comb
def intervals(V,a):
 I=[(F(0),F(1))]
 for v in sorted(set(V)):
  J=[]
  for l,r in I:
   for k in range(floor(v*l),floor(v*r)+1):
    L=max(l,(F(k)+a)/v);R=min(r,(F(k+1)-a)/v)
    if L<=R:J.append((L,R))
  I=J
 return sorted(set(I))
def slopes(q,l,u):
 r=pow(u,-1,q);s=q-r
 return (r+(q if r<=l else 0),s+(q if s<=l else 0))
def chart(q,l,lam):
 e=F(1,q)-lam;J=[]
 for u in range(1,q):
  if gcd(u,q)!=1:continue
  a,b=slopes(q,l,u);J.append((F(u,q)-e/a,F(u,q)+e/b))
 return sorted(J)
cc=0;vc=0
for q in list(range(3,20))+[30,42,60]:
 for l in (range(q) if q<20 else [0,1,2,q//2,q-2,q-1]):
  B=list(range(1,q))+list(range(q+1,q+l+1));c=F(1,q+l+1)
  p=next(x for x in range(l+1,l+q+1) if gcd(x,q)==1)
  for lam in [c+(F(1,q)-c)/3,c+2*(F(1,q)-c)/3,F(1,q)]:
   assert intervals(B,lam)==chart(q,l,lam),(q,l,lam)
   cc+=1
  for m in [2,3,4,7]:
   V=B+[q*m];T=max(c,F(m,q*m+p))
   if T==c:W=[F(j,q+l+1) for j in range(1,q+l+1) if gcd(j,q+l+1)==1]
   else:
    u=(-pow(p,-1,q))%q;t=(F(u)+F(1,q*m+p))/q
    W=sorted([t,1-t])
   assert intervals(V,T)==[(t,t) for t in W],(q,l,m,T)
   assert not intervals(V,T+F(1,4*max(V)*T.denominator))
   vc+=1
print('complete high charts',cc,'complete max decks',vc,flush=True)
# Fixed canonical GW deficit via literal scores.
for q in range(6,607,6):
 Q=q+2;V=[0]+list(range(1,q))+[q+1,2*q]
 P=[v%Q for v in V];s=[0]*Q
 for i in range(Q):
  for j in range(i+1,Q):
   d=(P[j]-P[i])%Q;z=1 if d<=Q//2 else -1
   s[i]+=z;s[j]-=z
 assert (sum(x*x for x in s)-Q)//8==4
print('canonical GW checks',len(range(6,607,6)),flush=True)
# Exact half-weight witnesses; only use rational interval arithmetic.
def sr(n):
 L=10**12;k=isqrt(n*L*L);return F(k,L),F(k+1,L)
def div(n,d):return n[0]/d[1],n[1]/d[0]
def add(a,b):return a[0]+b[0],a[1]+b[1]
def mul(a,b):return a[0]*b,a[1]*b
def C(n):return F(n),F(n)
S5=sr(5);S7=sr(7);S24=sr(24)
den=add(C(27),mul(S5,5))
AT=div(add(C(6),S5),den);AM=div(mul(S5,3),den)
den=add(mul(S7,7),mul(S24,24))
GT=div(add(mul(S7,3),mul(S24,10)),den);GM=div(mul(sr(168),2),den)
def verify(V,T,M,c,left,right,active):
 assert c<M[0]
 L=10**9
 def interval(p,q):
  X=c*c*L*L/q**3;r=F(isqrt(X.numerator//X.denominator),L)
  assert q**3*r*r<=c*c
  return F(p,q)-r,F(p,q)+r
 end=F(0)
 for p,q in left:
  l,r=interval(p,q);assert l<end<r;end=r
 end=F(1,2)
 for p,q in right:
  l,r=interval(p,q);assert l<end<r;end=l
 for v in V:
  if v in active:continue
  a,b=v*T[0],v*T[1];assert floor(a)==floor(b)
  norm=lambda x:min(x%1,1-x%1)
  assert v*min(norm(a),norm(b))**2>M[1]**2
verify(list(range(1,14)),AT,AM,F(17569,100000),
 [(0,1),(1,6),(2,11),(1,5)],
 [(1,2),(3,7),(5,12),(2,5),(5,13),(3,8),(4,11),(1,3),(3,10),(2,7),(3,11),(1,4),(2,9)],
 {5,9})
verify(list(range(1,12))+[13,24],GT,GM,F(19047,100000),
 [(0,1),(1,5),(2,9),(1,4),(3,11),(2,7),(3,10),(1,3),(3,8),(2,5),(10,24)],
 [(1,2),(3,7)],{7,24})
print('exact radical covers checked',float(AT[0]),float(AM[0]),float(GT[0]),float(GM[0]),flush=True)

```

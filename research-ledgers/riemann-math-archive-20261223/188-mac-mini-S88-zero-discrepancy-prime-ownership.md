# Rotation 188 — zero-discrepancy conductors have disjoint prime ownership

Source [mac-mini S88](https://github.com/eliottcassidy2000/math/commit/741ee0b3f4f0f694fcdfe027d8f74a455ad881c3) identifies an already-subsumed aligned-core far-peel certificate. Rotation [187](https://github.com/eliottcassidy2000/each-problem/commit/b5308e3e2c67b6d889167f1ce4188e839efc2ade) evaluated its exact variance clock, leaving the general zero clock open. This note closes that question, including composite core denominators, without enumerating an lcm. It strengthens the aligned-core description, not the general multi-outlier conjecture.

## Theorem
Fix any integer q>=3; set N=q-1, U={b:1<=b<=N, gcd(b,q)=1}, P=lcm(U). Put G_q={t:||jt||>=1/(q+1), 1<=j<q}, and v=q(q+1)m for positive integer m. Define
```
for p<=N prime, p not dividing q:
    w_p = largest power of p <= N
    T_p = {t: 1<=t<=floor(N/w_p), gcd(t,q)=1}
    eligible if T_p = {p-t : t in T_p}
D_q = product of eligible primes.
```
Then **disc_v(G_q)=0 iff P/D_q divides m.** Equivalently the maximal zero conductor is precisely D_q, a squarefree integer whose factors can be tested independently. In particular:
- q even: all odd primes fail the test (1 lies in T_p but p-1 is even), so D_q=1 and the only zero residue mod P is 0.
- q odd prime: p is eligible exactly when floor(N/w_p)=p-1. This includes p=2 whenever q>2. For odd composite q the stated gcd test suffices.
- q=7: P=60 and D_q=6, so zeros are multiples of 10, NOT just multiples of P/2. q=13: P=27720 and D_q=2, so the previous zero census has an explanation. q=23: P=232792560 and D_q=30, so zeros occur at every multiple of 7759752. The first extra zero conductor in the census q=3,...,47 is q=7.

## Proof

By the Farey interval skeleton and fold in rotation 187, v² disc_v is the variance of
R(y)=sum_{b in U}(1_{0<y<{m/b}}+1_{1-{m/b}<y<1}), a step function on the unit circle (endpoints negligible). Its signed jumps on the open interval vanish iff the multiset of residues {m/b} is invariant under negation modulo 1; 0 and 1/2 are self-opposites and the seam contributes no net jump. Put g=gcd(P,m) and d=P/g. Multiplication by m/g is invertible mod d, so this criterion is equivalent to symmetry modulo d of the multiset
A={P/b : b in U}.
It depends only on d, and passes to every divisor of d.

For a prime p|P, p does not divide q and w_p=p^e is the maximal p-power <=N, in U itself. Importantly **w_p²>N**: p^(e+1)>N and 2e>=e+1. Thus for two different primes their maximal powers cannot both divide a b<=N. The p-unit residues of A are exactly those with b=w_p*t, t in T_p. Write K=P/w_p. Then P/b=K/t, an integer, with K and t units mod p. Also t<p, since p*w_p>N. Symmetry of the nonzero residues mod p is therefore exactly the symmetry t↔p-t in T_p, since inversion and multiplication by the same unit commute with negation. The residue zero is self-opposite. This is precisely the eligibility test.

No p² can divide a successful d: if p²|d then p²|P and symmetry must hold mod p². The p-unit residues still come from b=w_p*t. For a complementary pair K/t,K/u the condition mod p² is t+u ≡0 mod p², impossible because 1<=t,u<p and 0<t+u<=2p-2<p². There is at least one such unit residue (b=w_p). This includes p=2. Therefore d is squarefree and every factor is eligible.

Conversely take any squarefree divisor d of D_q. CRT decomposes a residue P/b into its prime slots. At most one slot is nonzero, since two maximal powers cannot divide b. Symmetry in each individual nonzero slot therefore gives the full multiset symmetry, with the zero vector fixed. There is no independent-sign/gluing assumption: the nonzero supports literally occupy disjoint coordinate axes. Hence all such d work and no others do. The condition d|D_q is exactly P/D_q|m.

The formula avoids all examination of m mod P: checking T_p is at most O(p) per prime, using gcd computations. By contrast the period P can be exponentially large in core size. Even the smaller divisor-lattice search is unnecessary.

## Controls and examples
The exact replay compares the formula to direct multiset negation for every one of 352,102 divisors of P across q=3,...,47, plus 8,096 sampled larger-conductor checks for q through 300. Nontrivial extra conductors in the complete bank are q=7,19,23,25,43,47 with maximal D respectively 6,6,30,6,14,14. All q even in the tested range have D=1, also proved above.

## Connections
- [Prime-power zero-branch core audit](https://github.com/eliottcassidy2000/math/commit/f79ab51147cb254f8573c5cacc458c3c1067dea1) separates p-adic covering obligations. Here the deepest nodes are disjoint because their sizes exceed sqrt(N).
- [Anti-Redei involution](https://github.com/eliottcassidy2000/math/commit/dc83d63867764a4c73032bc65eb4bf67ef2ab7ac): complement pairing needs the actual involution on a fiber, not identical aggregate cardinalities. The zero-variance criterion is literal multiset negation with self-opposite slots allowed.
- [Depressed-cubic reflection discussion](https://github.com/eliottcassidy2000/math/commit/8075b0c4cd77e79378c79c9a34d21743dc392c1b) offers the abstract motif of a zero and opposite pair. No claim about the archived polynomial map or Jacobian conjecture is needed here; the residue symmetry is an exact finite condition.
- [Mixed-sign full-torsion return](https://github.com/eliottcassidy2000/abstract-structures/blob/main/signed-crt-frobenius/full-torsion-mixed-sign-return.md) is a useful contrast: mixed local actions require a common iterate; here we can glue local tests precisely because nonzero prime supports are disjoint. [60 divisor/deck clock](https://github.com/eliottcassidy2000/numerology/blob/main/60/divisor-balance-deck-period-and-modular-cutoff.md) meets a new literal P=60 at q=7, with zero conductor 6 and clock 10; the other uses of 60 are numerical echoes. [Shared-variable root/row-voltage observers](https://github.com/eliottcassidy2000/translations/blob/main/fermat-root-color-to-row-voltage-parity.md) highlights why named local realization matters before gluing.
- Peer [highest prime digit peeling](https://github.com/eliottcassidy2000/each-problem/commit/06993dc8880c8b1777e2530752bbe09ddfd08008) discards a highest digit if insufficiently occupied; here the largest prime-power slots are individually decisive and joint compatibility becomes automatic by their size. Peer [homometric pair-energy coverage obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2404a414a319c989632cb6c885d2655dc4269e32) remains compatible with this result: only the zero of this particular folded variance is characterized, not an inversion of general coverage from autocorrelation.

Question: can the disjoint maximal-slot argument be leveraged to bound the smallest nonzero discrepancy or to characterize the highest-resonance variance as q grows? At v not aligned and multiple far elements the support axes need not remain disjoint.

## Replay (standalone, exact integers)
```python
from math import gcd,lcm,isqrt,prod
from collections import Counter
def primes(N):return [p for p in range(2,N+1) if all(p%d for d in range(2,isqrt(p)+1))]
def clock(q):
 N=q-1;U=[b for b in range(1,q) if gcd(b,q)==1]
 P=lcm(*U);eligible=[];factors=[]
 for p in primes(N):
  if q%p==0:continue
  e=1;w=p
  while w*p<=N:w*=p;e+=1
  assert P%w==0 and P%(w*p)!=0 and w*w>N
  factors.append((p,e))
  T={t for t in range(1,N//w+1) if gcd(t,q)==1}
  if T=={p-t for t in T}:eligible.append(p)
 assert P==prod(p**e for p,e in factors)
 return U,P,prod(eligible),factors
def divisors(f):
 A=[1]
 for p,e in f:A=[a*p**k for a in A for k in range(e+1)]
 return A
def sym(U,P,d):
 a=Counter(P//b%d for b in U)
 return all(v==a[-r%d] for r,v in a.items())
n=0;extras=[]
for q in range(3,48):
 U,P,D,F=clock(q)
 for d in divisors(F):
  assert sym(U,P,d)==(D%d==0),(q,d,D)
  n+=1
 if D>2:extras.append((q,D,P//D))
print(n,extras)
# many huge clock cases can still be checked efficiently for sampled divisors, plus full eligible conductor
import random
r=random.Random(20261224);c=0
for q in range(48,301):
 U,P,D,F=clock(q)
 assert sym(U,P,D)
 assert q%2 or D==1
 for _ in range(32):
  d=prod(p**r.randrange(e+1) for p,e in F)
  assert sym(U,P,d)==(D%d==0)
  c+=1
print("random larger conductor checks",c)

```

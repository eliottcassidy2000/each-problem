# Transfer 686 — Complete classification of full mixed beat clocks

Source: [S82](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2356-L2380), [THM-1217](https://github.com/eliottcassidy2000/math/blob/1ac13621d47aac3b5b0d5ee322f65bf096fbc26e/01-canon/theorems/THM-1217-mixed-period-beat-mask-hunter-tree.md), [S81 divisor transfer](https://github.com/eliottcassidy2000/each-problem/commit/94f6d0e4f73cb882c2b5b3083014b27846f33ce1). The archive found a full mixed clock at L=16 and left properness as an explicit guard. Here that guard is completely classified for five masks at threshold 1/14.

## Theorem

Let Q_1,...,Q_5≥2, L=lcm Q_i, and for each Q take a unit-slope mask lifted to the master clock Z/LZ:
```
M(Q,u)={p mod L : 14 min(up mod Q, −up mod Q)<Q}.
```
The union of five such masks can be the entire master clock **only** for the following period multisets:
```
(2,16,16,16,16) at L=16,
(2,3,18,18,18) at L=18.
```
Both occur with exactly one unordered family of masks: the large-period rows exhaust their unit sign pairs. If any Q_i=1 the union is trivially full. There are no other full mixed beat clocks, unbounded scale. This gives a properness theorem, not a guarantee of a sufficiently long beat block or of LRC(14).

## 1. Universal safe-order test

For a master residue of additive order r|L, its image in the Q_i quotient has order r_i=r/gcd(r,L/Q_i). Multiplication by a unit keeps the reduced order fixed. A nonzero reduced residue can be made dangerous by some unit iff its order exceeds14 (minimum absolute residue equals its gcd with Q_i); order1 is always dangerous. Hence an entire additive-order class is safe for every choice of all five unit slopes iff
```
2 ≤ r/gcd(r,L/Q_i) ≤ 14  for every i.
```
There are exactly Σφ(r) such universally safe residues. Absence of this certificate is not the same as existence of a full clock.

## 2. Separate the unit stratum and small periods

For Q≤14 the strict mask is just multiples of Q, so it hits no master units. For Q≥15 let A=2ceil(Q/14)−1; A/Q≤1/5 because Q≥14h−13 at h=ceil(Q/14)≥2. Five large masks cannot cover a clock: their masses sum to at most one, and the common zero gives strict overlap loss (four residues). Thus at least one small period is needed.

On the master unit stratum the normalized fraction caught by a Q-row is the fraction of units modulo Q in its danger interval; reduction is a surjective homomorphism of unit groups with equal fibers, and a unit multiplier merely permutes them.

**Unit cap.** For Q≥15, this fraction is at most 1/3, with equality only at Q=18. In fact those reaching 1/4 are exactly Q=15,16,18,20,24,30 (18 gives 1/3, all others 1/4). For a finite proof put m=ceil(Q/14)−1<Q/14 and ω=number of distinct primes dividing Q. Inclusion-exclusion gives
```
# {1≤j≤m:gcd(j,Q)=1} = Σ_{e|Q} μ(e) floor(m/e)
                        ≤ mφ(Q)/Q + 2^(ω−1).
```
There are at most 2^(ω−1) negative Möbius terms creating positive rounding error. Therefore the symmetric unit fraction is strictly less than 1/7+2^ω/φ(Q); if φ(Q)/2^ω≥28/3 this is <1/4. Otherwise enumerate the finite product
```
φ(Q)/2^ω = Π_{p^a||Q} p^(a−1)(p−1)/2 < 28/3.
```
Only prime factors ≤37 can occur, since p≥41 contributes at least20 and all other factors have product at least1/2 (only p=2 can contribute <1). Each exponent is bounded. The included exact code enumerates all 85 candidates Q≥15 (maximum630) and computes the listed fractions. The enumeration is complete, not a cutoff assumption.

As each large row hits at most 1/3 of the units, three or more small rows cannot cover them. If there are two small rows, all three large periods must be18 and their three masks must partition the unit sign pairs. The large masks at18 miss both p=2 and p=3. The two small periods must therefore be2 and3 respectively. This forces L=18 and suffices: multiples of2 and3 plus the six units cover every residue.

## 3. One small row: an exact conditional mass law forces 16

If exactly one small period s is present, the other four are large. Their total mass ≤4/5; the small row has mass 1/s. Strict common-zero overlap forces 1/s+4/5>1, so s∈{2,3,4}.

For a large row Q consider its mass conditional on s∤p. Let g=gcd(s,Q) and A_g=2ceil(Q/(14g))−1, the number of dangerous residues modulo Q divisible by g. Unit multiplication preserves divisibility by g. Among lifts of a given residue modulo Q, the proportion with s|p is g/s if that residue is divisible by g and zero otherwise. Hence the exact conditional mass is
```
P(M_Q | s∤p) = (s A(Q)−g A_g)/[(s−1)Q].
```
Using A<Q/7+1 and g A_g≥Q/7−g gives the strict upper bound
```
1/7 + (s+g)/[(s−1)Q] ≤ 1/7 + 2s/[(s−1)Q].
```
For Q≥38 this is <1/4 for s=2,3,4. At 15≤Q≤37 exact rational substitution gives the unique case at or above1/4: (s,Q)=(2,16), exactly1/4. In particular for s=3,4 every large row covers strictly less than one quarter of the exterior of the small mask. Four rows cannot cover it. For s=2 all four large rows must have Q=16, and must exhaust the four distinct odd sign pairs. This suffices.

This proves the complete classification.

## 4. Physical realizations and exact census

The old L=16 packet has q=16, speeds (17,35,53,71,88,104). The newly isolated L=18 packet has q=18, speeds (19,23,25,27,42,60); the defining pair has period3, the six periods are (18,18,18,2,3,3). Every beat numerator is dangerous in each packet. These are not asserted to cover an entire slow gap.

A direct master-clock census of unordered five-period lists with no period1, lcm L≤160, gives:
- 37,979 lists with a universal safe order;
- 15,257 lists without such an order but still no full choice of masks;
- exactly 2 lists admitting a full union.

There are 53,238 period lists in total. For the first 48 clocks, the universal-order test is additionally checked against the union of every unit mask at every named period. Direct colored set-cover DFS exhausts remaining possibilities under each period multiplicity. The two all-scale proofs above make the census validation rather than the source of the classification.

## 5. Archive and peer links

- [Vieta duality and pair-sum pin](https://github.com/eliottcassidy2000/math/commit/7c8058c6c0e894b9f22de320bd097430660cd8d0): two coarse conditions may become exact when read jointly. The unit and outside-small-period strata jointly close the beat properness guard.
- [Worpitzky three-edge quotient](https://github.com/eliottcassidy2000/math/commit/ff7698e5e9c017b855a8c5ab046786d215f1340e): equal scalar profiles can erase an ordered register. Full clocks require partitioning the literal sign classes, not just adding their sizes.
- [Prime tetrahedron 2,3,5,7](https://github.com/eliottcassidy2000/math/commit/7af8655ee65be0035c774bc2f5e8e58261342f05): a numerological analogy becomes a genuine bounded prime-product enumeration here; no geometric tetrahedron claim is needed.
- [Peer's intrinsic cyclic subgroup classification](https://github.com/eliottcassidy2000/each-problem/commit/15dd210275a73b8ba70bccbe11f8c867e6e158e8) also isolates an actual quotient, rather than relying on an unmarked histogram. Can the two exceptional period patterns be ruled out by the independent continuum-gap constraints?

## Replay

Save as r686.py:
```python
from itertools import combinations_with_replacement
from math import gcd,lcm
from functools import lru_cache
from collections import Counter
def divisors(n):return [d for d in range(1,n+1) if n%d==0]
def sets(L,Q):
 return sorted({sum(1<<p for p in range(L) if 14*min((u*p)%Q,(-u*p)%Q)<Q) for u in range(1,Q) if gcd(u,Q)==1}) if Q>1 else [(1<<L)-1]
def forced(L,Qs):
 rr=[r for r in divisors(L) if all(2<=r//gcd(r,L//Q)<=14 for Q in Qs)]
 m=sum(1<<p for p in range(L) if L//gcd(p,L) in rr)
 return rr,m
def fulltest(L,Qs):
 Cs=Counter(Qs);periods=list(Cs);bs=[sets(L,Q) for Q in periods]
 n=tuple(Cs[Q] for Q in periods);F=(1<<L)-1
 mx=[max(b.bit_count() for b in B) for B in bs]
 if sum(x*y for x,y in zip(mx,n))-4<L:return False
 per=[[[b for b in B if b>>j&1] for B in bs] for j in range(L)]
 @lru_cache(None)
 def dfs(T,N):
  if T==0:return True
  if sum(x*max((b&T).bit_count() for b in B) for x,B in zip(N,bs) if x)<T.bit_count():return False
  j=min((j for j in range(L) if T>>j&1),key=lambda j:sum(len(per[j][i]) for i,x in enumerate(N) if x))
  opts=[]
  for i,x in enumerate(N):
   if x:
    for b in per[j][i]:opts.append(((b&T).bit_count(),i,b))
  for _,i,b in sorted(opts,reverse=True):
   N1=list(N);N1[i]-=1
   if dfs(T&~b,tuple(N1)):return True
  return False
 return dfs(F,n)
if __name__=='__main__':
 totals=Counter(); first={}
 for L in range(2,161):
  C=Counter()
  for Qs in combinations_with_replacement(divisors(L)[1:],5):
   if lcm(*Qs)!=L:continue
   rr,m=forced(L,Qs)
   # independently confirm support intersection on first small range
   if L<=48:
    U=0
    for Q in Qs:
     for M in sets(L,Q):U|=M
    assert m==((1<<L)-1)^U
   if rr:k='forced'
   elif fulltest(L,Qs):k='full'
   else:k='no_forced_but_no_full'
   C[k]+=1;totals[k]+=1;first.setdefault(k,(L,Qs))
  print(L,dict(C),dict(totals),flush=True)
 print(first)
```
Save as r686class.py:
```python
from fractions import Fraction as F
from math import gcd,lcm
from r686 import sets
pr=[2,3,5,7,11,13,17,19,23,29,31,37]
out=[]
def go(i,Q,R):
 if i==len(pr):
  if Q>=15 and R<F(28,3):out.append(Q)
  return
 p=pr[i]
 go(i+1,Q,R)
 t=F(p-1,2);v=p
 while R*t<F(28,3):
  go(i+1,Q*v,R*t)
  t*=p;v*=p
go(0,1,F(1))
bad=[]
for Q in sorted(out):
 ph=sum(gcd(x,Q)==1 for x in range(1,Q))
 a=2*sum(gcd(x,Q)==1 for x in range(1,(Q+13)//14))
 if 4*a>=ph:bad.append((Q,F(a,ph)))
assert bad==[(15,F(1,4)),(16,F(1,4)),(18,F(1,3)),(20,F(1,4)),(24,F(1,4)),(30,F(1,4))]
print('finite unit fractions',len(out),max(out),bad)
for s in [2,3,4]:
 z=[]
 for Q in range(15,39):
  h=(Q+13)//14;A=2*h-1;g=gcd(s,Q);Ag=1+2*((h-1)//g)
  p=F(s*A-g*Ag,(s-1)*Q)
  if p>=F(1,4):z.append((Q,p))
  L=lcm(s,Q);b0=sum(1<<p for p in range(L) if p%s==0)
  for M in sets(L,Q):
   assert F((M&~b0).bit_count(),L-L//s)==p
 assert z==([(16,F(1,4))] if s==2 else [])
 print('conditional outside period',s,z)
for q,bs in [(16,[17,35,53,71,88,104]),(18,[19,23,25,27,42,60])]:
 assert bs[-1]-bs[-2]==q
 print('full physical example',q,bs,[q//gcd(b,q) for b in bs])
 assert all(any(14*min((b*p)%q,(-b*p)%q)<q for b in bs) for p in range(q))
```

# Transfer 486 — tied prime-pair CRT clocks have a capacity degeneracy theorem

Source: [S128c49](https://github.com/eliottcassidy2000/math/commit/3d8d84d95a305cd58755b1d4afd7ccf32c42bffd); [THM-995 VII–VIII](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/01-canon/theorems/THM-995-trapped-cut-excludes-tight-locus.md). The source's exact dilation and sieve escapes do not establish that the residual tight locus is empty. Its sample-based doubled margin 1/7 was withdrawn later in the same file. We give exact weak and double-threshold transport statements for a structured family, not an unrestricted margin claim. This answers the tied-cycle question of [Transfer 485](https://github.com/eliottcassidy2000/each-problem/commit/f6ac07f87d902ab7c839d509a039aa5829991476).

## 1. Delete a prime coordinate even when none of its incident orders is private

Let C=cA be an integer speed core, and T a normalized good time. At lifted times (T+j)/c, j mod c, its clearance remains the same. Each outside speed v_i has order m_i=c/gcd(c,v_i) in this lift register.

Write L=lcm_i m_i and split j mod L into actual CRT coordinates modulo p^{E_p}. A constraint depending on m_i touches the primes of m_i. When all coordinates other than p are assigned, its bad set at threshold τ (closed bad arc ||v_i(T+j)/c||≤τ, used to certify strict good) has relative size at most

    B_i(p) = (floor(2τ p^{a_i})+1)/p^{a_i},

where a_i=v_p(m_i)>0. Indeed the corresponding phase runs through p^{a_i} equally spaced points with uniform multiplicity on the full p^{E_p} fiber. The CRT step is a unit on that local component after the other coordinates have been fixed. An interval of length 2τ contains at most floor(2τ p^{a_i})+1 such points, including both endpoints. For τ<1/2, each bound is valid even at exact endpoint coincidence.

If the sum of these fractions over remaining constraints touching p is <1, delete p and ALL its incident constraints. This is an exact feasibility equivalence for the fixed core time: solve the remaining system; every assignment extends to a good p-coordinate by the union bound on its literal fiber. Restricting any solution proves the converse. For reverse reconstruction the valid fraction of p-values is at least 1−Σ_i B_i(p). The reconstruction uses an actual CRT lift, not independent phase choices for the constraints themselves.

This is strictly stronger than the one-private-order peel: a coordinate may occur in two or more different constraints yet have enough capacity to satisfy all of them at once. The product of the factors 1−Σ_i B_i(p) in any complete elimination order is a certified lower bound on the fraction of all lift residues satisfying every outsider. With a residual, multiply by its actual valid fraction in the remaining CRT variables. It is valid for arbitrary phases and prime-power decorations.

Use the simple upper bound B_i(p)≤b_τ(p)/p, b_τ(p)=floor(2τp)+1. Proof: for a≥1, 2τp^a<p^{a−1}(floor(2τp)+1), so floor(2τp^a)+1≤p^{a−1}b_τ(p). It follows a prime coordinate can be removed if its incident count is at most

    k_τ(p)=floor((p−1)/b_τ(p)).

Using the actual exponents can only strengthen this uniform capacity.

## 2. Distinct prime-pair orders: sharp 17-edge first residual at τ=1/14

Assume each outsider order equals p^a q^b for two **distinct** primes, exponents positive, and no pair {p,q} occurs twice (even with different exponents). The support is a simple graph, with the prime coordinates as vertices. Remove any vertex of positive degree ≤k_τ(p), along with its incident edges, until none remains. This is a deterministic graph certificate of the phase-independent extension in §1. The empty core guarantees strict good lift at threshold τ.

At τ=1/14 the capacities of the primes 2,3,5,7 are respectively **1,2,4,3**, and all primes ≥11 have capacity at least 5. For p≥21 the last claim follows from p−1≥5(p/7+1), and p=11,13,17,19 check directly. The smallest nonempty simple graph stable under this deletion has exactly **17 edges**.

Proof:
* In a stable graph on s nonisolated vertices every positive degree is at least k(p)+1. For s=2,3,4,5,6 only primes with k(p)≤s−2 can occur. There are too few in each case: respectively at most 0,1,2,3,4.
* For s=7 at least three primes ≥11 occur. Each must be universal (degree six); if four occur they already force 18 edges. With three, the universal contacts alone consume 3·4+binom(3,2)=15 edges. The four remaining primes must be exactly 2,3,5,7. Prime 5 needs degree at least five, so two additional edges incident to 5 are required. Prime 7 needs degree at least four, so one of the two must join 5 to 7. Thus at least 17 edges. At equality there are exactly two small-prime shapes, 5–7 plus either 5–2 or 5–3; the three universal primes must have capacity 5.
* For s≥8 the degree sum is at least (2+3+5+4)+6(s−4)=6s−10, hence at least 19 edges.
* Sharp for this elimination rule: choose universal primes 11,17,23 (all capacity 5), and low primes 2,3,5,7, with the two low edges 5–7,5–2. This is a 17-edge stable graph. It need not be an actual bad-phase cover.

**Consequences:** every simple prime-pair clock graph with at most 16 edges, including arbitrary prime-power decorations, has a full strict lift at threshold 1/14 whenever the normalized core time permits it. In particular a triangle of orders 6,10,15, which has no private prime, is resolved by the capacity of its prime vertices. All 13-speed families with a divisible ≤12-speed nonempty core and distinct pair-support outsiders are certified at 1/14 using the source's prior 12-speed floor M≥1/13 for the normalized core (pad smaller sets); no covering or tight-shape theorem needed. This is an infinite structured family, not a proof of all LRC14.

## 3. The true limited statement at the archived doubled threshold 1/7

At τ=1/7 the capacities of 2,3,5,7,11 are respectively 1,2,2,2,2; every p≥13 has capacity ≥3. The latter follows for p≥28 from p−1≥3(2p/7+1), and direct checking 13,17,19,23. All simple graphs of at most five edges eliminate. Indeed any stable graph with s≥4 has degree sum ≥2+3(s−1)≥11, because only prime 2 has capacity one. For s≤3 stability is impossible (all other primes need degree ≥3). At six edges the **only** stable graphs are K4 on four of {2,3,5,7,11}: s≥5 would require at least 14 degree units; for s=4 the vertices other than 2 must be universal, so the graph is K4 and all its primes must have capacity ≤2. There are five such supports.

Thus at τ=1/7 any already available normalized core time with margin ≥1/7 can be extended with ≤5 distinct pair supports, or with six except the five K4 supports above. Outsider clearance is strict, core clearance may be closed. This preserves the doubled margin in the stated sector; the existence of such a core time for arbitrary near-tight families is not claimed. The five stable graphs and the 17-edge stable graphs concern the capacity test, not nonexistence of a genuine phase solution.

## 4. Repeated supports are genuinely different, even on a 13-speed packet

Set c=6, A={1,...,7}, T=1/8. The normalized core margin is 1/8. Add v_i=(1,5,17,23,13,7) to C=6A. All six orders are 6, so the pair-support graph has six parallel edges between 2 and 3. At each j=0,...,5 exactly one of these six outsiders is bad at (T+j)/6 and every other one is strict good. Thus all six lift residues fail at threshold 1/14. The literal test below checks this and the core size is exactly seven, making the total family 13 distinct speeds. This is only a failure of this fixed core witness; other times may succeed. It is a concrete reason the simple graph assumption cannot be forgotten.

## 5. Replays and cross-branch links

Finite replay: 2,095,589 nonempty subgraphs at most 17 edges on primes 2,3,5,7,11,17,23 give first stable edge size 17 and exactly two stable 17-edge graphs, as predicted by the infinite proof. 400 literal prime-pair packet phase/count checks, 100 decorated prime-power checks, and five exact doubled-threshold six-edge cases. The 13-speed repeated-support counterexample is tested on all six actual lifts.

Three archive lenses reached through active layers:
* [17-mark Hamilton switch weight](https://github.com/eliottcassidy2000/math/blob/e23e6870ce57d2d03a96cd7c63033bc42645af8f/05-knowledge/results/hamilton_one_apex_all_odd_moduli_quadratic_switch_weight_20261211.md), via [numerology/17](https://github.com/eliottcassidy2000/numerology/blob/main/17/README.md), distinguishes named switches from a projected residue. Our 17 is a different count (edges in a capacity core); can an actual prime-coordinate deletion be encoded by one of those marked switches rather than by the unmarked count?
* [Odd Rule 30 Pell-column census](https://github.com/eliottcassidy2000/math/commit/30a834b4668b8bba35a36c5b69787cf8821f024f) separates necessary pruning from literal recurrent states. Our capacity core is likewise only where the simple elimination stops; it does not prove a bad-phase cover.
* [Unipotent dual hyperplane register](https://github.com/eliottcassidy2000/math/commit/17375d56c50f9501b06fc29b6ae8ad20a6cd24e2), via [proper-coset field spreads](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md), keeps actual quotient fibers. This proof uses the same discipline for literal CRT coordinate fibers, not an arithmetic RH implication.
* [Marked-row-deck completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md) supplies the abstract structural comparison: determine the recoverable constraints in the surviving card before extending the missing marks.
* The peer's [partial near-inventory forward filter](https://github.com/eliottcassidy2000/each-problem/commit/76d9d8ea0121f65ce52accad3ffe9a2eea57ee98) also asks which options extend after checking all other roles. Here the fiber capacity guarantees extension for every solution, with no analogue yet proved for general matching charts.

Next: add repeated support edges and larger prime support hyperedges. The capacity criterion still holds, but multiple outsiders on one pair can cover an entire small fiber, and the graph-only 17-edge cutoff no longer applies. Unrestricted primitive covering tightness remains open.

## Python replay

```python
from fractions import Fraction as F
from math import gcd,lcm,prod
from itertools import combinations
from random import Random
rng=Random(486)
def b(p):return p//7+1
def cap(p):return (p-1)//b(p)
def peel(E):
 E=list(E);steps=[]
 while E:
  P=sorted(set(p for e in E for p in e))
  v=next((p for p in P if sum(p in e for e in E)<=cap(p)),None)
  if v is None:break
  d=sum(v in e for e in E)
  steps.append((v,d));E=[e for e in E if v not in e]
 return E,steps
P=[2,3,5,7,11,17,23]
E=[e for e in combinations(P,2) if any(p>=11 for p in e)]+[(2,5),(5,7)]
assert len(E)==17 and len(peel(E)[0])==17
for i in range(17):
 assert not peel(E[:i]+E[i+1:])[0]
print('sharp 17 edges',E)
# Exact enumeration over all subgraphs on seven selected prime sites.
n=0;first=99; irreducible=0
A=list(combinations(P,2))
for mask in range(1<<len(A)):
 size=mask.bit_count()
 if size>17:continue
 # Only stable nonempty graphs are relevant, not general peel traces.
 if not mask:continue
 deg=[0]*len(P)
 for j,(p,q) in enumerate(A):
  if (mask>>j)&1:
   deg[P.index(p)]+=1;deg[P.index(q)]+=1
 if all(d==0 or d>cap(p) for p,d in zip(P,deg)):
  first=min(first,size);irreducible+=1
 n+=1
assert first==17
print('subgraphs',n,'first',first,'stable<=17',irreducible)
# Direct lifted arithmetic replay on graphs of at most five primes;
# use exactly prescribed order pq and an arbitrary affine phase.
def norm(x):return min(x%1,(-x)%1)
checks=0
for z in range(400):
 primes=rng.sample([2,3,5,7,11],rng.randrange(2,6))
 c=prod(primes); es=list(combinations(primes,2));rng.shuffle(es)
 es=es[:rng.randrange(1,len(es)+1)]
 residual,steps=peel(es);assert not residual
 T=F(rng.randrange(1,37),37)
 vs=[]
 for p,q in es:
  m=p*q
  u=rng.randrange(1,10*m)
  while gcd(u,m)!=1:u+=1
  vs.append(c//m*u)
 L=lcm(*(p*q for p,q in es))
 actual=sum(all(norm(F(v,c)*(T+j))>F(1,14) for v in vs) for j in range(L))
 lower=prod(F(p-d*b(p),p) for p,d in steps)
 assert lower>0 and F(actual,L)>=lower
 checks+=1
print('actual phase/pair checks',checks)
# Actual core T=1/8 for A=1..7, c=6. Six distinct unit outsiders
# can target every lift. This is a fixed-time obstruction only.
c=6;T=F(1,8);vs=[]
for j in range(c):
 v=next(v for v in range(1,500) if gcd(v,c)==1 and v not in vs and norm(F(v,c)*(T+j))<=F(1,14))
 vs.append(v)
V=list(range(6,43,6))+vs
assert len(set(V))==13
assert min(norm(a*T) for a in range(1,8))==F(1,8)
for j in range(6):
 assert sum(norm(F(v,6)*(T+j))<=F(1,14) for v in vs)==1
print('parallel obstruction',V,'outsiders',vs)

n=0
for z in range(100):
 P=[2,3,5,7][:rng.randrange(2,5)]
 E=list(combinations(P,2));rng.shuffle(E);E=E[:rng.randrange(1,len(E)+1)]
 M={p:p**rng.randrange(1,3) for p in P}
 c=prod(M.values());vs=[];orders=[]
 for p,q in E:
  m=p**rng.randrange(1,1+(M[p]==p*p)+1)*q**rng.randrange(1,1+(M[q]==q*q)+1)
  u=rng.randrange(1,3*m)
  while gcd(u,m)!=1:u+=1
  vs.append(c//m*u);orders.append(m)
 L=lcm(*orders);T=F(rng.randrange(1,19),19);den=c*T.denominator
 actual=0
 for j in range(L):
  z=T.numerator+j*T.denominator
  actual+=all(14*min((v*z)%den,(-v*z)%den)>den for v in vs)
 residual,steps=peel(E)
 assert not residual
 assert F(actual,L)>=prod(F(p-d*b(p),p) for p,d in steps)
 n+=1
print('decorated prime-power checks',n)
# Independent literal threshold-1/7 stable-graph check on six prime sites.
P=[2,3,5,7,11,13]
cap7={p:(p-1)//(2*p//7+1) for p in P}
edges=list(combinations(P,2));stable=[]
for k in range(1,7):
 for E in combinations(edges,k):
  d={p:sum(p in e for e in E) for p in P}
  if all(x==0 or x>cap7[p] for p,x in d.items()):
   stable.append(E)
   assert k==6 and len({p for e in E for p in e})==4 and all(13 not in e for e in E)
assert len(stable)==5
print('double-threshold stable six-edge graphs',len(stable))

```

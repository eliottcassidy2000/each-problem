# Exactly which cyclic lift moduli admit contiguous schedules for all fixed coset banks?

Use [the sparse model and its one-tree lemma](https://github.com/eliottcassidy2000/each-problem/commit/eb54e34790ef6174ffef04906c5f4ac25041e87d) and [Gauss's c=30 endpoint obstruction](https://github.com/eliottcassidy2000/each-problem/commit/56038323867fa745930f2fd91c514299c783e6b9). The two-axis row/column construction extends to two arbitrary laminar families. But **two prime divisors do not suffice**. The first two-prime failure is c=36 and uses a 5-cycle, not a triangle.

**Classification.** For a fixed positive integer c the following are equivalent.

* For every fixed bank of cosets in Z/c with positive widths, the supremal contiguous coverage time equals its preemptive cover LP.
* For every such bank both quantities equal the minimum total width incident to one label.
* The divisor poset of c has width at most two: c=1, a prime power, or p^a q with distinct primes p,q and a≥1.

Each named tooth may occupy one open time interval of its assigned width and covers precisely its fixed coset there. The LP time-shares arbitrary covers with each tooth charged at most its width in total. Repeating a class with distinct teeth is allowed. The negative examples below also use actual distinct integer speeds with legal sparse windows. No claim about optimizing the class assignment on a fixed speed list, or unrestricted lonely runners.

## Positive direction

For p^a q, partition the congruence moduli d|c into the two divisibility chains p^i and p^i q. A coset of size g is a class mod c/g. Within either chain the sets are nested or disjoint. One chain suffices for prime powers and c=1. Conversely three distinct primes give an antichain, as do p²,pq,q² when both squares divide c.

For each label x write A(x),B(x) for its two total widths. A preemptive schedule has duration at most T=min_x(A(x)+B(x)). For any 0<L<T take 0<α<1 with L<αT. In the first family, give a tooth the closed interval starting at the sum of the α-scaled widths of all strict ancestors and earlier copies of the same set, with length α times its width. Along each label the intervals concatenate from 0 to αA(x). Mirror the second family about the other end, from L back to L−αB(x). The union covers [0,L] at every label. Enlarge each closed segment to an open interval of its original width. In fact the same proof works whenever the graph joining intersecting, nonnested cosets is bipartite. Positive threshold equality itself cannot cover a closed window with finite open teeth: the bottleneck label needs a positive extension past its endpoints.

## The new obstruction at p²q²

If p²q²|c, let x,y be the projections modulo p²,q². In cyclic order use these five cosets:

    A: x=1
    B: y=1
    C: x=0
    D: x=0 mod p and y=0 mod q
    E: y=0.

Pick one lift of each of (1,1),(0,1),(0,q),(p,0),(1,0). They see exactly AB, BC, CD, DE, EA respectively. On c=36 the labels 1,28,12,18,9 work. Mark only these five lifts. No two disjoint covers exist: to cover both endpoints with disjoint teeth would require giving each adjacent pair both colors, impossible around an odd cycle. Yet the five translates of {A,C,E} each cover every marked label and each tooth occurs three times.

If c has three distinct prime divisors, take the three zero-coordinate slabs and pick one label lying in exactly each pair (the third coordinate is 1). This is the corresponding triangle with three two-element covers. These two cases exhaust the negative side.

## Actual sparse realization

Let k=5 or 3 as appropriate. Give every unmarked label k singleton teeth, one for each of the k covers. Let N be the total number of teeth, M=100Nc. Enumerating teeth by t=0,…,N−1 with sizes g_t, use

    w_t=M+tc+g_t,   h=1/(20c),   L=1/(8M).

The speeds are strictly increasing with gcd(w_t,c)=g_t. Each width 2ch/w_t=1/(10w_t) is less than L; the sparsity gate Lw_t≤1.01/8<g_t−2ch holds. A coset with that size is selectable by a phase shift: at desired center t₀ and lift j in the coset, take phase w_t(t₀+j)/c mod 1 in the subtractive convention. The LP uses each cover for L/k. Each original tooth pays (k+1)L/(2k)<1/(10·1.01 M), and each new tooth pays only L/k. The LP therefore works with strict slack. No contiguous schedule covers that window, since endpoint covers would be disjoint. More precisely its supremum is at most the maximum tooth width, strictly below L.

## Replay

```python
from math import gcd
from itertools import combinations
def check(c,p,q,r=0):
 V=range(c)
 if r:
  S=[{x for x in V if x%t==0} for t in (p,q,r)]
 else:
  S=[{x for x in V if x%d==b} for d,b in
     [(p*p,1),(q*q,1),(p*p,0),(p*q,0),(q*q,0)]]
 k=len(S)
 marks=[]
 for i in range(k):
  pair=[x for x in V if {j for j in range(k) if x in S[j]}=={i,(i+1)%k}]
  marks.append(pair[0])
 for x in V:
  if x not in marks:S += [{x} for i in range(k)]
 N=len(S);M=100*N*c
 for t,B in enumerate(S):
  g=len(B); w=M+t*c+g
  assert gcd(w,c)==g and {x for x in V if (x-min(B))%(c//g)==0}==B
  assert 8*M<10*w and 10*w*((k+1)//2)<8*M*k and 10*w<=8*M*(10*g-1)
 for j in range(k):
  P={(j+2*i)%k for i in range((k+1)//2)}
  assert set.union(*(S[i] for i in P), *S[k+j::k])==set(V)
 print(c,marks,N)
for c in (36,72,108,100):check(c,2,3 if c!=100 else 5)
for c in (30,60):check(c,2,3,5)
```

For c=36 this deliberately redundant witness uses 160 teeth. Its purpose is the first failing two-prime modulus, not minimizing the tooth count.

# The exact minimum extra-prime sum is 51 on the 2²⁴ half-gap tape

Use the [previous upper certificate and model](https://github.com/eliottcassidy2000/each-problem/commit/520b056cde580b5d4bfdcce96c9f821b4b0ee8c7). From 3, reveal the parity and the least dyadic upper bound of each true half-gap, and allow any positive half-gaps with those observations. Add twice each candidate half-gap. An endpoint divisible by a guard prime is forbidden unless equal to the guard. The guards 3,5,7 are fixed. The goal is binary row 238 under adjacent absolute differences, over the entire tape, on every admissible candidate.

**Theorem.** With no ceiling on additional primes the minimum sum of their values is **51**, attained only by {11,17,23}. Its sufficiency is the linked full-tape result. Here we settle the lower bound. Minimum cardinality is a different question.

## The missing witness

In the 239 consecutive half-gaps from 190860431 to 190865237 (indices 10600506 through 10600744, indexing from 0 at prime 3), change only the following 20-gap segment at offset 209, between 190864451 and 190865071:

    13 15 5 3 39 18 7 21 3 14 15 7 21 12 15 3 8 4 2  85
     9  9 7 3 33 18 5 19 3 12 15 5 21 10 11 3 6 4 2 115

Both sums are 310. Every coordinate keeps its two observations. Every endpoint passes 3,5,7,17,31. Since the segment returns to its true endpoint, leave the entire rest of the tape unchanged, on both sides. The cone's apex changes **0 to 2**. This is a global counterexample to the last cheaper pair {17,31}, not a prime counterexample to Gilbreath.

## Four clauses, including arbitrarily large primes

For each splice collect the prime divisors of its *moved composite endpoints*. This finite set consists of exactly those primes detecting this candidate, since a prime endpoint is exempt from its own test. Any sufficient bank must hit every set. Here are the sets restricted to primes ≤34, in replay order:

1. [Two-gap edit](https://github.com/eliottcassidy2000/each-problem/commit/e88c21f928a513ffe937bf7d7081286d6f5cc501): {17}. The full set is {17,2591,4357}.
2. [First 19-gap edit](https://github.com/eliottcassidy2000/each-problem/commit/cbab22a611a4e5e06b7999cdddf42441eb8abd9d): {11,29,31}.
3. [Second 19-gap edit](https://github.com/eliottcassidy2000/each-problem/commit/520b056cde580b5d4bfdcce96c9f821b4b0ee8c7): {23,31}.
4. New edit: {11,13,29}.

At cost ≤51 the first clause forces 17. Budget 34 remains. Buying 31 then misses the fourth clause. Without 31 the third forces 23, leaving just 11 to hit the other two. Conversely, the upper certificate costs exactly this much.

Without any budget, the first full set is disjoint from each later set and the intersection of the last three full sets is exactly {43,53,653}. Thus **only nine pairs remain possible**: one prime in {17,2591,4357} and one in {43,53,653}. This is necessary only. In particular, any pair costs at least 60. No implication about the minimum product is being drawn.

## Standalone local replay (Python 3, assertions enabled)

Only trial division is needed to replay the four failures. The following local prime intervals lie in the tape since its final prime is 310248343 in the cited certificate. To check the optional absolute addresses, sieve the odd numbers from 3 through 310248343, excluding multiples starting at each odd prime's square. The indices of the first primes in the replay are 10655260, 11660551 (twice), 10600506. The original and edited apex pairs are (1,3), (0,2), (0,2), (0,2).

```python
from math import isqrt
def prime(n):return n>=2 and all(n%p for p in range(2,isqrt(n)+1))
def fac(n):
 F=set();a=2
 while a*a<=n:
  while n%a==0:F.add(a);n//=a
  a+=1
 if n>1:F.add(n)
 return F
def replay(a,off,segment):
 P=[x for x in range(a,a+10000,2) if prime(x)][:240]
 assert P[0]==a and len(P)==240
 h=[(y-x)//2 for x,y in zip(P,P[1:])]
 g=h.copy();g[off:off+len(segment)]=segment
 def obs(z):return ((z-1).bit_length(),z%2)
 assert list(map(obs,h))==list(map(obs,g)) and sum(h)==sum(g) and min(g)>0
 def ap(u):
  for i in range(238):u=[abs(x-y) for x,y in zip(u,u[1:])]
  return u[0]
 y=a;F=set()
 for i,t in enumerate(g):
  y+=2*t
  if y!=P[i+1] and not prime(y):F.update(fac(y))
 assert not F&{3,5,7}
 print(a,P[-1],off,h[off:off+len(segment)],ap(h),ap(g),sorted(F))
 assert ap(h)<2 and ap(g)>=2
 return F
S=[
replay(191909149,199,[6,126]),
replay(211132081,220,[18,5,19,8,4,3,3,5,123,12,10,2,3,9,34,9,11,9,13]),
replay(211132081,220,[20,7,17,6,4,3,3,5,123,10,12,2,3,9,34,9,11,9,13]),
replay(190860431,209,[9,9,7,3,33,18,5,19,3,12,15,5,21,10,11,3,6,4,2,115])]
P=set.union(*S)
print('pairs',[(a,b)for a in S[0] for b in P if all({a,b}&s for s in S)])
print('intersection',sorted(set.intersection(*S[1:])))
assert S[0]=={17,2591,4357} and S[0].isdisjoint(set.union(*S[1:]))
assert set.intersection(*S[1:])=={43,53,653}
assert [sorted(x for x in s if x<=34) for s in S]==[[17],[11,29,31],[23,31],[11,13,29]]
```

The large search that located the last splice is not a premise of the proof. In particular, no absence claim for that search is needed.

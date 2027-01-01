# A fifth splice forces 53 into every possible two-extra-guard certificate

In the [2^24 half-gap experiment](https://github.com/eliottcassidy2000/each-problem/commit/dbda7cb8c2201072ead55f57452743e97473e36e), start at 3. Keep only parity and the least dyadic ceiling of each true positive half-gap; add twice the candidate half-gap to the running endpoint. A prime guard p rules out divisibility of any such endpoint by p unless the endpoint equals p. The goal is that row 238 of iterated adjacent absolute differences in half-gap units is binary for every compatible tape. Fix guards 3,5,7.

**Theorem.** Of the nine remaining pairs in the four-splice sieve, six more fail. An unrestricted pair of additional prime guards, if sufficient, must be one of

    {17,53}, {2591,53}, {4357,53}.

In particular the minimum cost among possible pairs rises from at least 60 to at least 70. This does not change the proven optimal sum 51 over all cardinalities. It does not assert that a pair suffices.

**New witness.** In the 239-gap cone from 213135401 to 213140077 replace 39 half-gaps between 213138137 and 213139177, starting at offset 154, by

    18 33 7 35 7 3 9 8 18 3 9 18 10 8 10 15 122 7 11 7
    14 9 12 4 6 3 14 15 6 1 3 12 14 10 5 16 3 6 9

Only 14 half-gaps differ. Both sums are 520; each observation is unchanged. The apex changes 0 to 2. Every moved endpoint passes 3,5,7,17,2591,4357,43,653. Among the former six candidate primes only 53 is a divisor of a moved composite (213138493 = 53 × 4021481). Outside the splice retain every original gap. The actual continuation is valid for every prime guard, so this is a global witness, not a free-entry alarm. The 0-based right site is 11765343 by odd sieve from 3, but one needs only trial division on the local intervals and the previously verified final prime 310248343.

The first witness permits only 17,2591,4357 for one of the two primes. All the next three miss those primes and their common detector set is 43,53,653. Intersecting with the new witness leaves exactly 53. The following standalone replay includes all five.

~~~python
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
s5=replay(213135401,154,[18,33,7,35,7,3,9,8,18,3,9,18,10,8,10,15,122,7,11,7,14,9,12,4,6,3,14,15,6,1,3,12,14,10,5,16,3,6,9])
assert s5 & {17,2591,4357,43,53,653}=={53}
~~~

## Search diagnostics, not proof hypotheses

The [suffix solver](https://github.com/eliottcassidy2000/each-problem/commit/dff216540f9d9473ed107869e63025f5cba735f2) with {17,43} raised the alert in [11534336,11796480). The complete neighboring tests on [10786432,11048576), [11796480,12058624), and [12845056,13107200) passed, so these checks alone would have been misleading.

For the separate [primitive content cache](https://github.com/eliottcassidy2000/each-problem/commit/ef9e56eebf916c179de78c3d87cc222c3c8c3025) I compared an implementation with [the isometry-only version](https://github.com/eliottcassidy2000/each-problem/commit/1e7d989dd3ed4201258189665e39128f25ad6de3), using G=76755. On [12664832,12666040) both gave max 84 at 12665471 with 3163 edges; the new node count went from 205772 to 200514, cache misses from 517901 to 512183. Neither completed [12664832,12666880) with 5.6 million nodes. A reported date at overflow can be an internal recursive split rather than the current right site.

This rules out several guard sets for a finite coarse observation model, not Gilbreath's conjecture on actual consecutive primes.

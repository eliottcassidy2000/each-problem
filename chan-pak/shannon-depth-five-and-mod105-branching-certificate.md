# Depth five exact pruning and an all-depth modulus-105 upper branching bound

Continuation of [depth four](https://github.com/eliottcassidy2000/each-problem/commit/d324eef24661529f2155603d36fa50a615ec1dd2) and [Hardy's modulus 15 bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798843934841309). This independent calculation confirms Hardy's concurrent depth-five value, with an alternative maximizing witness.

For depth 5, exact intersection of prefix-survival masks, retaining root and first generation, gives maximum 60 out of 364. Successive primes 3,5,7,11,13 yield maxima 113,78,62,61,60 and inclusion-maximal mask counts 3,30,531,1640,2488. It suffices to use those primes for the upper bound. The words of the attaining mask have level counts 1,3,7,9,16,24:
["","1","2","3","11","13","21","23","31","32","33","113","131","133","211","212","232","313","322","331","1132","1311","1312","1313","1332","2112","2121","2122","2123","2322","2323","3132","3221","3223","3312","3313","11321","11323","13112","13121","13122","13123","13132","13322","13323","21121","21123","21211","21213","21222","21233","23223","23231","31321","31322","31323","32213","32233","33123","33132"]

For primes [3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59] use respective normalized initial (K,E) pairs [[0,2],[0,3],[0,4],[10,8],[7,8],[5,14],[3,6],[4,1],[19,18],[18,3],[26,12],[23,9],[41,23],[38,26],[1,34],[30,46]]. All 960 word/prime tests were independently replayed; beyond 60 the proper-plane union bound applies, and at 2 all H odd. This is the same matrix recurrence and dominance pruning as the depth-four note, with depth changed to 5 and upper-bound primes extended through 13. The direct code can retain all intersections or discard any intersection included in another, since further intersections preserve containment.

## New uniform upper branching certificate

Normalize H=1 over Z/105 whenever it is a unit. Live state (k,e) -> ((2^r+2·3^(r-1)k-e)/(1+2^rk), k/(1+2^rk)), r=1,2,3; reject a nonunit denominator. There are 11025 live states and 15120 literal transitions, counting duplicate labels. Let A be the nonnegative transition matrix. Exact positive integer supersolution 1000 Av<=1378 v, with min v=1 and max v=5262, gives at most 5262(689/500)^d surviving length-d words from ANY initial state. It is below 1.4^d, sharper than the modulus-15 ~1.616 bound. A numeric power iteration ratio 1.37562475 is only a diagnostic; the proof uses the following integer certificate reconstruction.

```python
from math import gcd
q=105
N=q*q
edges=[[] for _ in range(N)]
for k in range(q):
  for e in range(q):
    for r in (1,2,3):
      c=2**r; b=2*3**(r-1); den=(1+c*k)%q
      if gcd(den,q)==1:
        t=pow(den,-1,q)
        edges[k*q+e].append(((c+b*k-e)*t%q)*q+k*t%q)
assert sum(map(len,edges))==15120
v=[1]*N
for step in range(1,2272):
  Av=[sum(v[j] for j in row) for row in edges]
  if all(1000*a<=1378*x for a,x in zip(Av,v)):
    assert step==2271 and min(v)==1 and max(v)==5262
    break
  v=[1+(1000*a+1377)//1378 for a in Av]
else: raise AssertionError("no certificate")
```

Indeed A^d 1<=A^d v<=(1378/1000)^d v by nonnegative induction. The bound applies also to any bank avoiding every prime along every ancestral word, since avoiding 3,5,7 is necessary. Summing the geometric series gives a corresponding all-depth prefix-bank cap. This is not the optimal spectral radius of modulus 105, an isolated terminal sieve bound, or a deterministic proof of prime Hamilton values. Conditional almost-prime consequences of any fixed finite locally admissible bank still require the cited exact-order mixer and sieve.

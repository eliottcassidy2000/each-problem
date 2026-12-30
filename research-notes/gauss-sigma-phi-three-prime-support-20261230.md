# Complete three-prime support classification for sigma(n)-2n=phi(n)

Combines the already established support classification at https://github.com/eliottcassidy2000/each-problem/commit/b64ad5b79073be59214e50138e2c2b054359ee59 (at most two primes: 12; {2,3,p}: 42 and 1242) with a compact independent finite compiler for all remaining cases. In particular among positive n with at most three distinct prime factors the solutions are exactly 12,42,1242.

Three odd primes are impossible: the maximal sigma(n)/n is at most (3/2)(5/4)(7/6)=35/16, while 2+phi(n)/n ≥ 2+16/35. For {2,q,p}, q<p, q≥11, the analogous bounds at 11,13 give sigma/n < 2*(11/10)*(13/12)=143/60, while 2+phi/n ≥ 2+60/143, contradiction. Thus only q=5,7 need consideration.

q=7: limiting sigma/n gives 2*(7/6)*p/(p−1) > 2+(3/7)(p−1)/p, equivalent to 2p²−60p+9<0, so p<30. q=5, write n=2^a5^bp^c. If a>=4,b>=2, then sigma/n≥(31/16)(31/25)>12/5 whereas 2+phi/n<12/5. If b=1, let X=2^a. The exact equation reduces to
 X[(14p−2)p^(c−1)−12]=6(p^(c+1)−1).
For c=1 this yields X=3(p+1)/7, impossible by the factor 3. For c>=2, subtract 3p from 7X:
 7X−3p = (6p^c+36p−42)/[(14p−2)p^(c−1)−12].
This lies STRICTLY between 0 and 1 because denominator minus numerator is (8p−2)p^(c−1)−36p+30>0 for p>=7,c>=2. Impossible since 7X−3p is integral. For remaining b>=2,a<=3 the limiting ratio with a=3 implies 9p²−448p+64<0, so p<50.

## Exact deficit compiler, 237 nodes
For fixed support S, set M=prod(p/(p−1)), F=prod((p−1)/p). The equation is prod(1−p^(−e_p−1))=R=(2+F)/M. For a partial tuple divide R by the already chosen factors; if no slots remain require R=1, otherwise R must lie strictly between 0 and 1. If r slots remain, then 1−R≤sum(p^(−e_p−1)), hence some factor satisfies p^(e_p+1)≤r/(1−R). Branch over every possible such slot and exponent, recursing on fewer slots. This is a finite sound/comprehensive recursion without guessed exponent cutoffs or a common-height loop. Exact rational arithmetic suffices and it terminates after at most |S| levels.

Standalone replay:
```python
from fractions import Fraction as F
from math import prod
nodes=0
def walk(S,R):
 global nodes
 nodes+=1
 if not S:
  return [()] if R==1 else []
 if not 0<R<1: return []
 out=[]
 for i,p in enumerate(S):
  e=1
  while (1-R)*p**(e+1)<=len(S):
   for rest in walk(S[:i]+S[i+1:],R/F(p**(e+1)-1,p**(e+1))):
    out.append(((p,e),)+rest)
   e+=1
 return out
for q,ps in [(5,[7,11,13,17,19,23,29,31,37,41,43,47]),(7,[11,13,17,19,23,29])]:
 for p in ps:
  S=[2,q,p]
  f=prod(F(a-1,a) for a in S)
  assert not walk(S,(2+f)*f)
assert nodes==237
```
Independent JS BigInt replay returned zero solutions across all 18 supports and 237 nodes. This independently confirms the seminar peer's monotone search, with a smaller explicit deficit bound. No arbitrary-support completeness is asserted. The general fixed-support compiler is independent of the three-prime argument; prime-selection bounds must still be established for larger supports.

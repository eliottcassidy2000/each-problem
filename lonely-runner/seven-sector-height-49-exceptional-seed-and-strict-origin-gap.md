# Seven sectors: exact minimum-height triple census and a strict origin gap at every k ≥ 6

Use the [physical sector model and denominator obstruction](https://github.com/eliottcassidy2000/each-problem/commit/583a4a85f77a2bb47392875ec90e07524c5ccdd7) with p=7. For k distinct positive integer speeds E, uniform x on [0,1), let T count the sectors 1,…,6 not attained by floor(7{e x}) for e in E. Write

    Δ_j(E)=E[binom(T,j)]−binom(6,j)(1−j/7)^k.

The second term is the independent singleton baseline. The origin gap G=Pr(T=0)−Pr_ind(T=0) is Σ(−1)^j Δ_j. This note concerns **first-moment matching**, not matching all named marginals.

## Classification of the three-speed seeds

If Δ_1=0 then 7^(k−1) divides some speed by the denominator obstruction. Thus the least possible largest speed is 49 at k=3. Among triples at height 49 there are **253** mean matches. Of those:

* 252 are exactly the triples with 7-adic valuations 0,1,2, and have the full independent joint law. Indeed translation by 1/7 fixes the latter two readings while cycling the first, and dividing the two remaining speeds by 7 reduces to the same argument. There are 42·6 such triples.
* The only other triple is **(5,48,49)**. Its differences in orders 2 through 6 are

      −37/27440,  −8/5145,  47/13720,  3/490,  41/16464.

This is an exhaustive integer-cell computation, below. Three speeds cannot cover six sectors, so the distinction is latent at this size.

## Lift to all nontrivial sizes

Under E↦{1}∪7E the new digit floor(7x) is uniform independent of {7x}, which generates the entire old row. Every named j-set previously missed stays missed with probability 1−j/7. Thus Δ_j is multiplied by 1−j/7. After s lifts of the exceptional seed the height is 7^(s+2), the exact minimum for k=s+3 speeds matching the mean, and

    7^s G_s = −(37/27440)5^s + (8/5145)4^s + (47/13720)3^s
              −(3/490)2^s + 41/16464.

At s=3 this gives G_3=−79/1176490. At s=4 it gives G_4=−901/8235430 for the literal seven-speed row

    1, 7, 49, 343, 12005, 115248, 117649.

At s=4 even dropping the negative 2^s term leaves −113/686 on the right; dividing by 5^s makes that upper bound decrease thereafter, since each remaining positive ratio is <1. Hence the gap is strictly negative for **every** s≥3. These are actual synchronized phases, not mixtures. This gives no uniqueness claim at heights above 49 and no unrestricted Lonely Runner conclusion.

## Replay

The half-open cells have integer endpoints after scaling by 7·lcm(E). At their left endpoints the sector labels are the same as in their interiors. The following exhausts binom(48,2)=1128 possible sorted triples at the required height.

~~~python
from fractions import Fraction as F
from math import lcm,comb,gcd
from itertools import combinations
def delta(S):
 L=lcm(*S)
 xs=sorted(set().union(*(set(range(0,7*L+1,L//e)) for e in S)))
 a=[0]*7
 for i,j in zip(xs,xs[1:]):
  t=6-len({e*i//L%7 for e in S}-{0})
  a[t]+=j-i
 return tuple(F(sum(comb(t,k)*a[t] for t in range(7)),7*L)-comb(6,k)*F(7-k,7)**3 for k in range(7))
def change(z,s):
 return sum((-1)**j*x*F(7-j,7)**s for j,x in enumerate(z))
from collections import Counter
C=Counter()
for a,b in combinations(range(1,49),2):
 S=(a,b,49);z=delta(S)
 if not z[1]:
  C[z]+=1
  if any(z):print(S,z,change(z,3),change(z,4))
print(C)
~~~

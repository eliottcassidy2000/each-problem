# A two-tick optimum and an additive-one dispatcher at every height

Use the [late-grid intersection](https://github.com/eliottcassidy2000/each-problem/commit/67a8898f8c0d0c76b51df99da800687a318916f3) C={1,5,7,9,10,11,13,14,19,23,24,25}. See the [fixed-core continuous maximum](https://github.com/eliottcassidy2000/each-problem/commit/3653798d48f3109d25e986e2d9ad003c92bdb2e1) and [second worst extension](https://github.com/eliottcassidy2000/each-problem/commit/af8c47cecbb7bb2020bcda89cdf9fa9166cd1401). Following the shared logarithmic dispatch / radix argument, remove the unspecified large-prime initialization entirely.

Let m(B) be the fewest real times serving every C∪{u}, 1≤u≤B, at closed clearance 1/14. Include repeated core speeds harmlessly: as soon as there is a noncore u, every working menu serves the core anyway. Discard any tick unsafe for C.

**Exact two-tick capacity:** the largest B with m(B)≤2 is **175**. More generally, for m≥2 the largest B servable by m ticks lies between
     
    176·14^(m−2)−1   and   14^m−1.

Thus for B≥14 the lower bound ceil(log_14(B+1)) is exact or short by just one tick. It is exact for B+1 in (14^(m−1),176·14^(m−2)].

*Upper bound on capacity.* If B≥14^m put the 14^m+1 consecutive vectors jt mod 1 for j=0,...,14^m in half-open 1/14 boxes in m dimensions. A positive index difference u is strictly bad at every coordinate. No factor 26 is needed to put u outside C: retained ticks are C-safe.

*Lower bound on capacity.* Start with **45/176 and 57/176**. They have core minima 21/176 and 15/176 respectively. Write x=45u mod 176 represented centrally. A simultaneous miss requires |x|≤12 and |13x|_176≤12 since 57≡13·45. Impossible for 1≤|x|≤12 because 13≤13|x|≤156. Hence 176 divides u. Append

    t_j=45/176 + 1/(176·14^j),   1≤j≤m−2.

The movement of every core phase is at most 25/2464, below the initial slack 21/176−1/14. For u=176v write v=14^e w with 14 not dividing w. If 0<v<14^(m−2), t_(e+1) gives phase w/14, good even at equality. The first miss of this explicit family is exactly 176·14^(m−2).

*Finite exclusion at 176.* Arbitrary real times cause no gap in the following certificate. For one tick keep every speed it serves, together with C. Maximize their minimum clearance on the half-circle. A positive maximum lies at 1/2 or at opposing slopes i and −j (the same tent allowed), hence at a rational with denominator at most 2B. Replacing each tick independently this way never loses a served speed. For B=176 there are 851 distinct bad masks on the resulting core-safe grid; every two intersect. Python 3 replay:

```python
from math import gcd
C=[1,5,7,9,10,11,13,14,19,23,24,25]
def test(B):
 T={}
 for q in range(2,2*B+1):
  for a in range(1,q//2+1):
   if gcd(a,q)>1 or any(14*min(a*v%q,-a*v%q)<q for v in C): continue
   Z=sum(1<<v for v in range(1,B+1) if 14*min(a*v%q,-a*v%q)<q)
   T.setdefault(Z,(a,q))
 print(len(T))
 for x in T:
  for y in T:
   if not (x&y):return T[x],T[y]
assert test(176) is None
```

This does not give all higher capacities or prove unrestricted LRC. The bridge is between the [mixed-radix band lift](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17423) and the [fattening calculation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17333): retain one strict anchor for the entire tail, but the new speed is allowed to land on the closed wall.

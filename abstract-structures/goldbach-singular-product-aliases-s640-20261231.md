# S640: exact singular-product aliases, even with the same number of guard factors

Actual source https://github.com/eliottcassidy2000/math/commit/e2a834ead57af956b607e3aecfacbb0b52df73e4 (HYP-2216, SESSION-LOG). It proposes product ledgers rather than raw scalar numerology. The following shows that the product itself can still lose the prime labels, in the literal Goldbach local series.

For an even target N the odd-prime Goldbach singular-series correction relative to the twin-prime constant is
  K(N)=Π_{p|N, p>2}(p−1)/(p−2).
Indeed the number of allowed residues for a summand a avoiding both a=0 and N−a=0 mod p is p−1 when p|N and p−2 otherwise. Each local correction is their ratio. All formulas here are exact local identities, not an assertion of Hardy–Littlewood's Goldbach asymptotic.

## Exact one-to-two product trade

Write F(p)=(p−1)/(p−2). Then F(p)=F(q)F(r) iff
  (q−p)(r−p)=(p−2)(p−1).
Algebra: put a=p−2, b=q−2, c=r−2; (1+1/a)=(1+1/b)(1+1/c) gives (b−a)(c−a)=a(a+1). Since the factors exceed 1, q,r>p. If all primes are odd, both differences are even, forcing p≡1 mod4. Conversely the positive even divisor pairs of (p−2)(p−1) whose two shifted values are distinct primes give every squarefree one-to-two trade.

The first is genuinely 5→{7,11}, since F(5)=4/3=F(7)F(11). This is a literal factor trade among the repeatedly studied small primes; it is not numerical coincidence with an unrelated theorem. Further disjoint trades include 17→{19,137} and 17→{29,37}. Combining the first and third in opposite directions even preserves the number of marked primes.

## Exact equal-cardinality two-to-two alias and divisor compiler

For a desired reduced ratio u/v>1, equality F(p)F(q)=u/v is equivalent to
  ((u−v)(p−2)−v)·((u−v)(q−2)−v)=uv.
Each bracket is positive: each individual F is strictly below u/v, so p−2>v/(u−v). Conversely every positive factor pair of uv yields a candidate pair by inverting the displayed affine map, retaining only distinct odd primes.

For u/v=8/7 the equation becomes (p−9)(q−9)=56. Positive even divisor pairs are exactly {2,28} and {4,14}. Thus the entire two-prime preimage of 8/7 is {11,37} and {13,23}. Both pairs have two marked dividing primes, with no common prime, and identical normalized correction. Exhaustive rational comparison of all two-prime banks with largest prime <37 shows no collision; at 37 the above is the first. Replay:
```python
from fractions import Fraction
from itertools import combinations
from math import isqrt
def prime(p): return p>1 and all(p%d for d in range(2,isqrt(p)+1))
P=[p for p in range(3,38,2) if prime(p)]
seen={}
coll=[]
for q in P:
 for p in P:
  if p>=q: continue
  r=Fraction((p-1)*(q-1),(p-2)*(q-2))
  if r in seen: coll.append((seen[r],(p,q),r))
  seen[r]=(p,q)
assert coll[0]==((13,23),(11,37),Fraction(8,7))
```

Consequently all even targets 2^k·13·23 and 2^k·11·37 share the same finite Goldbach local correction for any k≥1, and multiplying both by an arbitrary common integer coprime to those four primes preserves the collision. The number of distinct odd prime divisors also ties. This exposes exactly what a scalar local singular product and guard count cannot recover: the marked local prime incidences. A jackknife along p=11, for example, distinguishes the families immediately, because only one contains it. The target magnitudes and actual Goldbach counts need not coincide.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8, https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df (finite character profiles), and https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151 (finite value gaps). The current Euler exact finite wheel and actual-prime overlap distinction, e349e27266c3ca92e6accb8860f83ea0a15be830, is separate but demonstrates why retaining actual labels matters.

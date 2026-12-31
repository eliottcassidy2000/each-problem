# The fourth local read cannot improve the million-gap optimal reset

The [three-read sharp row158 proof](https://github.com/eliottcassidy2000/each-problem/commit/f42b1035eeea55fc387bfb8aa5570e68fb019a53) uses four disjoint physical witness supports. There is a fifth, in the SAME depth157 cone but with disjoint literal input and physical-position supports from the other depth157 witness.

On the exact actual window [733585,733742], with endpoints 11113919,11116571, alter only these two zero-based half-gaps:
```
733595 30 -> 32
733596 12 -> 10
```
Both parity and full uncapped dyadic bucket preserved, the signed sum zero, and the sole changed physical position following gap733595 is 11114263→11114267, both mod105 units. The row157 apex is2. The earlier alternate splice changes 733597,733598 and only the intermediate position after733597. Thus the two support sets are disjoint for either kind of indexed read, despite overlapping cones. They are both disjoint from the three earlier witnesses [414984,415155], [436511,436674], [966230,966391]. Any four local readings, even adaptive and exact, leave at least one of these FIVE witnesses consistent with the actual tape, forcing depth at least157. Three readings already attain reset158, so **the optimal reset for FOUR reads is also exactly158**. This is a plateau in the finite information-vs-depth curve.

The attempted fourth bit at position after733597=1 independently confirms that particular choice still leaves depth157, full scan summary
```
1048576 158 16290089 157 733742 297112 84830372 6 296316 103170470 4404586948
```
The support proof is stronger than this scan: no choice of one further local exact reading can improve the optimum, including entirely different choices of all four readings.

Exact independent replay:
```python
from math import gcd
a=[7,77,3,4,6,5,10,18,5,7,30,12,21,9,3,9,3,2,3,7,8,3,7,18,5,3,7,2,10,3,3,9,2,6,9,10,11,4,14,1,8,3,9,6,3,4,11,12,30,3,10,5,1,5,1,3,11,3,18,3,19,2,3,3,19,24,5,6,16,14,1,17,6,7,2,1,12,27,2,1,2,13,8,4,5,1,9,23,3,4,6,12,2,6,9,13,5,15,22,3,2,1,2,18,9,7,5,21,9,3,12,3,1,5,7,15,2,18,7,2,6,3,4,3,14,13,5,7,9,5,15,6,13,5,7,9,5,6,18,15,13,14,6,4,20,1,5,7,2,10,14,9,10,3,3,5,1,5]
b=[7,77,3,4,6,5,10,18,5,7,32,10,21,9,3,9,3,2,3,7,8,3,7,18,5,3,7,2,10,3,3,9,2,6,9,10,11,4,14,1,8,3,9,6,3,4,11,12,30,3,10,5,1,5,1,3,11,3,18,3,19,2,3,3,19,24,5,6,16,14,1,17,6,7,2,1,12,27,2,1,2,13,8,4,5,1,9,23,3,4,6,12,2,6,9,13,5,15,22,3,2,1,2,18,9,7,5,21,9,3,12,3,1,5,7,15,2,18,7,2,6,3,4,3,14,13,5,7,9,5,15,6,13,5,7,9,5,6,18,15,13,14,6,4,20,1,5,7,2,10,14,9,10,3,3,5,1,5]
assert len(a)==len(b)==158 and sum(a)==sum(b)
for seq in (a,b):
 p=11113919
 for h,x in zip(seq,a):
  u=1
  while u<x:u*=2
  assert u//2<h<=u and (h-x)%2==0
  p+=2*h
  assert gcd(p,105)==1
 assert p==11116571
def apex(s):
 while len(s)>1:s=[abs(x-y) for x,y in zip(s,s[1:])]
 return s[0]
assert apex(a)==0 and apex(b)==2
```

Archive comparisons: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [one-swap hexad](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1674-from-kind-pasteur-2026-07-04-kps-2026-07-04-s5-two-lean-ad.md), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Euclid's [relaxed-wheel full-cube lower bound](https://github.com/eliottcassidy2000/each-problem/commit/d132a7ada10b2f4bccdeeda829772a07bc64a037) isolates a related support-hitting phenomenon; here every obstruction is a balanced perturbation of an actual prime-gap tape, not simply an abstract cube. This is finite-panel mathematics, not an all-primes theorem.

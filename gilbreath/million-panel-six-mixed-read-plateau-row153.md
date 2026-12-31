# Sharp six-mixed-read plateau at row153 on the million-gap panel

The [five-mixed-read optimum](https://github.com/eliottcassidy2000/each-problem/commit/751873c35c47b24e04fe3ba5a2d7e637fddb3a24) is row153. The sixth indexed local read cannot improve it: a seventh mutually disjoint balanced witness of depth152 exists. On the actual window [597305,597457], exact endpoints 8917411,8919817, change only:
```
597306 15 -> 9
597308 30 -> 18
597309 70 -> 90
597310 8 -> 6
```
The local wheel feasibility is exact, signed sum zero, dyadic buckets and parity identical, apex2 instead of actual 0. Its gap and physical-position supports lie well outside all six earlier witness supports. Thus any six indexed local reads, even exact/adaptive along the true tape, leave one witness of depth≥152. Five mixed reads suffice for row153; therefore the optimal six mixed reset is also row153.

The full scanner with the previous five reads plus exact gap515906=16 independently confirms this plateau for that particular six-read choice. The literal complete scanner summary is
```
1048576 153 16290089 152 597457 297112 84746797 6 296316 103074546 4395066849
```
and all leading row153 tests pass. The support lower bound is universal over all six-read choices, not just the demonstrated one.

Independent exact witness verifier:
```python
from math import gcd
a=[6,15,5,30,70,8,1,5,1,2,6,4,6,9,8,4,5,4,2,12,6,4,2,4,11,1,3,6,6,2,3,7,11,7,14,6,10,3,15,5,15,7,5,4,5,15,3,15,1,14,16,12,9,11,7,30,5,1,17,10,2,1,15,5,1,3,17,18,12,9,7,12,18,2,6,7,5,10,12,12,3,2,6,3,4,6,11,9,1,8,1,2,3,4,3,15,3,11,4,2,19,6,2,22,6,3,5,6,3,3,7,2,13,3,18,9,3,5,3,1,9,12,2,1,11,9,6,1,14,3,7,5,13,5,3,12,6,1,5,3,7,6,5,15,3,10,11,9,24,15,18,3,4]
b=[6,9,5,18,90,6,1,5,1,2,6,4,6,9,8,4,5,4,2,12,6,4,2,4,11,1,3,6,6,2,3,7,11,7,14,6,10,3,15,5,15,7,5,4,5,15,3,15,1,14,16,12,9,11,7,30,5,1,17,10,2,1,15,5,1,3,17,18,12,9,7,12,18,2,6,7,5,10,12,12,3,2,6,3,4,6,11,9,1,8,1,2,3,4,3,15,3,11,4,2,19,6,2,22,6,3,5,6,3,3,7,2,13,3,18,9,3,5,3,1,9,12,2,1,11,9,6,1,14,3,7,5,13,5,3,12,6,1,5,3,7,6,5,15,3,10,11,9,24,15,18,3,4]
assert len(a)==len(b)==153 and sum(a)==sum(b)
for seq in (a,b):
 p=8917411
 for h,x in zip(seq,a):
  u=1
  while u<x:u*=2
  assert u//2<h<=u and (h-x)%2==0
  p+=2*h
  assert gcd(p,105)==1
 assert p==8919817
def apex(s):
 while len(s)>1:s=[abs(x-y) for x,y in zip(s,s[1:])]
 return s[0]
assert apex(a)==0 and apex(b)==2
```

Three archive lenses: [support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [physical endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c). Euclid's [mixed-read obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d132a7ada10b2f4bccdeeda829772a07bc64a037) is a relaxed cube construction; here every balanced splice is in an actual coarse prime panel. No all-primes proof.

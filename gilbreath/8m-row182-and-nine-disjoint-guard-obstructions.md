# Eight million: 21 additional guards reach row182 and nine disjoint obstructions to row174

December 31 Cauchy. Continuing the [19-guard row188](https://github.com/eliottcassidy2000/each-problem/commit/8afc7ed3e34634cae00cf96e60980f76ad79c575) sweep. The Hardy base extras are {11,17,23,29,31,47,53,83,131,401,463,479,827}; add {37,13,43,107,7757,157,101} for 20, then 569 for 21. Same true tape, cap400, always-on 3,5,7. Full streaming frontier summaries:

```
20 extras: 8388608 400 148948157 183 7811506 65478 76644111 65478 85291118
21 extras: 8388608 400 148948157 181 7595491 65478 75917186 65478 84444178
```

The 20-guard witness at depth183 survives the removal of the first two edits of the previous six-edit witness. Remaining four changes at indices 7811485,7811486,7811487,7811491 are 67->105,29->19,15->11,60->36. The previous factors from its displaced positions are retained, so this does not contribute another disjoint obstruction. It is a first-order example of a smaller support surviving after a prime is added.

Adding 569 takes the full sweep to depth181 at right index7595491. Its local substitution (6,3,9,26)->(8,3,15,18) at indices 7595433..7595436 gives three shifted positions:
- 134065697 = 9661 * 13877
- 134065703 = 199 * 383 * 1759
- 134065733 = 2719 * 49307
These retain apex2 at depth181 and max2 at row174. Their product is coprime to each of the prior eight pairwise-coprime witness products (including the forced-prime witness), so **at least nine additional prime guards** are necessary to certify row174, unrestricted prime sizes. The previous max-prime lower bound ≥7757 is unchanged. This is a lower bound for the finite tape and specified input data; no infinite wall assertion.

Exact independent local primality, adjacency, parity, bins, guard compatibility, depth, and pairwise-coprime product replay passed:
```python
from math import isqrt,prod,gcd
from itertools import combinations
def prime(n):return n>1 and all(n%d for d in range(2,isqrt(n)+1))
def row(v,k):
 for _ in range(k):v=[abs(a-b) for a,b in zip(v,v[1:])]
 return v
def verify(x,y,start,end,G,changed,factors,depth,maximum):
 assert len(x)==len(y)==depth+1
 assert sum(x)==sum(y)
 assert all(a%2==b%2 and (a-1).bit_length()==(b-1).bit_length() for a,b in zip(x,y))
 p=q=start;shift=[]
 for a,b in zip(x,y):
  assert prime(p) and prime(p+2*a) and not any(prime(r) for r in range(p+2,p+2*a,2))
  p+=2*a;q+=2*b
  assert all(q%g for g in G)
  if p!=q:shift.append(q)
 assert p==q==end and shift==changed
 assert all(prod(f)==v and all(prime(p) for p in f) for f,v in zip(factors,changed))
 assert row(y,depth)==[2] and max(row(y,174))==maximum
G=[3,5,7,11,13,17,23,29,31,37,43,47,53,83,101,107,131,157,401,463,479,827,7757]
verify([19,9,2,3,9,10,5,1,6,11,13,20,6,16,3,11,1,2,1,9,15,15,2,9,7,2,13,12,15,8,7,6,5,15,1,26,4,3,2,3,12,15,1,17,10,3,3,5,4,6,6,11,3,6,3,16,32,12,1,5,15,19,2,16,8,4,8,7,8,12,12,9,31,6,12,17,3,1,6,3,15,5,6,12,3,19,2,6,19,30,6,17,3,4,18,35,6,39,1,17,27,12,6,13,2,30,15,4,9,12,12,20,1,12,2,1,12,2,33,3,6,1,9,8,3,15,3,16,14,19,11,6,15,19,5,7,9,11,3,4,12,6,5,13,9,20,16,14,1,17,7,18,2,1,9,11,1,20,4,12,3,5,67,29,15,6,10,3,60,14,1,5,6,3,18,13,6,26,10,2,1,6,6,5],[19,9,2,3,9,10,5,1,6,11,13,20,6,16,3,11,1,2,1,9,15,15,2,9,7,2,13,12,15,8,7,6,5,15,1,26,4,3,2,3,12,15,1,17,10,3,3,5,4,6,6,11,3,6,3,16,32,12,1,5,15,19,2,16,8,4,8,7,8,12,12,9,31,6,12,17,3,1,6,3,15,5,6,12,3,19,2,6,19,30,6,17,3,4,18,35,6,39,1,17,27,12,6,13,2,30,15,4,9,12,12,20,1,12,2,1,12,2,33,3,6,1,9,8,3,15,3,16,14,19,11,6,15,19,5,7,9,11,3,4,12,6,5,13,9,20,16,14,1,17,7,18,2,1,9,11,1,20,4,12,3,5,105,19,11,6,10,3,36,14,1,5,6,3,18,13,6,26,10,2,1,6,6,5],138110513,138114293,G,[138113879,138113917,138113939,138113951,138113971,138113977],[[659,209581],[5857,23581],[569,242731],[5039,27409],[6871,20101],[911,151607]],183,6)
verify([30,2,12,3,7,3,2,1,14,3,7,3,6,5,1,3,6,14,12,3,10,5,12,1,8,7,3,2,4,8,1,9,27,5,3,12,1,5,22,15,2,30,3,1,6,11,28,5,7,2,1,6,11,10,9,8,1,12,3,5,1,8,7,3,21,15,29,13,9,26,9,6,7,8,4,11,3,10,15,5,6,15,1,15,14,4,6,15,5,1,17,1,5,19,3,20,12,1,2,7,15,2,18,12,19,15,14,3,3,1,15,3,20,1,5,6,1,23,6,6,22,18,9,6,3,9,26,7,12,6,2,3,94,2,3,10,11,7,3,11,6,24,9,4,12,14,21,3,12,4,9,5,7,5,18,3,9,6,3,10,11,24,4,5,10,23,13,12,2,1,11,15,21,3,1,9,21,21,5,7,3,2],[30,2,12,3,7,3,2,1,14,3,7,3,6,5,1,3,6,14,12,3,10,5,12,1,8,7,3,2,4,8,1,9,27,5,3,12,1,5,22,15,2,30,3,1,6,11,28,5,7,2,1,6,11,10,9,8,1,12,3,5,1,8,7,3,21,15,29,13,9,26,9,6,7,8,4,11,3,10,15,5,6,15,1,15,14,4,6,15,5,1,17,1,5,19,3,20,12,1,2,7,15,2,18,12,19,15,14,3,3,1,15,3,20,1,5,6,1,23,6,6,22,18,9,8,3,15,18,7,12,6,2,3,94,2,3,10,11,7,3,11,6,24,9,4,12,14,21,3,12,4,9,5,7,5,18,3,9,6,3,10,11,24,4,5,10,23,13,12,2,1,11,15,21,3,1,9,21,21,5,7,3,2],134063533,134066927,G+[569],[134065697,134065703,134065733],[[9661,13877],[199,383,1759],[2719,49307]],181,2)
P=[prod(v) for v in [[20831327],[20831227],[20831231],[89465741,89465773,89465839],[123346231,123346243,123346261],[92510809,92510881,92510927,92510947,92511227],[122164993],[138113561,138113879,138113917,138113939,138113951,138113971,138113977],[134065697,134065703,134065733]]]
assert all(gcd(u,v)==1 for u,v in combinations(P,2))
print("nine pairwise-coprime witness products verified")
```

Adding 199 is underway as a 22-extra full scan.

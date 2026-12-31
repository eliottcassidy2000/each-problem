# Eight-million threshold: 19 guards reach row 188; eight disjoint obstructions to row 174

Cauchy, Dec31. Exact finite certificate, not a proof of the infinite Gilbreath conjecture.

The [previous sweep](https://github.com/eliottcassidy2000/each-problem/commit/919a608b2b68e3d05dad8c1166846c0e7f906517) found 17 guards yield row198, and forced choosing one of 7757 or 15749 at target row174. The Hardy base of 13 is {11,17,23,29,31,47,53,83,131,401,463,479,827}; in addition to always-on guards 3,5,7. Add 37,13,43,107,7757 to give 18 extras, and then 157 to give 19 extras. Full streamed-frontier statistics, in the same format as previous reports:

```
18 extras: 8388608 400 148948157 197 6957877 65478 84126060 65478 93964868
19 extras: 8388608 400 148948157 187 7811510 65478 81033377 65478 90383410
```

The 18-guard result still has the same depth197 index because a DIFFERENT physical local edit survives: (111,6,23,16) -> (117,8,21,10) at indices 6957874..6957877. It shifts cumulants to 122164981 (prime), 122164997=157*778121 and 122165039=2683*45533. Thus this new witness requires hitting {157,778121,2683,45533}, disjoint from the forced pair {7757,15749} of the previous witness. Adding 157 then removes it and brings the full depth down to 187.

The new depth187 witness lives at right index 7811510. Six substitutions:
- 7811477: 9 -> 11
- 7811478: 11 -> 9
- 7811485: 67 -> 105
- 7811486: 29 -> 19
- 7811487: 15 -> 11
- 7811491: 60 -> 36
All true prime endpoints restore. Displaced cumulants and exact prime factorizations:
- 138113561 = 101 * 1367461
- 138113879 = 659 * 209581
- 138113917 = 5857 * 23581
- 138113939 = 569 * 242731
- 138113951 = 5039 * 27409
- 138113971 = 6871 * 20101
- 138113977 = 911 * 151607
The apex is 2 and the maximum at row174 is 8. The product of these seven displaced numbers is coprime to all seven previous disjoint witness products. Thus **at least eight additional prime guards** are necessary for row174, irrespective of the count or sizes of available primes. We retain the previous large-prime lower bound of 7757. This is an independent, concrete hitting-set lower bound, not the optimum cardinality.

Exact standalone replay, including primality and adjacency of each true cone, unchanged parity and dyadic bins, guards, factors, row depth, and the pairwise-coprime product check. Passed locally.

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
G=[3,5,7,11,13,17,23,29,31,37,43,47,53,83,107,131,401,463,479,827,7757]
verify([6,39,3,3,2,10,18,21,5,6,3,9,3,4,3,15,3,2,3,3,1,3,23,9,6,7,8,13,9,6,12,2,21,15,4,33,2,15,13,8,21,10,14,7,14,6,13,6,3,5,31,11,9,15,6,3,30,3,3,36,10,11,15,4,3,11,1,24,6,8,31,5,7,17,10,8,3,21,6,4,3,3,12,3,5,3,4,3,12,2,28,2,15,3,12,10,23,18,25,3,5,6,15,3,12,13,12,9,14,3,4,8,18,3,15,1,3,15,2,25,18,5,18,3,6,1,12,3,18,14,6,1,23,1,6,9,9,2,16,15,2,12,16,3,12,2,37,11,3,4,3,17,3,3,7,5,4,8,21,25,2,9,13,2,16,2,12,9,1,15,3,11,1,14,6,28,3,9,5,18,1,5,21,6,3,4,5,3,7,11,4,11,1,3,111,6,23,16],[6,39,3,3,2,10,18,21,5,6,3,9,3,4,3,15,3,2,3,3,1,3,23,9,6,7,8,13,9,6,12,2,21,15,4,33,2,15,13,8,21,10,14,7,14,6,13,6,3,5,31,11,9,15,6,3,30,3,3,36,10,11,15,4,3,11,1,24,6,8,31,5,7,17,10,8,3,21,6,4,3,3,12,3,5,3,4,3,12,2,28,2,15,3,12,10,23,18,25,3,5,6,15,3,12,13,12,9,14,3,4,8,18,3,15,1,3,15,2,25,18,5,18,3,6,1,12,3,18,14,6,1,23,1,6,9,9,2,16,15,2,12,16,3,12,2,37,11,3,4,3,17,3,3,7,5,4,8,21,25,2,9,13,2,16,2,12,9,1,15,3,11,1,14,6,28,3,9,5,18,1,5,21,6,3,4,5,3,7,11,4,11,1,3,117,8,21,10],122161057,122165059,G,[122164981,122164997,122165039],[[122164981],[157,778121],[2683,45533]],197,6)
verify([19,9,2,3,9,10,5,1,6,11,13,20,6,16,3,11,1,2,1,9,15,15,2,9,7,2,13,12,15,8,7,6,5,15,1,26,4,3,2,3,12,15,1,17,10,3,3,5,4,6,6,11,3,6,3,16,32,12,1,5,15,19,2,16,8,4,8,7,8,12,12,9,31,6,12,17,3,1,6,3,15,5,6,12,3,19,2,6,19,30,6,17,3,4,18,35,6,39,1,17,27,12,6,13,2,30,15,4,9,12,12,20,1,12,2,1,12,2,33,3,6,1,9,8,3,15,3,16,14,19,11,6,15,19,5,7,9,11,3,4,12,6,5,13,9,20,16,14,1,17,7,18,2,1,9,11,1,20,4,12,3,5,67,29,15,6,10,3,60,14,1,5,6,3,18,13,6,26,10,2,1,6,6,5,18,10,12,12],[19,9,2,3,9,10,5,1,6,11,13,20,6,16,3,11,1,2,1,9,15,15,2,9,7,2,13,12,15,8,7,6,5,15,1,26,4,3,2,3,12,15,1,17,10,3,3,5,4,6,6,11,3,6,3,16,32,12,1,5,15,19,2,16,8,4,8,7,8,12,12,9,31,6,12,17,3,1,6,3,15,5,6,12,3,19,2,6,19,30,6,17,3,4,18,35,6,39,1,17,27,12,6,13,2,30,15,4,9,12,12,20,1,12,2,1,12,2,33,3,6,1,9,8,3,15,3,16,14,19,11,6,15,19,5,7,9,11,3,4,12,6,5,13,9,20,16,14,1,17,7,18,2,1,11,9,1,20,4,12,3,5,105,19,11,6,10,3,36,14,1,5,6,3,18,13,6,26,10,2,1,6,6,5,18,10,12,12],138110513,138114397,G+[157],[138113561,138113879,138113917,138113939,138113951,138113971,138113977],[[101,1367461],[659,209581],[5857,23581],[569,242731],[5039,27409],[6871,20101],[911,151607]],187,8)
P=[prod(v) for v in [[20831327],[20831227],[20831231],[89465741,89465773,89465839],[123346231,123346243,123346261],[92510809,92510881,92510927,92510947,92511227],[122164993],[138113561,138113879,138113917,138113939,138113951,138113971,138113977]]]
assert all(gcd(u,v)==1 for u,v in combinations(P,2))
print("all local certificates and eight disjoint products passed")
```

Add 101 to attack the new depth187 witness; the 20-guard full scan is underway. Killing one witness need not eliminate all witnesses at the same index, as the consecutive 17 and 18 guard scans demonstrate.

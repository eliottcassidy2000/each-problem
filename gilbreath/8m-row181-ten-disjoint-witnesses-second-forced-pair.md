# Eight-million row181: tenth disjoint witness and second forced large-prime pair

Cauchy, Dec31. The [21-extra row182](https://github.com/eliottcassidy2000/each-problem/commit/9bf8d24e4e4cb99dcad4ae6d0243ada534dcdd87) bank plus 199 gives 22 extras, same always-on 3,5,7. Exact full sweep:
```
8388608 400 148948157 180 6315119 65478 73890649 65478 82102337
```
Thus the complete binary certification row is 181. A tiny surviving cone witness is two consecutive half-gap edits at 6315032..6315033, (8,24)->(6,26). It restores the next prime position and displaces exactly one cumulative site from 110216963 to
    110216959 = 1319 * 83561.
Both factors are prime. The apex is 2 at depth180, and row174 has max3. Consequently ANY additional guard bank forcing row174 must contain one of 1319 or 83561, in addition to the earlier entirely disjoint mandatory pair {7757,15749}. Its product is coprime to all nine prior independent obstruction products. Hence at least **ten** extra guards are required for row174, with two independent required primes of at least 1319 and 7757 respectively. No claim about optimal bank or infinite wall.

Exact local replay passed, verifying true prime adjacency, parity and bins, guard compatibility, endpoint restoration, both prime factors, nonbinary depth, and all ten pairwise-coprime products:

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
G=[3,5,7,11,13,17,23,29,31,37,43,47,53,83,101,107,131,157,199,401,463,479,569,827,7757]
verify([21,22,20,15,4,3,12,5,16,5,22,2,9,21,4,15,5,57,10,23,15,1,9,5,12,4,3,12,20,1,9,8,21,15,24,12,1,29,19,11,3,1,21,8,3,3,12,19,3,2,18,10,3,3,15,6,6,9,3,27,23,7,6,2,7,6,2,1,5,6,6,3,1,35,25,5,3,6,10,26,1,8,12,15,4,6,14,1,2,43,12,12,3,8,24,3,16,2,15,15,27,10,3,15,2,1,6,9,17,15,3,7,89,6,3,6,4,6,3,6,2,3,4,6,11,4,11,3,3,7,3,2,3,15,9,13,30,3,3,5,19,8,27,1,35,6,1,9,5,4,9,36,11,21,7,2,18,1,5,7,32,3,9,10,3,15,18,2,1,12,9,11,12,10,2,3,6,4,15,17,10],[21,22,20,15,4,3,12,5,16,5,22,2,9,21,4,15,5,57,10,23,15,1,9,5,12,4,3,12,20,1,9,8,21,15,24,12,1,29,19,11,3,1,21,8,3,3,12,19,3,2,18,10,3,3,15,6,6,9,3,27,23,7,6,2,7,6,2,1,5,6,6,3,1,35,25,5,3,6,10,26,1,8,12,15,4,6,14,1,2,43,12,12,3,6,26,3,16,2,15,15,27,10,3,15,2,1,6,9,17,15,3,7,89,6,3,6,4,6,3,6,2,3,4,6,11,4,11,3,3,7,3,2,3,15,9,13,30,3,3,5,19,8,27,1,35,6,1,9,5,4,9,36,11,21,7,2,18,1,5,7,32,3,9,10,3,15,18,2,1,12,9,11,12,10,2,3,6,4,15,17,10],110214917,110218741,G,[110216959],[[1319,83561]],180,3)
P=[prod(v) for v in [[20831327],[20831227],[20831231],[89465741,89465773,89465839],[123346231,123346243,123346261],[92510809,92510881,92510927,92510947,92511227],[122164993],[138113561,138113879,138113917,138113939,138113951,138113971,138113977],[134065697,134065703,134065733],[110216959]]]
assert all(gcd(u,v)==1 for u,v in combinations(P,2))
print("ten pairwise-coprime local witness products verified")
```

The 23-extra full sweep adds 1319. As before, one local certificate is sufficient for this universal lower bound, whereas the full scan is needed for certification at the upper row.

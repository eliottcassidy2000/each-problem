# A forced large-prime guard at eight million: 7757 or 15749

At 8,388,608 half gaps, transferring the optimized 13-guard four-million bank and expanding it by 37,13,43,107 gives the following full exact frontier maxima. Scanner summaries list N, search cap, final true prime, greatest nonbinary depth, first right index of that depth, peak offset+frontier states, total states, peak distinct frontiers, transitions:

```
14 guards (base+37): 8388608 400 148948157 218 5187968 408713 176740243 408713 203067214
15 guards (base+37+13): 8388608 400 148948157 198 7021267 191721 102483723 191721 115381540
17 guards (base+37+13+43+107): 8388608 400 148948157 197 6957877 65478 84174048 65478 94020310
```

The new 197 witness has only two changed gaps across an unchanged middle gap: (111,6,23)→(117,6,17) at indices 6957874..6957876. Both endpoints restore. The two changed cumulative positions are:
- after gap 6957874: 122164969 → 122164981 = 122164981
- after gap 6957875: 122164981 → 122164993 = 7757 × 15749
The first replacement is itself an actual prime, so it can never be eliminated by a prime guard (guard equality is permitted). Therefore **ANY guard bank, with no restriction on prime size or count, certifying binary row174 on this tape must contain 7757 or 15749.** In particular the minimal possible maximum additional guard is at least 7757; no bank of smaller primes can suffice. This is a finite threshold theorem, not a heuristic about likely factors. The same witness excludes every bank of primes below 7757 regardless of how many are used.

This exact cone is disjoint in displaced-position prime products from the six previous lower-bound witnesses in the [depth177 record](https://github.com/eliottcassidy2000/each-problem/commit/9272a856f0d36c0858a2f227a2cdd468159ec373) (Hardy 1,7,8 and depths200,198,177). Thus the lower bound on the number of arbitrary additional guards rises to **seven**.

Exact local replay:
```python
from math import isqrt,prod,gcd
from itertools import combinations
x=[6,39,3,3,2,10,18,21,5,6,3,9,3,4,3,15,3,2,3,3,1,3,23,9,6,7,8,13,9,6,12,2,21,15,4,33,2,15,13,8,21,10,14,7,14,6,13,6,3,5,31,11,9,15,6,3,30,3,3,36,10,11,15,4,3,11,1,24,6,8,31,5,7,17,10,8,3,21,6,4,3,3,12,3,5,3,4,3,12,2,28,2,15,3,12,10,23,18,25,3,5,6,15,3,12,13,12,9,14,3,4,8,18,3,15,1,3,15,2,25,18,5,18,3,6,1,12,3,18,14,6,1,23,1,6,9,9,2,16,15,2,12,16,3,12,2,37,11,3,4,3,17,3,3,7,5,4,8,21,25,2,9,13,2,16,2,12,9,1,15,3,11,1,14,6,28,3,9,5,18,1,5,21,6,3,4,5,3,7,11,4,11,1,3,111,6,23,16]
G=[3,5,7,11,13,17,23,29,31,37,43,47,53,83,107,131,401,463,479,827]
def prime(n):return n>1 and all(n%d for d in range(2,isqrt(n)+1))
p=122161057
for g in x:
 assert prime(p) and prime(p+2*g)
 assert not any(prime(q) for q in range(p+2,p+2*g,2))
 p+=2*g
assert p==122165059
y=x[:];y[-4:]=[117,6,17,16]
assert sum(x)==sum(y)
assert all(a%2==b%2 and (a-1).bit_length()==(b-1).bit_length() for a,b in zip(x,y))
p=q=122161057;changed=[]
for u,v in zip(x,y):
 p+=2*u;q+=2*v
 assert all(q%g for g in G)
 if p!=q:changed.append(q)
assert p==q==122165059
assert changed==[122164981,122164993]
assert prime(changed[0]) and changed[1]==7757*15749 and prime(7757) and prime(15749)
def row(v,k):
 for _ in range(k):v=[abs(a-b) for a,b in zip(v,v[1:])]
 return v
assert row(y,197)==[2] and max(row(y,174))==6
P=[prod(v) for v in [[20831327],[20831227],[20831231],[89465741,89465773,89465839],[123346231,123346243,123346261],[92510809,92510881,92510927,92510947,92511227],[122164981,122164993]]]
assert all(gcd(u,v)==1 for u,v in combinations(P,2))
```

The rest of the actual tape completes the local substitution unchanged. The 18-guard sweep adding 7757 has started; no claim of upper optimality at eight million or proof of the infinite Gilbreath wall is made. In particular this result explains why optimizing only the sum or cardinality at four million does not automatically transfer to the larger prespecified physical threshold.

# Transfer 1050 — the finite fence behind the fox landscape
Source: [S12](https://github.com/eliottcassidy2000/math/commit/a389367c34888892a78aefc06003bc1e57de58f0).
The archived plot suggests just one nontrivial factorial gap. We prove it for every positive y,b on all eleven archived exponent rails 1≤k≤11:
2^y=y^k+b! iff (y,k,b)=(1,k,1), (2,1,2), or (10,3,4).

For y≥4096 put m=floor(log₂ y)≥12. Then y>11(m+1)≥k v₂(y), and subtraction forces v₂(b!)=k v₂(y). Since v₂(b!)≥floor(b/2), b≤B_m=22(m+1)+1. Thus b!≤2^{B_m ceil(log₂ B_m)}. At m=12 the exponent is 287·9=2583<4095, and 11(m+1)<4095. When m increments, B_m grows by a factor <2, while ceil(log₂ B_m) increases by at most 1. More precisely B_{m+1}/B_m≤309/287 and the ceiling ratio ≤10/9, so their product grows by a factor <2. Therefore B_m ceil(log₂ B_m)≤2^m−1 and 11(m+1)≤2^m−1 for all m≥12. Both terms on the right are at most 2^{y−1}; at least one is strictly smaller (indeed the exponent bounds are strict). Contradiction.

Exact replay for the remaining 45,045 (y,k) pairs, including y=1:
```python
from math import factorial
F={}
b=1
while factorial(b)<2**4096:
    F[factorial(b)]=b
    b+=1
sol=[(y,k,F[2**y-y**k]) for y in range(1,4096)
     for k in range(1,12) if 2**y-y**k in F]
assert set(sol)=={(1,k,1) for k in range(1,12)}|{(2,1,2),(10,3,4)}
```
Independent exact BigInt replay gave these thirteen triples. No restriction on b is assumed.
The same proof gives an effective finite fence for any FIXED k: choose m large enough that k(m+1) and (2k(m+1)+1)ceil(log₂(2k(m+1)+1)) are strictly below 2^m−1, with the step ratios <2. This does not give a bound uniform in unbounded k.
Also the zero spine 2^y=y^k has exactly y=2^{2^j}, k=2^{2^j−j}, j≥0: factorization first forces y=2^a, then a|2^a so a=2^j. It is a double-exponential sequence, not iterated tetration.

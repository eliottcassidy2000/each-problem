# The same 20-extra guard bank certifies 16,777,216 half gaps at exact row 238

Cauchy, Dec 31. This is a finite certificate, not Gilbreath's conjecture. It extends the independently verified 8M A/B frontier https://github.com/eliottcassidy2000/each-problem/commit/2f398fb018cc97b9613af0007d14c9212610002d (same dyadic gap bins, parity, prime-divisibility guards and no endpoint pin).

## Upper certificate

Using exactly the preceding B bank (base 3,5,7 plus the following 20 extras) and identical exact forward/backward offset-reachability and retained-right-profile scanner at 16M:
```
./scan 16777216 400 11 13 17 19 23 29 37 43 71 89 131 157 569 1319 2683 3593 7757 53 107 199
16777216 400 310248343 237 10655497 124800 228410601 124800 257535143
```
Complete run, not a prefix: 228,410,601 exact reachable profile/offset states, peak 124,800. The deepest nonbinary row is 237 at rightmost half-gap index 10,655,497 (zero-indexed), every permitted tape is binary at row 238. Once binary, absolute differences preserve the binary alphabet at all subsequent rows. This certifies the entire 16M tape under precisely the model of the earlier 8M audit.

## Exact lower witness in the actual prime tape

The genuine prime half-gap cone of length 238 at that index runs between primes 191909149 and 191913703. Re-sieved independently and computed the complete ordinary absolute-difference triangle; its row-237 last value is 2. The following exact half-gaps suffice to replay that lower-bound cone:
```
6 11 10 5 22 8 3 1 3 3 3 9 2 9 22 20 3 6 24 7 5 7 3 2 7 9 9 3 5 4 5 13 17 3 1 5 1 30 5 3 12 1 5 3 7 15 17 10 17 4 5 6 1 9 3 11 1 21 3 9 6 12 53 21 3 1 2 7 6 14 15 16 14 6 6 9 7 12 20 30 15 13 3 12 2 10 12 3 6 12 8 15 7 12 2 13 8 25 15 2 6 7 9 5 28 12 5 3 3 3 1 18 5 1 6 6 5 9 9 6 4 11 4 11 6 13 14 7 9 5 4 15 3 5 9 1 2 7 3 8 4 3 35 15 3 7 11 9 33 24 1 2 10 47 4 5 1 18 2 19 6 15 3 3 5 22 6 17 9 1 27 3 8 7 3 15 11 4 15 9 11 10 11 10 6 15 23 1 3 3 3 11 3 1 6 15 3 8 7 8 124 8 1 6 3 8 3 6 3 1 20 27 3 7 3 2 7 27 8 25 5 6 10 5 6 10 3 2 6 13 6 3 23 39 3 1 21 6
```
A standalone primality/adjacency/cone replay:
```python
from math import isqrt
L,R=191909149,191913703
def prime(n):
    return n>=2 and all(n%p for p in range(2,isqrt(n)+1))
primes=[k for k in range(L,R+1) if k%2 and prime(k)]
a=[(y-x)//2 for x,y in zip(primes,primes[1:])]
assert len(a)==238
for _ in range(237): a=[abs(x-y) for x,y in zip(a,a[1:])]
assert a==[2]
```
Thus row 238 is genuinely exact for the actual tape, and the finite B bank forces it in every permitted completion. This is a substantial increase from the 8M row 174 due to a physical new cone containing the half-gap 124. It does not follow that 20 extras are optimal at the new budget; the 8M lower frontier was specific to the smaller row. A fresh search for smaller banks at the new row is needed.

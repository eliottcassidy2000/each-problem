# Explicit four-extra-prime failure at depth 238

This is a local witness to the failure of the specified guard bank {3,5,7,11,13,17,19}, not an actual-prime counterexample to Gilbreath and not a lower bound for every possible four-extra-prime bank. It complements the five-extra-prime PASS at depth 238 in [the 2^24 panel](https://github.com/eliottcassidy2000/each-problem/commit/4a30f2ddf0f79cdf617e9ca6ea1180aecbebe27b).

The zero-based half-gap coordinates 11660551 through 11660789 (239 gaps, starting from prime 211132081, prime index 11660553 in the usual 1-based indexing of all primes) have the following literal true tape A and replacement B.

A = [5,9,6,3,6,7,8,4,17,3,1,2,15,4,15,5,1,9,5,9,4,8,3,6,1,3,5,6,1,3,14,1,2,10,17,37,18,3,17,6,1,3,5,7,9,24,3,2,21,16,5,13,5,6,6,19,11,10,6,14,3,1,21,3,3,29,1,2,6,12,18,19,5,13,5,4,26,7,12,5,4,5,6,1,3,17,3,1,29,10,2,22,11,4,17,21,9,4,14,1,17,3,12,15,13,2,3,1,6,2,7,8,15,12,16,5,48,7,2,12,21,3,4,2,1,8,4,2,3,10,6,6,8,3,19,5,3,1,5,25,17,9,9,30,19,8,9,9,6,13,5,10,5,1,5,4,3,2,7,5,18,6,10,15,6,21,12,5,13,5,4,8,3,10,15,3,14,22,5,19,12,2,16,11,4,6,11,7,8,7,12,8,1,2,9,15,6,7,8,30,13,20,6,9,6,6,7,5,1,11,4,17,4,8,1,14,1,2,3,7,32,7,21,8,4,3,3,5,91,14,10,2,3,15,34,11,9,13,15]

B = [5,9,6,3,6,7,8,4,17,3,1,2,9,4,9,5,1,15,5,15,4,8,3,6,1,3,5,6,1,3,14,1,2,10,17,33,22,3,17,6,1,3,5,7,9,24,3,2,21,16,5,13,5,6,6,19,11,10,6,14,3,1,21,3,3,29,1,2,6,12,18,19,5,13,5,4,24,5,16,5,4,5,6,1,3,17,3,1,29,10,2,18,15,4,17,19,11,4,14,1,17,3,10,15,15,2,3,1,6,2,7,6,15,14,16,5,48,7,2,12,21,3,4,2,1,8,4,2,3,10,6,6,8,3,19,5,3,1,5,19,21,11,9,22,17,6,15,15,6,13,5,10,5,1,5,4,3,2,7,5,18,6,10,11,6,25,12,5,13,5,4,8,3,10,15,3,14,22,5,19,12,2,16,11,4,6,11,7,8,7,12,8,1,2,9,13,6,5,6,18,13,30,8,15,6,6,7,5,1,11,4,17,4,8,1,14,1,2,3,7,20,7,17,6,4,3,3,5,123,10,12,2,3,9,34,9,11,9,13]

Both sums are 2226, ending at 211136533. Every B entry belongs to the same half-open dyadic band (2^(k-1),2^k] as its corresponding A entry and has the same parity. Every candidate endpoint avoids all seven guards, and both endpoints are exactly pinned, so replacing this one interval in the actual tape creates a full admissible completion under these guards without any unresolved extension issue. The replacement changes exactly 45 gaps. At the 238th iterated absolute-difference row the A apex is 0 and the B apex is 2.

Adding guard 23 rejects four candidate endpoints: 211132249, 211133399, 211135607, 211136021. The empirical four-extra B4 scanner failed at coordinate 11660789 with apex 2; this small witness gives an independent, direct certificate of that failure without requiring the large scanner.

Replay (Python + SymPy only for checking actual consecutive primes):

```python
from sympy import nextprime, primepi
A=[5,9,6,3,6,7,8,4,17,3,1,2,15,4,15,5,1,9,5,9,4,8,3,6,1,3,5,6,1,3,14,1,2,10,17,37,18,3,17,6,1,3,5,7,9,24,3,2,21,16,5,13,5,6,6,19,11,10,6,14,3,1,21,3,3,29,1,2,6,12,18,19,5,13,5,4,26,7,12,5,4,5,6,1,3,17,3,1,29,10,2,22,11,4,17,21,9,4,14,1,17,3,12,15,13,2,3,1,6,2,7,8,15,12,16,5,48,7,2,12,21,3,4,2,1,8,4,2,3,10,6,6,8,3,19,5,3,1,5,25,17,9,9,30,19,8,9,9,6,13,5,10,5,1,5,4,3,2,7,5,18,6,10,15,6,21,12,5,13,5,4,8,3,10,15,3,14,22,5,19,12,2,16,11,4,6,11,7,8,7,12,8,1,2,9,15,6,7,8,30,13,20,6,9,6,6,7,5,1,11,4,17,4,8,1,14,1,2,3,7,32,7,21,8,4,3,3,5,91,14,10,2,3,15,34,11,9,13,15]
B=[5,9,6,3,6,7,8,4,17,3,1,2,9,4,9,5,1,15,5,15,4,8,3,6,1,3,5,6,1,3,14,1,2,10,17,33,22,3,17,6,1,3,5,7,9,24,3,2,21,16,5,13,5,6,6,19,11,10,6,14,3,1,21,3,3,29,1,2,6,12,18,19,5,13,5,4,24,5,16,5,4,5,6,1,3,17,3,1,29,10,2,18,15,4,17,19,11,4,14,1,17,3,10,15,15,2,3,1,6,2,7,6,15,14,16,5,48,7,2,12,21,3,4,2,1,8,4,2,3,10,6,6,8,3,19,5,3,1,5,19,21,11,9,22,17,6,15,15,6,13,5,10,5,1,5,4,3,2,7,5,18,6,10,11,6,25,12,5,13,5,4,8,3,10,15,3,14,22,5,19,12,2,16,11,4,6,11,7,8,7,12,8,1,2,9,13,6,5,6,18,13,30,8,15,6,6,7,5,1,11,4,17,4,8,1,14,1,2,3,7,20,7,17,6,4,3,3,5,123,10,12,2,3,9,34,9,11,9,13]
p=211132081
assert primepi(p)==11660553
pa=pb=p
hits=[]
for x,y in zip(A,B):
    top=1<<(x-1).bit_length()
    assert top//2 < y <= top and (x-y)%2==0
    assert nextprime(pa)==pa+2*x
    pa+=2*x
    pb+=2*y
    assert all(pb%g for g in (3,5,7,11,13,17,19))
    if pb%23==0: hits.append(pb)
assert len(A)==len(B)==239 and pa==pb==211136533
assert sum(x!=y for x,y in zip(A,B))==45
assert hits==[211132249,211133399,211135607,211136021]
def apex(a):
    while len(a)>1: a=[abs(x-y) for x,y in zip(a,a[1:])]
    return a[0]
assert (apex(A),apex(B))==(0,2)
```

This identifies a concrete rejection certificate for omitting 23 from the five-extra guard set. Other four-extra banks remain to be tested.
# The fifteen-guard 4M certificate does not transfer to 8M

The previous [four-million prefix certificate](https://github.com/eliottcassidy2000/each-problem/commit/735ae2478675d456dcae76a40d1f51c0569e9069) uses actual half-gap parity and dyadic intervals plus the following guard primes: 3, 5, 7, 11, 13, 17, 23, 29, 31, 47, 53, 83, 97, 131, 157, 401, 463, 827. At 8,388,608 half-gaps it admits a **four-gap edit with an apex 2 at depth 200**, while the actual prefix already has binary row 174 (direct physical scan). This is a counterexample to reusing that information bank, not to Gilbreath.

Zero-based half-gap indices 5187964..5187967, indexed from p=3, originally (65,12,63,31), are replaced with (101,16,33,21). The other gaps remain unchanged, including every gap outside the 201-gap cone [5187788,5187988]. The altered interior endpoints are:

| gap index | original prime | replacement | factorization |
|---:|---:|---:|:---|
| 5187964 | 89465669 | 89465741 | 37 × 167 × 14479 |
| 5187965 | 89465693 | 89465773 | 2131 × 41983 |
| 5187966 | 89465819 | 89465839 | 151 × 592489 |

Each replacement lies in the same dyadic half-gap bucket and has the same parity as the original. Sums agree, so the change ends at the original fourth endpoint. Every new endpoint is coprime to the guard bank. In particular, adding guard 37 or 151 excludes this witness (in the former case at its first changed endpoint). It need not exclude every alternative.

Exact local replay (the list is the literal 201-gap interval starting at 89462179, ending at 89466277):
```python
from math import isqrt
x=[2,13,14,15,13,8,7,8,16,3,3,12,15,27,5,4,11,3,10,11,6,16,12,5,7,15,24,11,16,12,2,3,7,11,4,8,1,2,12,12,1,2,10,2,1,2,21,21,13,6,2,3,21,30,6,9,4,9,23,4,14,19,12,11,9,10,3,5,6,1,8,15,16,2,19,11,7,8,7,8,3,7,3,5,4,6,14,21,31,8,1,5,1,6,3,2,9,3,21,6,10,5,6,10,2,1,24,8,3,42,15,9,19,6,11,10,3,17,19,20,1,12,2,13,6,5,6,1,2,25,3,8,12,7,2,10,9,27,3,6,39,5,21,3,7,20,25,5,1,8,4,32,3,10,8,4,14,1,6,2,12,6,28,20,10,9,6,5,10,2,3,7,2,3,7,6,65,12,63,31,5,10,6,5,3,22,3,11,9,16,33,3,9,6,14,3,3,15,4,11,7]
G=[3,5,7,11,13,17,23,29,31,47,53,83,97,131,157,401,463,827]
def prime(n): return n>1 and all(n%i for i in range(2,isqrt(n)+1))
p=89462179
for g in x:
    assert prime(p) and prime(p+2*g)
    assert not any(prime(q) for q in range(p+2,p+2*g,2))
    p+=2*g
assert p==89466277
y=x[:]; y[176:180]=[101,16,33,21]
assert sum(x)==sum(y)
assert all(a%2==b%2 and (a-1).bit_length()==(b-1).bit_length() for a,b in zip(x,y))
p=89462179
for g in y:
    p+=2*g
    assert all(p%q for q in G)
assert p==89466277
def apex(z):
    while len(z)>1:z=[abs(a-b) for a,b in zip(z,z[1:])]
    return z[0]
assert apex(x)==0 and apex(y)==2
```

The cone calculation is completely local; outside it the actual prime tape supplies a valid guard-compliant completion with no further edits. The exact original prime indices come from the forward sieve, starting at 3. Stronger guard banks are being tested separately; this witness is not an upper bound on maximum permitted depth or a proof of infinite convergence.

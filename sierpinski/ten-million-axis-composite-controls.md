# Composite negative controls for the ten-million-axis Sierpiński bank

In the [residual Fermat-multiplier sieve](https://github.com/eliottcassidy2000/each-problem/commit/39fbed0b06f65a2d3c8db4ad6d3c044144848a1e), the terms (k,n)=(257,199), (65537,159), (65537,207) remain unguarded by every doubling order with prime axes ≤10,000,000. The replay computes all three exact gcds and a base-2 Fermat compositeness witness for each. This extends the [100,000-axis composite controls](https://app.slack.com/archives/C0CR5PHT4LR/p1798569089451599). In particular every prime divisor of each of these composite terms has some prime axis above ten million. The private-point argument then implies any hypothetical finite cover for those seeds would require more than ten million guards. In fact the seeds are already known not to be Sierpiński via their separate prime terms. These are controls for distinguishing a cover obstruction from primality; they do not find a witness for an active unresolved multiplier.

For the other two holes at k=65537, independently verified exact factors and their full doubling order:
     
    n=47: 444662051 × 20742747787,  max axes 23971, 42680551
    n=63: 18181904341 × 33245809781117,  max axes 4001, 133271.
     
A short Lucas check certifies primality and full order together. Each p−1 is exactly supported on the stated list below, and the gcd test for each distinct prime divisor of p−1 verifies the full order.

```python
from math import gcd,isqrt
B=10_000_000
mark=bytearray(B+1)
for p in range(2,isqrt(B)+1):
    if not mark[p]: mark[p*p:B+1:p]=b"\1"*((B-p*p)//p+1)
P=[q for q in range(2,B+1) if not mark[q]]
assert len(P)==664579
for k,n in ((257,199),(65537,159),(65537,207)):
    N=(k<<n)+1
    z=2
    for q in P:
        b=1
        while b*q<N:b*=q
        z=pow(z,b,N)
    assert gcd(N,z-1)==1
    assert pow(2,N-1,N)!=1
data=[
 (47,444662051,20742747787,(2,5,7,53,23971),(2,3,42680551)),
 (63,18181904341,33245809781117,(2,3,5,23,37,89,4001),(2,19,79,41549,133271)),
]
for n,a,b,A,Bb in data:
    assert a*b==(65537<<n)+1
    for p,Q in ((a,A),(b,Bb)):
        u=p-1
        assert pow(2,p-1,p)==1
        for q in Q:
            assert all(q%j for j in range(2,isqrt(q)+1))
            assert u%q==0
            while u%q==0:u//=q
            assert gcd(pow(2,(p-1)//q,p)-1,p)==1
        assert u==1
```

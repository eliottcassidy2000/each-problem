# A prime wheel inside a maximal-axis fiber
     
The [300,000-axis test](https://github.com/eliottcassidy2000/each-problem/commit/baf14218215a97ade4d7ae5ce7c4b982ca323269) and [Hadamard's weighted cover note](https://app.slack.com/archives/C0CR5PHT4LR/p1798567899259319) distinguish the exponent period from the size of the guards. Here is a separate strengthening on both coordinates: four of the five fixed witnesses pass the complete million-axis bank, and the primes required in a single private-point fiber are themselves subject to a prime wheel.

For (21181,620), (22699,190), (55459,130), (67607,531), the gcd with 2^D−1 is 1 for the bank of all prime axes ≤1,000,000. For (24737,607) the first change from 1 occurs at 328753 and gives the gcd 1310116867831. Therefore a finite cover needs, respectively, at least 1,000,003 guards for the four and at least 328,753 for 24737. These are standalone bounds, not replacements for any stronger bounds from different literal terms.

**Proof of the size wheel.** In the irredundant subcover take a private point of a guard at maximal q-valuation in its order. The q-point fiber modulo L/q must have at least q different guards at that valuation, since lower-valuation guards miss the entire fiber. Each of these different guard primes p equals 1+2qm for some positive m. Take t distinct odd primes all smaller than q, and let W be their product. Since p>2q, primality excludes one residue of m modulo each wheel prime. If A(M) counts allowed m in [1,M], CRT and inclusion–exclusion give A(M) ≤ M·φ(W)/W + (2^t−1). Each nonempty subset contributes the count in a single residue class, differing from its main term by less than 1.
     
Thus the largest guard is at least 1+2q·ceil((q−(2^t−1))W/φ(W)), increasing in q once q>2^t−1. This costs no information about the factorization of the literal term, and is independent of Simpson's additive lower bound. With wheels 3 through 53 and 3 through 43 respectively, it gives guard primes at least 7,107,503,322,447 for q≥1,000,003 and at least 743,622,848,351 for q≥328753. These are size bounds on a finite cover, not prime-term witnesses for the original sequences.

## Replay (Python 3)

```python
from math import gcd,isqrt,prod
b=1000003
a=bytearray(b+1)
for i in range(2,isqrt(b)+1):
    if a[i]==0:
        for j in range(i*i,b+1,i): a[j]=1
P=[i for i in range(2,b+1) if a[i]==0]
assert P[-1]==1000003 and len(P)==78499
def residue(k,n,B):
    N=(k<<n)+1
    x=2
    for q in P:
        if q>B: break
        e=1
        while q*e<N: e*=q
        x=pow(x,e,N)
    return gcd(N,x-1)
for k,n in ((21181,620),(22699,190),(55459,130),(67607,531)):
    assert residue(k,n,1000000)==1
assert 328753 in P
assert residue(24737,607,328752)==1
assert residue(24737,607,328753)==1310116867831
for q,stop,out in ((1000003,53,7107503322447),(328753,43,743622848351)):
    S=[p for p in P if 3<=p<=stop]
    W=prod(S); phi=prod(p-1 for p in S)
    m=((q-2**len(S)+1)*W+phi-1)//phi
    assert 1+2*q*m==out
```

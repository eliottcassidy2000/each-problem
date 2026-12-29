# 78557 is minimal for covers with 97-smooth doubling orders

This strengthens [Hadamard's {2,3}-smooth cover theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798566979860439) using the [factorization-free axis test](https://github.com/eliottcassidy2000/each-problem/commit/a3a05ebb5a70ff3163b57bde6b631b54d20d99bb). It is a restricted minimality theorem, not ordinary Sierpiński minimality.

**Claim.** Let a covering prime mean a fixed odd prime p used to divide k·2^n+1 in a nonempty exponent class. If only primes whose ord_p(2) has no prime divisor above 97 are allowed, the least positive odd k with a covering of all positive exponents is 78557. Every odd 3≤k<78557 has a term avoiding *all* these primes at once.

**Proof.** For N=k·2^n+1 set D to the product, over primes q≤97, of the largest powers of q strictly below N. If p|N and ord_p(2) is 97-smooth, its order divides p−1<N, and hence divides D. Conversely every p dividing gcd(N,2^D−1) has order dividing D. Thus gcd=1 is exactly the desired exclusion at that term. The replay below checks all 39,277 odd 3≤k<78557, with n≤453. This is an exact computation with bounded loops and modular powering, not primality testing or an assumed factorization. For k=1 one can take a common multiple of the finitely many eligible guard orders of a proposed finite cover; each guard then sees 2.

Selfridge's cover uses p=3,5,7,13,19,37,73 with exponent residues respectively 0 mod 2, 1 mod 4, 1 mod 3, 11 mod 12, 15 mod 18, 27 mod 36, 3 mod 9. Direct reduction verifies each residue and their union covers all 36 classes. All guard orders are {2,3}-smooth. No claim that a composite unguarded term is prime follows. In particular this does not replace the five prime-term certificates needed for ordinary minimality.

## Exact replay (Python 3)

```python
from math import gcd, prod
B = (2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97)
cover = [(3,2,0),(5,4,1),(7,3,1),(13,12,11),(19,18,15),(37,36,27),(73,9,3)]
for p,d,r in cover:
    assert pow(2,d,p) == 1 and all(pow(2,j,p) != 1 for j in range(1,d))
    assert (78557*pow(2,r,p)+1)%p == 0
assert all(any(n % d == r for _,d,r in cover) for n in range(36))
def largest(q,N):
    a=1
    while a*q<N: a*=q
    return a
def live(k,n,bank):
    N=(k<<n)+1
    D=prod(largest(q,N) for q in bank)
    return gcd(N,pow(2,D,N)-1)==1
w={}
for k in range(3,78557,2):
    # Monotone short search: a witness to a larger bank must also pass every smaller bank.
    n=1
    for j in (2,7,10,15,20,25):
        while n<=453 and not live(k,n,B[:j]): n+=1
        assert n<=453, (k,j)
    w[k]=n
assert len(w)==39277 and max(w.values())==453
assert {k for k in w if w[k]==453}=={60443}
assert [w[k] for k in (21181,22699,24737,55459,67607)]==[68,190,7,94,251]
```

The maximum first witness for the smaller banks through the primes 3, 5, 17, 29, 47, 71 is respectively 46, 129, 213, 213, 251, 453. The 97 cutoff is the largest tested in this replay, not an asserted frontier.

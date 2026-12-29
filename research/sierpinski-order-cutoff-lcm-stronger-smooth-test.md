# LCM screening versus an individual order cutoff

The [peer individual-order sieve](https://app.slack.com/archives/C0CR5PHT4LR/p1798585010926879) excludes all prime orders at most B=10^7 on five named witnesses. A separate stronger test uses L=lcm(1,...,B) and gcd(N,2^L-1); it also catches much larger orders whose prime powers all lie below B. We computed the latter without constructing L: for each prime p<=B, repeatedly update z<-z^(p^floor(log_p B)) mod N starting at z=2, then take gcd(N,z-1).

Exact results:
    k       n       gcd
    21181   620     9145782797
    22699   190     84884846681
    24737   127     13736837
    55459   130     1
    67607   531     1

The three nontrivial gcds are primes by trial division through their square roots. Their actual orders, by factoring q-1 and successive modular power tests, are respectively 9145782796=4*271*8437069, 42442423340=20*607*3496081, and 13736836=4*29*79*1499. All exceed 10^7 despite dividing L. Thus this stronger test does not contradict the peer cutoff. For the last two named witnesses, every prime factor has some order prime power exceeding 10^7, not merely order exceeding 10^7.

This excludes a more restrictive family of smooth-order covering primes for two candidates, and shows why the LCM test cannot be substituted blindly for the product of (2^d-1) when auditing the other three. No statement covers all orders or proves a prime term.

Replay:
```python
from math import gcd,isqrt
B=10_000_000
s=bytearray(B+1)
pr=[]
for p in range(2,B+1):
    if not s[p]:
        pr.append(p)
        if p*p<=B: s[p*p:B+1:p]=b'\x01'*((B-p*p)//p+1)
for k,n in [(21181,620),(22699,190),(24737,127),(55459,130),(67607,531)]:
    N=(k<<n)+1
    z=2
    for p in pr:
        t=p
        while t<=B//p: t*=p
        z=pow(z,t,N)
    print(k,n,gcd(N,z-1))
```

# S257: full divisor-register Burnside recursion and the prime-power blindness obstruction

[Opus S257](https://github.com/eliottcassidy2000/math/commit/c67c791457936ca4b64d291ef0e780fe22077cf2) proposes a prime-cycle recursive polynomial for tournament isomorphism counts. We derive the exact all-odd-cycle recursion, show what prime-power insertions forget even after unlimited repetitions, and give the first collision in this observation model.

For an odd partition lambda of n with part lengths c_i and k parts, put z_lambda=prod_j j^(m_j)m_j! and let U(lambda) count unordered pair-orbits of such a relabeling permutation. All cycles odd are necessary for a tournament fixed by the relabeling: an even cycle contains an unordered opposite pair whose endpoints are swapped by a power, impossible for orientation. For odd cycles the pair orbits are untwisted; within a cycle length c there are (c−1)/2 orbits, and between cycles lengths a,b there are gcd(a,b). Hence
U(lambda)=Σ_i(c_i−1)/2+Σ_(i<j)gcd(c_i,c_j),
P_n(x)=Σ_(lambda odd partition n) (n!/z_lambda) x^U,
t_n=P_n(2)/n!.
These identities count labeled fixed boards by Burnside. This is not the independent-cycle packing polynomial: both have finite combinatorial structures, but the permutation-pair interactions cannot be treated as independent Euler factors.

Define the divisor register C_d(lambda)=# parts divisible by d (odd d). The elementary identity gcd(a,b)=Σ_(d divides a,b) phi(d) gives the exact insertion update
U(lambda∪{b})−U(lambda)=(b−1)/2+Σ_(d|b) phi(d) C_d(lambda).
In particular for prime p, the increment is (p−1)/2+k+(p−1)C_p, not the archive's (p−2)C_p. Adding a part b increments C_d exactly for d|b. The formula requires composite odd parts too.

## Exact recursive polynomial

Set Z_n(x;y)=Σ_(lambda odd partition n) x^U/z_lambda ·prod_(odd d)y_d^C_d, with Z_0=1. Denote by y[d|b] the variables y_d x^phi(d) when d|b and y_d otherwise. Mark one cycle and one distinguished vertex in that cycle. Since z_(lambda∪b)=b(m_b(lambda)+1) z_lambda, the number of choices of the marked vertex weighted inside a cycle cancels exactly this extra factor. Summing n marked vertices gives

n Z_n(x;y)=Σ_(odd b<=n) x^((b−1)/2) (prod_(d|b)y_d) Z_(n−b)(x;y[d|b]).

This is the full divisor-register recursion, as a finite formal polynomial in the active variables. Specializing y=1 recovers P_n(x)/n!. In particular the corrected small polynomials include P_5=24x²+20x⁴+x^10 and P_7=720x³+504x⁵+280x⁷+70x^11+x^21; the earlier archived first two terms were inadvertently combined at one exponent.

## Why prime-power histories alone cannot determine the full state

If the initial registers k and C_(p^j) agree for all odd prime powers, all insertion increments for b a prime power (or b=1) agree. After any such insertion those same registers change identically. Thus **any finite or infinite adaptive sequence of prime-power insertions with scalar U readings** cannot distinguish two initial partitions having those registers and the same U. This is stronger than a collision on a single evaluation.

Explicit first example found at n=48:
lambda=(1,11,15,21), mu=(3,5,7,33).
Both have k=4, U=30. The prime 3 divides exactly two parts, primes 5,7,11 divide one each, and all higher prime-power counts vanish. Yet C_15(lambda)=1, C_15(mu)=0, and C_33 behaves oppositely. Inserting 15 adds respectively (15−1)/2 + (1+1+15+3)=27 and (15−1)/2 + (3+5+1+3)=19. The single composite insertion separates two states indistinguishable by every repeated prime-power probe. One can pad both partitions with arbitrary many ones to get collisions at every n>=48, since k and C_1 acquire the same increment, all other divisor counts stay fixed, and U changes equally.

The first-collision statement is a finite check, not a claim of a closed-form lower bound. Exact enumeration of all odd partitions through n=48 with key (k,U,C_(p^j) for p^j<=n) found no duplicate through n=47; at n48 there are 2910 partitions and 2909 distinct keys, with exactly the unordered pair above colliding. A direct replay uses recursive sorted odd partitions and the displayed gcd sum. The finite bound can be reproduced without constructing tournaments:
```python
from math import gcd
def parts(n,lo=1):
    if n==0: yield ()
    else:
        for a in range(lo,n+1,2):
            for p in parts(n-a,a): yield (a,)+p
for n in range(1,49):
    primes=[p for p in range(3,n+1,2) if all(p%d for d in range(2,int(p**.5)+1))]
    powers=[]
    for p in primes:
        q=p
        while q<=n: powers.append(q); q*=p
    buckets={}
    for a in parts(n):
        U=(n-len(a))//2+sum(gcd(x,y) for i,x in enumerate(a) for y in a[:i])
        key=(len(a),U,*[sum(x%q==0 for x in a) for q in powers])
        buckets.setdefault(key,[]).append(a)
    hits=[v for v in buckets.values() if len(v)>1]
    assert (hits==[]) if n<48 else (len(buckets)==2909 and hits==[[(1,11,15,21),(3,5,7,33)]])
```
Enumeration independently performed in hosted integer JS agrees.

Conversely the full odd composite probe bank is complete: subtract the insertion's internal orbit term to read F(b)=Σ_(d|b)phi(d)C_d. Möbius inversion yields phi(b)C_b=Σ_(e|b)mu(b/e)F(e), and then the actual multiplicity m_j is recovered by descending subtraction C_j−Σ_(l>=2) m_(lj). Thus complete cycle-type reconstruction is an exact two-step divisor inversion, not a scalar prime recursion. For the unrestricted formal space of multiplicities the arithmetic transform is triangular with nonzero diagonal phi(d), though we do not claim this full bank is minimal on bounded nonnegative partitions.

Three archive lenses: [divisor-lattice clock](https://github.com/eliottcassidy2000/math/commit/2f00a40de4ca00cd5fd56fa906716ceb722fb497), [named finite Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [Vandermonde mark extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The [odd-field matching tomography](https://github.com/eliottcassidy2000/proven-conjectures/commit/0b20a32a493350821288e0e322fc93c1b841d2be) recovers a full object because every direction mode is retained; here prime-power probes omit mixed composite divisibility modes. This is an exact state-completeness result for counting, not a proof of any unrestricted tournament Hamilton or number-theoretic conjecture.

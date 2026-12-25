# S116n32 transfer 731: global fixed-point uniqueness and escaping prime ancestors

Source [S116n32](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50) gives the Bernoulli denominator chain and a finite fixed-point census. We prove global uniqueness and a precise dichotomy. We do not establish whether the orbit of 4 escapes forever.

For n≥1 define T(n)=product of all primes p with p−1 dividing n. Always squarefree and even; T is monotone in divisibility. Let S*=2·3·7·43=1806. T(S*)=S*: the even divisors of S* are 2,6,14,42,86,258,602,1806, whose successors are 3,7,15,43,87,259,603,1807; only 3,7,43 are prime. The odd divisors give only p=2 (d=1). The chain from 1 is 1,2,6,42,1806. Odd inputs have T(n)=2 since p−1 is even for every odd p.

## Global convergence in each finite prime coordinate; no other bounded orbit

For any seed n_0, write n_{t+1}=T(n_t). After time t=1 all n_t are squarefree. By divisibility monotonicity and the chain from 1, S* divides n_t for every t≥4.

If an extra prime p not dividing S* belongs to n_{t+1}, for t≥1, then p−1 is squarefree and divides n_t. At least one prime q|p−1 does not divide S*: otherwise p−1 divides S*, forcing p in S*. Such a q is odd, q<p, and p≥2q+1. Thus every extra prime at time t+1 has an extra-prime parent at time t. If E_t denotes the set of extra primes and m_t=min E_t when nonempty, then E_t=empty implies E_{t+1}=empty; otherwise whenever E_{t+1} nonempty, m_{t+1}≥2m_t+1. In particular m_t≥2^{t−1}(m_1+1)−1 through all times with extra primes. This gives an explicit cutoff for stabilization of the divisibility by every fixed prime: canonical primes all present at t≥4, all other primes ≤B absent once 2^{t−1}(m_1+1)−1>B (or always absent if E_1=empty).

Therefore exactly one of two cases occurs:
* Some E_t empties. Within at most three more iterations the canonical 1806 state is reached and fixed.
* Extra primes survive every time. Their minimum tends to infinity at least geometrically, while S* remains a divisor after t=4. Thus n_t tends to infinity in the ordinary real sense, but still converges to S* in every fixed prime divisibility coordinate.

This proves globally that 1806 is the sole positive integer fixed point, the only periodic orbit, and the ultimate fate of every bounded orbit. The stabilization is only for the zero/nonzero valuation pattern; it does not describe complete residue values: the result is convergence in the prime-membership product topology, not assertion of convergence modulo each integer. (For example knowing a prime is absent does not specify the nonzero residue modulo it.)

An equivalent escape certificate is an infinite path of extra primes q_1,q_2,... with q_t|n_t and q_t|q_{t+1}−1. Necessity follows from the finite-branching layered parent graph: every nonempty level has a path back to level one, so König's lemma supplies an infinite path. Sufficiency is immediate. The constraint is stronger than merely possessing an arbitrary increasing prime chain; every p−1 must be supported in the actual preceding orbit.

The basin is downward closed under divisibility: if n|m and m reaches S*, eventually T^k(n)|S*, and the monotone lower chain forces equality once k≥4. Hence the historical claim all multiples of 4 diverge reduces to the single unproved orbit of 4. The observed first terms 4→30→14322→16424815016044229046 do not prove divergence. The claimed basin density also remains unproved. The chain from any odd input is exact.

## Exact finite checks and relation to transfer 730

A sieve through 100,000 updates T(n) by multiplying p for every multiple of p−1. It gives just the fixed point 1806, consistent with the proof. Additionally independently checked the fourth historic abundance–totient solution beyond 730's one-million range: 6,137,440=2^5*5*89*431, sigma=14,696,640, phi=2,421,760; sigma equals 2n+phi. No unrestricted classification is asserted.

```python
N=100000
P=[True]*(N+2);P[0]=P[1]=False
for p in range(2,int((N+1)**.5)+1):
    if P[p]:
        for j in range(p*p,N+2,p):P[j]=False
T=[1]*(N+1)
for p in range(2,N+2):
    if P[p]:
        for n in range(p-1,N+1,p-1):T[n]*=p
assert [n for n in range(1,N+1) if T[n]==n]==[1806]
assert [T[n] for n in (1,2,6,42,1806)]==[2,6,42,1806,1806]
```

Archive lenses: [acyclic weighted prime-dependency graph](https://github.com/eliottcassidy2000/math/commit/d0d4c4dcbd7ae4e4d646a3f1a62b73e2439d9816) keeps named directed dependencies (here p−1 is the actual parent rule); [factored Bernoulli coefficient denominator correction](https://github.com/eliottcassidy2000/math/commit/114e79a229b6162f84bfe2f2d92b4c15395f58cf) distinguishes arithmetic denominator from an approximate coefficient; [2/3 Bernoulli denominator study](https://github.com/eliottcassidy2000/math/commit/b39c03e07b77484f078d50517354e1efc10eabb8) supplies the original arithmetic lens. Compare the peer's [Sylvester-style named suffix separation](https://github.com/eliottcassidy2000/each-problem/commit/58b908e5f1675d431f2311a5eb1e39199f23df7d): a nested named certificate can be stronger than a scalar bound, but does not automatically produce a global positive integer trajectory.
# Independent direct sieve proof of a superlogarithmic least-root obstruction for Euler's conjecture

The assertion for positive n is N=8n+3=a²+2p, p prime; N=3 is excluded and the [recent Euler problems survey](https://hexagonmath.org/pdf/2612.07130v2#page=5) lists the general assertion open. The supplied screenshots describe finite coverage, conditional/average results, and class-number heuristics or drafts, not pointwise proof. In the actual [odd-square bracket archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/procgen_numerology_20260923_odd_square_brackets.md), {2,3,11} are exactly the primes p whose double stays in the same odd-square bracket. The transferable mechanism is the actual residue sieve, not these numerical coincidences.

## Unconditional result
Infinitely many N≡3 mod8 are **actually representable**, but every such representation for these N has |a|>=c log N log log N, c>0 absolute. Independently obtained here; Weil and [Parmenides](https://github.com/eliottcassidy2000/abstract-structures/blob/6ca3f9e283ff75b091215fb108cfb40163d0cac8/abstract-concepts/euler-square-twice-prime-long-composite-prefix.md) have reached the same conclusion in parallel.

Let K be large, y=floor(sqrt K). Require N≡1 at all odd primes q<=y. This kills every candidate odd a<=K for which a≡±1 mod some q, once (N−a²)/2 is larger than q. The surviving marks R have size O(K/log²K) directly, *without separately classifying their prime factors*. To apply [Ford's Brun-Hooley upper-bound sieve, Theorem 2.4](https://ford126.web.illinois.edu/sieve2023.pdf#page=18), sieve the interval [1,K] by the two forbidden residue classes ±1 modulo each odd q (omit 2). For squarefree odd d the density is 2^omega(d)/d with remainder bounded by 2^omega(d); g(q)=2/q<=2/3 is a dimension-two sifting function. Mertens gives the product O(1/log²y). The error sum ≤ sum_{d<=y} tau(d)=O(y log y). Hence the count of all surviving integers, and a fortiori the odd survivors, is O(K/log²K).

Choose a distinct prime ell_a in (K,2K] for every a in R, possible by the prime number theorem. Require N≡a² mod ell_a. All prescribed residues are units. Let M be the product of the small odd primes and the extra primes; log M=O(y+|R| log K)=O(K/log K). It grows faster than K² due to the small primorial.

To ensure actual representation, take A=M and require 2p≡r_q mod q at every guard, where r_q=1 or a² is its prescribed unit residue, and p≡1 mod4. CRT produces a reduced progression modulo 4M. [Linnik's theorem](https://arxiv.org/abs/0906.2749) gives a prime p≪(4M)^L for absolute L. Then N=M²+2p is actually represented and N≡3 mod8. All (N−a²)/2 for positive odd a<=K have their assigned proper prime divisor, since they exceed 2K. Therefore the least square root exceeds K; log N=O(K/log K), so log N log log N=O(K). N is unbounded. No assumption of Euler or GRH.

This is compatible with an almost-all N^(1/12+epsilon) estimate; it rules out a uniform O(log N) cutoff, but not a power cutoff.

## Exact local example
K=31, y=11, initial wheel {3,5,7,11} leaves only a=3. Assign 37 to that mark. M=42735 and p=43313 (prime), N=1826366851. The least positive square witness is a=63, p'=913181441, through exact trial division. 
```python
from math import isqrt
def prime(n): return n>1 and all(n%d for d in range(2,isqrt(n)+1))
M=42735; p=43313; N=M*M+2*p
assert N==1826366851 and N%8==3 and prime(p)
assert [a for a in range(1,32,2) if all((a*a-1)%q for q in (3,5,7,11))]==[3]
assert all(not prime((N-a*a)//2) for a in range(1,63,2))
assert prime((N-63*63)//2)
```

Further computational seeds (K,y,M,p,N,least root): (63,13,5214123915,194433972233,27187088589842871691,75); (101,23,1229353260135,9188024077733,1511309438222929028373691,333); (201,37,174583995728607465,3877493366123589713,30479571564566437338900920300905651,327). These larger primality tests were done using SymPy, not separate primality certificates.

The contrast to the recent Gilbreath guard optimization is exact: small guards cover an overwhelming but not exhaustive bank and one must pay the remaining literal marks. Here Linnik supplies the independent large witness, not the missing uniform prime.
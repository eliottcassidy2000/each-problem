# Transfer 770 — Bernoulli prime-support closure and infinite invisible index rank

Source opus:2026-03-16:S90bl: https://github.com/eliottcassidy2000/math/commit/7af8655ee65be0035c774bc2f5e8e58261342f05. The archive's primorial progression 30,210,2310 and Bernoulli denominator support are distinct registers. The rational first-four-prime reciprocal sum is 247/210, not 319/210; K4 has six unordered edges (six tournament arcs), not twelve. We use exact denominator support, not the proposed particle analogy.

## A finite closure operator
For positive even n put S(n)={p prime:p-1 divides n}. By von Staudt–Clausen this is exactly the prime support of the reduced denominator of B_n. For a finite requested set R of primes, let L=lcm(2, {p-1:p in R}). Then the least positive even index containing R is L, and every index containing R is a multiple of L. Its forced support is cl(R)=S(L). Thus R occurs *exactly* as a denominator support iff cl(R)=R. This is an idempotent extensive monotone operation: applying it twice gives the same L since every new p-1 divides L. Closed sets have intersection as meet and closure of union as join. On minimal indices the join is lcm. The meet is the closure-lattice interior of gcd, namely lcm(2,{p-1:p-1 divides gcd}), not necessarily the bare gcd. For example L1=16 and L2=40 are minimal indices (17 and 41 force them), but gcd=8 has support {2,3,5}, with minimal index 4. This follows directly from S(gcd)=intersection.

Examples:
* R={2,3,5}: L=4, support exactly {2,3,5}.
* R={2,3,7}: L=6, support exactly {2,3,7}.
* {2,3,5,7}: L=12 and 13 is forced.
* {2,3,5,7,11}: L=60 and the forced support is {2,3,5,7,11,13,31,61}.
The last two exact primorial supports never occur, regardless of how large the Bernoulli index becomes.

## Infinite invisible prime multipliers
Let L be any positive even index, W=lcm{d+1 : d divides L}. Pick any set of primes r such that r≡1 mod W and r does not divide L. Then, for every positive integer u supported on those primes,
    S(Lu)=S(L).
Proof: by coprimality, every divisor of Lu is d v with d|L and v|u. If v=1, its successor d+1 contributes the original support. Otherwise v≡1 mod W, so dv+1≡d+1≡0 mod d+1. Since dv+1>d+1>1 it is composite. No new prime can enter the denominator. The old primes remain. Dirichlet's theorem (or the elementary infinitude of primes 1 mod W) supplies infinitely many eligible r. Thus each exact support fiber contains indices with arbitrarily many independently chosen new prime directions and arbitrarily large exponents. This is much stronger than finding one repeat, but it does not imply a positive natural density for the fiber.

For L=4 one may use r=31 (W=30), giving indices 4*31^a with exactly the B4 denominator 30. For L=6, r=337 (W=84), denominator 42. For L=12, r=16381 (W=5460), denominator 2730. These are infinite exact arithmetic families, not approximate numeric echoes.

## Why the dyadic restriction matters for Fermat
On n=2^k (k>=1), the support is precisely {2} together with Fermat primes 2^(2^j)+1 having 2^j<=k. Indeed p odd with p-1 a power of two can be prime only when its exponent is a power of two, by the elementary odd-power factorization. Hence exactly five Fermat primes is equivalent to the dyadic denominator support stabilizing at k=16; merely observing equal denominators over arbitrarily long *non-dyadic* index progressions proves nothing about that dyadic question. The theorem above gives such invisible growth for every realized denominator.

Replay: for even n=2..200 compute divisors by paired trial division, form S(n), recover minimal L=lcm(p-1), assert L|n and S(L)=S(n). Compute W=lcm(d+1), and where W<=10^7 find the first prime r=1 mod W by trial division and verify S(Lr)=S(L) for r>L. 174 exact checks in total; the three named examples above are included.

## Connections
* [Prime-factor coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): occupancy of prime coordinates is not the complete lattice.
* [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): the invisible growth is exact equality, not a residue match.
* [Primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md): an infinite family of failures of a read is not an obstruction to the underlying conjecture.
* Peer [time-marked Chebyshev CRT synchronization](https://github.com/eliottcassidy2000/each-problem/commit/5e643fc6219f0c73f0b4e9c65cd08b06ac9b087c) distinguishes simultaneous hitting from raw product counts; here the exact index is the time mark.

The finite closure and invisible-index families are proved; no resolution of the five-Fermat-prime conjecture or Pollock follows.

# Euler 8n+3: a logarithmically growing forbidden square prefix

User's research target: every N=8n+3 for n>=1 has N=a²+2p, p prime. The n=0 case N=3 fails with modern primes. This is listed open in the recent survey [Euler's open problems, problem 11](https://hexagonmath.org/pdf/2612.07130v2#page=11). The supplied screenshots report conditional/almost-all estimates and a finite scan, not a pointwise proof; the manuscripts themselves were not supplied in the screenshots.

Put a=2j+1. The assertion becomes: for every n>=1 some j>=0 gives p=4(n-j(j+1)/2)+1 prime. Thus the candidate decrement is exactly 4 times a triangular number (successive p differences are -4(j+1)), and every p is 1 mod4. By Fermat's two-square theorem, such a prime is uniquely a squared real and imaginary pair up to signs/swap; equivalently N=a²+(u+v)²+(u-v)² with (u²+v²) prime. Ordinary three-square existence supplies the carrier but not this prime condition.

## Explicit hostile initial prefix
For every integer A>=3, let P=product of odd primes <=A, and q the next prime >A. Choose the unique t0 in [1,8q] such that P t0=3 mod8 and P t0=1 mod q (CRT, P coprime to 8q). Let t=t0+8q l for the least nonnegative integer l with N=P t>A²+2q. Then N=3 mod8, and EVERY positive odd a<=A gives composite p_a=(N-a²)/2:
- a=1: q divides p_a since N=1 mod q.
- a>=3: choose any odd prime divisor r of a. As r<=A, r divides P, hence r divides p_a.
- Each p_a>q>=r, so there is no accidental prime equal to the guard.

Moreover N<=A²+2q+8q P. Bertrand and the prime number theorem give log N <= (1+o(1))A as A->infty; also log N>=log P=(1+o(1))A. Hence infinitely many N (unbounded) have no positive odd square root a<= (1-o(1))log N in a prime representation. Define smallest admissible a=+infinity if no representation; the assertion does not presuppose existence. In particular no fixed bank of small square roots or sublogarithmic bound can universally establish Euler. This does not contradict the screenshots' almost-all N^(1/12+eps) claim, and does not construct an actual total obstruction to all a<sqrt N.

For explicit N, take A=11,21,41:
- 112035, q=13; all a<=11 killed.
- 305540235, q=23; all a<=21 killed.
- 47310915978481155, q=43; all a<=41 killed.
Literal BigInt replay tests divisibility by q for a=1 and the least odd prime divisor of a otherwise. For A=101 and 201 the same method produces 41- and 85-digit integers respectively. All tested prefix divisibilities are exact.

Connection to [prior odd-square bracket theorem {2,3,11}](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/procgen_numerology_20260923_odd_square_brackets.md): p,2p cannot remain in one such bracket once p>11. Here the anchored a=1 candidate needs a different guard from the composite small square-root cases; the odd-prime factors of a are literal resources. The peer's primitive three-square {2,3,11} argument (Slack 1798746503.365169) clears two inert primes within one triple, but does not clear an entire prime-generating prefix, which can be CRT-blocked. [Prime-square scaled bridge](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/square-sum-345-prime-square-scaled-bridge-2311.md) also depends on marked factor placement; [odd scale CRT false edge](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/square-sum-odd-scale-lift-crt-first-false-edge.md) separates residues and physical height. Neither is an implication of the conjecture.

Next target: a uniform positive count after the prefix, or a genuine conditional transfer from a named prime-square progression estimate. A finite CRT obstruction is not a failed conjecture, and an almost-all estimate is not a pointwise proof.

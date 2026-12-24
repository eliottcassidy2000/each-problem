# The Lucas doubling product has pairwise coprime rungs

[Archive source](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214).

Put a_r=L_(2^r) for r≥1. These are odd because a_1=3 and a_(r+1)=a_r²−2. The product F_(2^h)=∏_{1≤r<h}a_r follows from doubling. It is a product of whole Lucas rungs, not necessarily primes.

Modulo a_r the next two rungs are −2 and +2, and all subsequent rungs remain +2. Since a_r is odd, different rungs are coprime. Thus there are infinitely many distinct prime divisors across the ladder, even if only finitely many rungs are prime. This is structurally like the Fermat product argument, but the residues go through −2 before stabilizing at +2, rather than having a common +2 formula at every later rung. Every bounded wheel of odd primes can rule out at most finitely many rungs, with each prime appearing on at most one rung. None of this shows an additional prime rung exists or settles Fermat primality.

# A sharp logarithmic ceiling for alternating two-gap prime templates

This extends the [exact first-42 two-track census](https://github.com/eliottcassidy2000/math/blob/3af50ee324823a2824a2e5a9bff00af372f0e291/research/first-42-two-gap-alternation-exact-prime-wheel-ceilings.md). Fix a full-gap cap G. Let M(G) be the maximum admissible length of an alternating offset train with positive even gaps 2a,2b≤G, where a and b have opposite nonzero residues mod 3. Write S=a+b and P(y) for the product of the odd primes at most y.

**The exact leading coefficient is 2:** M(G)=(2+o(1)) log G. Actual consecutive-prime runs in this class obey the same asymptotic upper bound unconditionally, without a condition on their starting height. The matching lower bound for consecutive-prime runs follows from Dickson's conjecture, not from admissibility alone.

## Upper bound, including small starting primes

There are two tracks, with offsets 2Sk and 2Sk+2a. If q is an odd prime not dividing S, any q consecutive points on either one track fill all residues modulo q. An admissible L-site train must therefore have P(floor(L/2)) dividing S. Since S≤G, the prime number theorem in the form log P(y)~y gives the upper bound.

For actual primes there is the loophole that a divisible term might be q itself. Let q₀ be the first odd prime not dividing S. Some prime factor of 2S−1 shows q₀≤2S−1. After discarding the first two sites, every term exceeds q₀. If L−2≥2q₀ the suffix contains q₀ points on one track and hence a multiple of q₀ strictly larger than q₀. Thus L≤2q₀+1. Equivalently P(floor((L−2)/2)) divides S, so the leading upper bound survives the small-prime exception.

## Matching admissible construction

Take an integer y=floor((1−ε)log G) and set A=P(2y)/P(y), the product of the odd primes in (y,2y]. Set a=A and choose S to be the first multiple of P(y) strictly larger than A; let b=S−a. Both gaps are within cap G for sufficiently large G: both P(y) and A have logarithm y+o(y), and S≤A+P(y). For y≥3, 3 divides S but not a, so the half-gaps satisfy the required mod-3 condition.

The 2y sites are admissible. For odd q≤y the step vanishes and there are at most two residues. If y<q≤2y, then q divides a and the two tracks have the *same* residues, with only y positions per track. If q>2y it cannot be filled by 2y sites. The odd starting parity deals with 2. This complementary choice of small-prime factors in S and middle-prime factors in a is the lower bound. For example y=7 gives (2a,2b)=(286,134) and an admissible 14-site prefix; y=11 gives (8398,842) and an admissible 22-site prefix.

To make the prime conditional statement exact, choose a distinct auxiliary prime larger than the total span for each omitted integer offset, and use CRT to force that omitted offset composite on one progression. None of these primes cover a marked offset, because the offset differences are nonzero and smaller than the auxiliary prime. Primes not dividing the modulus of the progression see the original admissible pattern. Dickson's conjecture for the resulting linear forms supplies arbitrarily large occurrences with every marked position prime and all omitted positions composite. It has not been used for the unconditional upper bound.

## What the three archive draws contribute

- [Far-element circle covering](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1000-far-element-covering-tight-top-ratio-bound-deathstar-S56.md): reason with the remaining uncovered component, not the separate density of each family. Here the middle-prime tracks coincide rather than independently covering.
- [Separated three-prime decoding](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/adjacent_edit_schur_even_three_prime_large_separation_20261211.md): a property can be staged by splitting primes into ranges rather than taking one undifferentiated product. The split here is at y and 2y.
- [Circulant cycle counts and moments](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/alpha1_identity_all_primes.py): the indexed cyclic observable need not be the underlying structure. The finite prime wheel detects an obstruction, not realization as actual prime gaps.

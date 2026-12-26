# Simultaneous consecutive-prime realization of finite hidden-height switch banks (conditional)

The [integer switch packing](https://github.com/eliottcassidy2000/each-problem/commit/76b72d0deebbccd3cdcffdc443782bdd97c16f4a) produces 2^r positive half-gap tapes of common length n, span, histogram, exact left/right absolute-difference boundaries, and all cells congruent modulo any prescribed modulus after scaling. Their r marked interior heights encode r independent switches. The local actual-prime pair already exists unconditionally, but the general bank is integer-only. Here is a simultaneous conditional lift with an explicit common scale and no interlopers.

Assume [Dickson's conjecture for admissible linear forms](https://dms.umontreal.ca/~andrew/PDF/Bulletin14.pdf#page=4). For every finite switch bank and prescribed modulus m, infinitely many translated finite prime configurations contain **all** 2^r tapes as literal consecutive-prime blocks, with fixed relative starts. In particular the exact deterministic r-query lower bound for the coarse observer transfers to a family of literal consecutive-prime blocks under this hypothesis. This is not an unconditional prime-run theorem or a counterexample to the leading prime-2 Gilbreath wall.

## Sparse union scale and common translate

For the unscaled tapes, write H_b for the n+1 cumulative half-gap sites, including 0. A switch only changes the prefix sum at the cut separating its two swapped sites. Therefore the union over all b in {0,1}^r has at most n+1+r distinct sites, despite the exponential number of tapes. Fix D divisible by m and by every prime <=n+1+r. Actual integer prime offsets for tape b are 2D H_b.

Choose a spacing L exceeding their common span, divisible by every prime <=K=(n+1)2^r and by any desired additional common start modulus. Place the bth copy at j_b L for distinct nonnegative j_b. The union E of desired prime offsets has K distinct sites and is admissible: 
- for p<=n+1+r, all offsets are zero mod p;
- for n+1+r<p<=K, all starts are zero mod p, and the offsets occupy at most n+1+r<p residue classes;
- for p>K, the cardinality alone is enough.

Thus scaling need only pay a primorial up to the sparse **union** width, not the entire exponential marked bank. If desired, one may ensure every translated start agrees modulo m by including m in L. Relative starts are fixed, not observed as identical absolute integers.

## Eliminate every intervening integer

For each undesired site t lying strictly between consecutive desired sites within any copy, pick a distinct prime q_t > max(E)+1. These primes do not divide any nonzero difference between t and an E site. Impose x=-t mod q_t to force the undesired integer composite for all sufficiently large x. Let Q be their product, x0 their CRT solution, and x=x0+Q u. For a prime dividing Q, each form x0+Q u+e, e in E, is nonzero mod that prime. For any prime not dividing Q, u -> x0+Q u is surjective modulo p, and the admissibility of E supplies a safe u. Hence these K positive-slope linear forms are admissible. Dickson implies infinitely many u giving all desired primes simultaneously. For sufficiently large u all undesired t are proper multiples of their assigned q_t. The desired clusters are therefore genuinely consecutive-prime blocks, not merely marked prime subsets.

Absolute differences scale by D, and equality modulo m is retained since m|D. Each switch is still independent; passing from integer tapes to an actual prime family under the conjecture preserves the indistinguishable reference-answer path in the r-query lower bound. This refers to probes of heights and subspan sums, not queries revealing absolute start identities or the entire raw prime list.

The arithmetic hypothesis is exactly the simultaneous primality of a finite admissible bank; CRT and the no-interloper conclusion are unconditional implications. The main missing arithmetic ingredient remains prime-specific ordered realization, and the local ambiguity is away from the leading prime-2 wall.

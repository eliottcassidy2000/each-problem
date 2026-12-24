# Exact fifth-trace difference: the Paley lead is a sum of squares

[March 12 S57](https://github.com/eliottcassidy2000/math/commit/11f2dd247d88f6cf32811868cdae25e16e9c97ff) reports a finite fifth-trace check and an all-k sign claim. The latter needs a phase window (see [S56c](archive-mar12-kind-pasteur-s56c-trace-phase-break.md)). The fifth case itself has a closed formula at every prime, with an unexpected simplex-number expression.

For p≡3 mod4 prime put m=(p−1)/2, r=(p−3)/4. For Paley adjacency P and carousel adjacency C,

    (tr(P^5)−tr(C^5))/p = 5m(m²−1)/12
                        = 10(1²+2²+⋯+r²).

Thus the exact margin in directed 5-cycles is 2p times the square-pyramidal number r(r+1)(2r+1)/6. In a tournament a closed 5-walk is simple: a revisit would split it into two shorter positive closed walks, each at least three steps. Each unrooted directed cycle contributes five starts.

## Calculation

The nontrivial Paley eigenvalues are (−1±i√p)/2, each with multiplicity m, by double regularity and real-conjugate pairing. Hence

    tr(P^5) = m^5 + m(−1+10p−5p²)/16.

This uses the expansion of the fifth power, keeping only even powers of i√p. For the carousel, the per-start count is the number of 5-tuples in [1,m] whose ordinary sum is 0 mod p. The sum lies in [5,5m], so only p and 2p can occur. Subtract 1 from all five coordinates and count compositions with upper bound m−1 using inclusion-exclusion. With binomial entries below the bottom argument treated as zero,

    tr(C^5)/p =
      binom(2m,4) − 5 binom(m,4)
      + binom(4m+1,4) − 5 binom(3m+1,4)
      + 10 binom(2m+1,4) − 10 binom(m+1,4).

For m≥3 all displayed top arguments are nonnegative, so expanding the fourth falling factorials gives the stated difference; m=1 is separately all zero. Evaluated at p=7,11,19,23, the per-start margins are 10,50,300,550, and the simple-cycle margins are 14,110,1140,2530 respectively.

Archive roots: S56c's closed-walk phase wall, the square-pyramidal family in the polygonal/simplex work, and S52's separation of single-cycle abundance from disjoint packing. The first odd trace that can favor one of these two boards does so by a figurate number. This exact local lead is not a Hamiltonian maximum claim, since the larger pack terms can reverse it.
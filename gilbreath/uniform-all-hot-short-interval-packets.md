# Uniform all-hot packets and fixed-depth modular runs

**Proved, for fixed depth and fixed requested width.** In every sufficiently late interval [X,X+X^(7/12+ε)] there is a consecutive-prime packet of span O(Q+H) whose folded half-gap cells are distinct multiples of Q above H. The parameters may grow together with Q+H≤c log log X. See the [complete proof](https://github.com/eliottcassidy2000/math/blob/cb5e86349a92f743c63f34ba61305161924f7f77/research/gilbreath_all_hot_short_interval_packets_uniform_height_and_modulus.md).

The construction combines lacunary offsets, a finite random choice of admissible CRT sieve positions, and Maynard's short-interval prime theorem. The random choice does not model the primes. It ensures only O((Q+H)/log(Q+H)) offsets still need their own CRT primes, keeping the auxiliary log modulus linear in Q+H.

**Consequence.** For a run starting at prime P, the existing location-dependent O(P^(7/12+ε)/log P) bound for constant-residue runs now holds uniformly over 2≤Q≤c log log P at fixed depth, by forcing short monochromatic prime strings in both classes +1 and −1 modulo 2Q.

**Still open.** Cramér-scale maximal gaps; strong bounds at growing depths; the actual Gilbreath wall anchored at prime 2. The translated all-hot packets do not refute the anchored conjecture. A useful next test is to quantify the current dependence of the short-interval prime input on the packet length before claiming any growing-depth range.

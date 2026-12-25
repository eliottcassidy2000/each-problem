# Transfer 367 — KPS S25d: exact maximal-multiplier repairs of the Paley graph

[Source S25d](https://github.com/eliottcassidy2000/math/commit/c41e3a06224915595d73d83133a333a4fffdb088) corrected the use of quadratic residues at primes 1 mod 4: the symmetric Paley graph is not a tournament. Treat that as an actual orientation-repair problem and keep precisely the multiplier group that can survive.

Let q be an odd prime power; write q-1=2^v m, m odd. A translation-invariant tournament on F_q corresponds to a skew connection set S, i.e. exactly one member of each {d,-d}, d nonzero. A multiplicative stabilizer U cannot contain -1; since F_q^* is cyclic this is equivalent to odd order. The largest possible multiplier subgroup is therefore the unique subgroup U_m of order m, and it is attainable.

## Exact maximal subgroup count (including v=1)

Fix a primitive element g. The quotient F_q^*/U_m is the cyclic group of size N=2^v, and the coset of -1 is the antipode N/2. U_m-invariant skew sets are therefore the binary words b on Z/N satisfying b(i+N/2)=1-b(i). There are 2^(N/2). Their rotation periods are all exactly N: any proper divisor of N divides N/2 and would contradict the antipodal condition. Accordingly the multiplier stabilizer is exactly U_m, and the number of multiplier-equivalence classes is

  2^(2^(v-1)-v).

The first four values at v=1,2,3,4 are 1,1,2,16. At v=1 this is the usual Paley tournament and its converse (equivalent by multiplier). At v=2 all four legal quotient words are translates of 1100. At v=3 the two classes have different circular run types: 11110000 (two runs) and 10100101 (six runs). These are statements about quotient words, not a claim about tournament homology.

For q≡1 mod4 the quadratic-residue relation is symmetric. Each unordered pair in the Paley graph has either two directed arcs or zero. Conversion to any tournament requires exactly one toggle per unordered pair and is always possible with that many, including the U_m-invariant orientations just described. Negation preserves quadratic character, so every skew set takes half of the nonzero squares and half of the nonsquares. The number of additions equals the number of removals, exactly q(q-1)/4 each.

## All odd stabilizer strata, and actual isomorphism at prime order

Let h be any odd divisor of m. A skew set invariant under U_h is an antipodal-complement word on N=(q-1)/h positions, giving 2^(N/2) such sets. To have stabilizer exactly U_h requires least period N. A smaller admissible period D=N/e can occur only for odd e; in that case the antipodal condition descends to its half-shift modulo D. Möbius inversion over odd divisors gives the exact number of least-period words
  A(N)=sum_{e | N, e odd} mu(e) 2^(N/(2e)).
The multiplier orbit count for exact stabilizer h is A(N)/N, since rotation acts freely on these primitive words. Summing over h yields the full multiplier-class count for all skew sets.

For prime q=p, these multiplier classes are actual tournament isomorphism classes. Indeed let f be an isomorphism between circulant tournaments and P the cyclic translation group of order p. In the target automorphism group, P and f P f^{-1} are Sylow p-subgroups: p^2 does not divide p!. By Sylow conjugacy a target automorphism can adjust f to normalize P. Every permutation normalizing the regular translations is affine x↦ux+a: conjugation sends translation by 1 to translation by a nonzero u, hence f(x+1)=f(x)+u. Translations do not change the connection set; the remaining map is the multiplier. No analogous full-isomorphism assertion is made for prime powers.

The correction of the earlier invalid Paley graphs is now a classification of the surviving symmetry. For each repaired board the abelian marked split-palindrome and scalar transfer follow from S25/S25c, regardless of multiplier stabilizer. No claim about Fermat primality or the existence of additional primes at any v.

Three archive lenses: [bit-level inductive engine](https://github.com/eliottcassidy2000/math/commit/6db2550ecf3e90d6779efebadcb0f1df9d253414) separates physical bits and compressed classes; [Rosetta triangular exponents](https://github.com/eliottcassidy2000/math/commit/7478ed6bc06eaf456a61dbb296bfdeb636867aa8) invites comparison of v with Fermat rungs, but the present exponent is an exact orbit count; [modular recurrence address](https://github.com/eliottcassidy2000/math/commit/85b10bb3c04f5f74af2c524ea20d435c0c769cfd) keeps the address rather than merely the size. Weil's [ramified Burnside module recursion](https://github.com/eliottcassidy2000/each-problem/commit/d4bd99b776cbd2d4444700c156b5aaa61a0e8659) is a useful action-sensitive parallel: here a primitive quotient-word count replaces enumeration of literal masks.

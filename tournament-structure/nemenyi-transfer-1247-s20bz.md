# Directed transition orbits exactly cancel the first twin correction

Source [S20bz](https://github.com/eliottcassidy2000/math/commit/1c30146188ba6968ab7438022fb8cf2bd9fa2975). Let T_n count orbits of oriented cube edges (source tournament, named flipped arc), O_n count unoriented edge orbits. Let L_ex count exchangeable edge orbits, i.e. when some relabeling fixes the edge set and swaps its endpoints. Then T_n=2O_n−L_ex, because only such a stabilizer identifies the two directions. Not every loop in the class graph is exchangeable: masks4 and6 at four sites give an explicit isomorphic flip without an endpoint exchange (all 24 permutations checked). The previous exact endpoint-exchange count is therefore specifically L_ex; nonexchangeable loops contribute only a smaller-order tail, leaving the leading simple-edge correction unchanged.

For T_n, direct Burnside gives
T_n=(1/n!) Σ_{π all odd cycles} binom(f(π),2) 2^c(π)
with f=#fixed vertices and c=#edge orbits. Fixing a source tournament forces π all odd, and fixing the marked arc requires two fixed vertices. This direct formula explains why the first transposition correction to O cancels precisely in T. Table (order, tournament classes, O, L_ex, T), exact partition arithmetic:
- 3, 2, 3, 2, 4
- 4, 4, 10, 4, 16
- 5, 12, 50, 12, 88
- 6, 56, 376, 48, 704
- 7, 456, 4604, 296, 8912
- 8, 6880, 95664, 3040, 188288
- 9, 191536, 3450728, 54256, 6847200
- 10, 9733056, 219392960, 1716608, 437069312
The archived T_7=8912 is verified exactly without enumerating the 2^21 labeled tournaments. For n3,4,5 literal edge-orbit replay gives total loops 2,5,14 but exchangeable only 2,4,12 respectively. These are distinct from the simple quotient edges 1,5,30. From transfer1244,
T_n/(2|E(G_n)|)=1+2^(−n+2)+O(n^8 2^(−2n)).
The exact signed cycle-index relation makes quantitative the difference between the physical transition bank and simple quotient. It does not turn class-neighbor counts into stable scores or Hamilton counts.

# S6244 — a new infinite register rewrite, not a rooted isomorphism

Source: [moving-root grammar at 2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_dyadic_tribonacci_and_rooted_rewrite_20261128/README.md), with [literal register operations](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_moving_root_and_module_interfaces_20261128/README.md).

The source relation MK→PM is an actual pointed isomorphism. There is a different compression at the register level:
**PMPK P^j M = PMMM P^j M as full four-coordinate maps for every j≥1.**
For example with any input (h,e,u,g), PMPK gives (3h+6u,h,3h+8u,h); PMMM gives (3h+6u,h+2u,3h+8u,h+4u). One P erases the difference in e and doubles the common u. Every further P preserves the common h,u and the zero e. M ignores the old g, so the final maps are identical universally, not just for the seed or modulo a prime. The literal pointed graphs can differ: at the singleton the two six-letter words PMPKPM and PMMMPM have degree multisets (5,5,3,3,3,1,1) and (5,5,4,3,2,1,1). Thus the existing four probes can never distinguish them after any identical continuation, although a score observer immediately does. This is a register congruence, not an isomorphism.

A useful rigorous pruning rule for exact integer search: replace MK→PM and PMPKPM→PMMMPM until neither left pattern occurs. Each substitution strictly reduces the number of K letters, so the process terminates, preserves length and all registers, and covers every positive-integer state that the grammar realizes. No uniqueness claim follows. Indeed further operator collisions exist at length seven and eight. The length-n normal-word count for the two fixed forbidden patterns has exact transfer states (empty,M,P,PM,PMP,PMPK,PMPKP), with rows
```
1 1 1 0 0 0 0
0 1 1 0 0 0 0
1 0 1 1 0 0 0
0 1 0 0 1 0 0
0 0 1 1 0 1 0
1 1 0 0 0 0 1
1 0 1 0 0 0 0
```
A state stores the longest suffix that is a proper prefix of either forbidden word; omit transitions completing either pattern. Thus the count is e_empty^T T^n 1, starting 1,3,8,21,55,144,376,982,2565,6700,17502. Its characteristic polynomial is X^7−3X^6+X^5+X^3−3X²+2X−1. The old MK-only normal language has F_{2n+2} words by the recurrence a_n=3a_{n−1}−a_{n−2}; the extra forbidden pattern reduces growth strictly (the MK-only automaton is primitive, and in its length-six block presentation deleting one admissible word reduces the Perron root). This gives an exact exponential-size upper bound for a complete integer search, not scalar surjectivity.

Exact finite control: enumerate MK-free words, multiply the four-by-four integer operation matrices, deduplicate at each length. Counts of distinct operators at lengths 1,...,10: 3,8,21,55,144,376,981,2557,6660,17337. The first collision is precisely the exhibited six-letter pair; all collisions were checked as matrix equalities, not equality of outputs at a single seed. Discarding an equal operator before extending is safe. The infinite family above explains the second length-seven collision PMPKPPM=PMMMPPM; a distinct eighth-length relation PMPPPMPM=PMPMPMPM follows by matrix multiplication. A confluent complete rewrite system remains open.

Historical third lens: [joint CRT boundary](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_joint_crt_and_dyadic_boundary_20261128). The [top Smith ternary reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/2c259fb005bbc6678c182d6f66b04c34b2b04d90) is an informative contrast: the physical DRT constraint repairs a lossy projection there, while in this class the register projection really does identify distinct score boards.

# Third switch moment detects the literal two-vertex conference lift

**Status:** exact restricted theorem; sequel to [S6038](https://github.com/eliottcassidy2000/each-problem/commit/274a8590a05d81c3b448f6fd250be63fc78ac6f3), not a chronological pass or a Chan–Pak solution.

Let S be a tournament's skew sign matrix, n=4k+2, m=n/2 and G=SS^T. For independent uniform switches s_i in {±1}, the switched triangle count satisfies C−EC=−(1/4)∑_{i<j}G_ij s_i s_j. Thus Var C=∑G_ij²/16. The extremal diamond equivalence is known (Belkouche–Boussaïri–Lakhlifi–Zaidi, [Proposition 3 and Theorem 11](https://arxiv.org/pdf/1906.04672)); we study the finer observer and equivariant literal lift.

Set r_i=∏_{j≠i}S_ij. In the n−2 common columns the product of row-sign products is −r_i r_j, so G_ij is 2 mod 4 within each row-product block and 0 mod 4 across. Hence Var C≥n(n−2)/16, equality precisely for two size-m blocks, within-block entries ±2 and cross entries zero.

At equality let B count within-block triples with positive product G_ij G_jk G_ki. Cubing the quadratic observer leaves exactly the triangle monomials, each six times. Therefore
E[(C−EC)^3]=(3/2)(binom(m,3)−B).
The maximum is attained iff B=0 (including the vacuous n=2 case).

## Literal lift, not just a marginal signature
For B=0 choose a pivot in each block and signs d_i so G_ij=−2d_i d_j there. Form A with rows d_i(1,1) in block one and d_i(1,−1) in block two. Then AA^T=(n+1)I−G and A^TA=nI. Since AA^T commutes with S, its image is invariant. On that image G=I, so R=A^TSA/n is skew and R²=−I. Thus R is a 2×2 skew sign matrix. The actual completion [S,A;−A^T,−R] has row Gram (n+1)I. Conversely any two-vertex conference completion has these equations, so its rows force two equal blocks and all-negative Gram triangles. There are exactly eight ordered signed completions: the possible A factors differ by an orthogonal symmetry of the four square corners, i.e. a signed permutation, and the mutual arc is forced.

## Automatic lift of old ordinary symmetries
For each tournament automorphism P, P S P^T=S, hence P A=A U for a unique orthogonal U, which permutes the four possible row vectors (both diagonal lines occur; missing opposite signs are recovered by linearity). Thus U is a signed permutation of dimension two and commutes with R. In particular U is in the cyclic rotation subgroup of order four. The action P↦U is a homomorphism (or its opposite depending on permutation convention). An ordinary tournament automorphism group has odd order: an involution would interchange two endpoints of an arc, which is impossible; Cauchy's theorem excludes even order. Its image in C4 is therefore trivial. Every ordinary old automorphism extends fixing both new vertices separately, for **every** one of the eight completions. This is a true equivariant deletion section, not merely preservation of a moment. The stabilizer of the two new names in the completed automorphism group restricts isomorphically to Aut(S); no claim about moving new names.

## Replay
One pivot per block tests the condition in quadratic time without enumerating switches; if a positive Gram triangle exists, the corresponding sign inconsistency is a named obstruction. For B>0 a best pivot gives at most floor(3B_1/m)+floor(3B_2/m) discrepant internal Gram pairs after switching (not an arc repair bound).

Exhaustive labeled order-six replay, lexicographic upper-triangle bits with +1 corresponding to 1 and first pair least significant: 5,120 of 32,768 masks achieve floor 1.5. Of these 3,840 have all-negative triples and 1,280 all-positive. Mask 73: C=4,6,8 with multiplicities 36,24,4. Mask 72: C=2,4,6 with 4,24,36. Thus a single old arc changes third moment +1.5 to −1.5 while preserving variance; eight vs zero literal lifts. The order-ten non-deletion example in the cited paper has variance 5 and B=10, third moment 0 vs 15, and no lift.

Three archive bridges: [Fano switching](https://github.com/eliottcassidy2000/each-problem/commit/274a8590a05d81c3b448f6fd250be63fc78ac6f3), [literal deletion versus abstract overlap](https://github.com/eliottcassidy2000/each-problem/commit/c65021542c31185711eb7f16480860f05689feb3), [translation-invariant exponent obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a7e65b90c57fe1839b37f4bf615f6be6d3dcaa3d). The latter asks for very different global group-compatible conference families; the present result only certifies two-vertex lifts of a fixed named board.

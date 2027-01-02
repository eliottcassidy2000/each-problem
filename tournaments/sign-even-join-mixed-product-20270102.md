# Sign-even graphs: the join decomposition is a mixed boson–fermion product

Transfer 2554, archival S33 (mac-mini June 22). The archived [S33](https://github.com/eliottcassidy2000/math/commit/659438262400f30166e7ca543b8a10653c9240f0) conflates graph notions and treats a proposed Chan–Pak finite exception law as established. Neither the finite exception law nor a well-quasi-order argument follows from these graph counts. Use the corrected [sign-even graph distinction](https://github.com/eliottcassidy2000/math/commit/0bba07ed994812b650ab743a4a539ca5d3591230) and the actual [Royle–Praeger–Glasby–Freedman–Devillers theorem](https://arxiv.org/abs/2204.01947), which identifies the number of sign-even graph classes with tournament classes.

## Exact decomposition

For a simple graph G, orient its edges arbitrarily. For an automorphism g let epsilon_G(g) be (-1) to the number of reversed edges. This is an orientation-independent character: changing the initial orientation of an edge changes both the input and output signs, whose total product is unchanged. Call G sign-even when this character is trivial.

Let B_1,...,B_r be the connected components of the complement, regarded as induced subgraphs of G. Then G is the join of these co-components. The intrinsic equivalence classes of co-components are permuted by every automorphism. 

**Theorem.** G is sign-even iff (a) every B_i is sign-even, and (b) no isomorphism class of odd-sized co-components occurs twice. Even-sized identical co-components may occur with arbitrary multiplicity.

Proof. Choose common internal orientations on all copies of each isomorphism class and orient all inter-block edges in increasing block-index order. An automorphism induces a block permutation pi. Its reversal sign is the product of internal signs, times (-1) to sum over inversions i<j, pi(i)>pi(j), of |B_i||B_j|. The latter is precisely the sign of the induced permutation on the subsequence of odd blocks. If all blocks are sign-even, internal maps have sign +1 because their orientations are copied from a fixed representative. If no odd class repeats, the odd subsequence is fixed. Conversely an odd internal automorphism extends by identity outside its block. Swapping two identical odd blocks using mutually inverse isomorphisms gives internal product +1 and transposes two odd blocks, hence sign -1. This proves both directions.

In particular adding one universal vertex to a nonempty sign-even graph preserves sign-evenness precisely when the old graph has no universal vertex; two universal vertices cannot occur in a sign-even graph. This contrasts with adding any number of isolated vertices.

## Counting consequence

Write a_n for the number of sign-even graphs on n vertices, and b_n for the number whose complement is connected, with a_0=1 and b_0=0. The unique join decomposition yields the exact formal series

A(x) = product_{m odd >=1} (1+x^m)^{b_m} product_{m even >=2} (1-x^m)^{-b_m}.

A variable y for the number of co-components replaces x^m in every factor by y*x^m. Thus odd modules have exclusion, even modules do not. This is not the usual Euler transform for disjoint connected components, where all sizes permit arbitrary repetition. The formula determines b_n recursively from a_1,...,a_n; the coefficient of x^n of the truncated product over m<n subtracts from a_n. By the above equinumerosity theorem, a_n is the tournament count. The latter can also be computed directly by Burnside: sum over odd-part partitions lambda of n of 2^{o(lambda)}/z_lambda, where o=sum_i (lambda_i-1)/2 + sum_{i<j} gcd(lambda_i,lambda_j) and z_lambda=product_l l^{m_l} m_l!. Even vertex cycles cannot preserve a tournament (antipodal arc reversed); for all odd cycles the formula enumerates their unordered-pair orbits.

| n | a_n | b_n |
|---:|---:|---:|
| 1 | 1 | 1 |
| 2 | 1 | 1 |
| 3 | 2 | 1 |
| 4 | 4 | 2 |
| 5 | 12 | 8 |
| 6 | 56 | 44 |
| 7 | 456 | 398 |
| 8 | 6880 | 6413 |
| 9 | 191536 | 184596 |
| 10 | 9733056 | 9541006 |
| 11 | 903753248 | 894012628 |
| 12 | 154108311168 | 153204356304 |
| 13 | 48542114686912 | 48387996396590 |
| 14 | 28401423719122304 | 28352880689501473 |
| 15 | 31021002160355166848 | 30992600581556641380 |
| 16 | 63530415842308265100288 | 63499394791445838416399 |

Independent literal orbit enumeration through n=6: take every labeled undirected mask not yet visited, transform by every permutation, mark its orbit; test the parity of every automorphism using the increasing orientation. This examined 116,693 graph/permutation pairs. The graph-class totals are 1,2,4,11,34,156; sign-even class totals are 1,1,2,4,12,56. For every one of the 65 join-decomposable classes across these orders, reconstruct the induced co-component masks and test conditions (a),(b) directly. All agree. Sign-even join-decomposable counts are 0,0,1,2,4,12.

## Homological read of the sign

On real oriented graph chains C_1, C_0, the exact sequence 0 -> H_1 -> C_1 -> C_0 -> H_0 -> 0 implies determinant multiplicativity. Thus epsilon_G(g) = det(g|H_1) sgn(g|E) sgn(g|V) sgn(g|pi_0). Here the edge sign is that of the *unoriented* permutation of edges, and pi_0 is the connected-component permutation. This separates the orientation character from the dimensions of H_1 (cycle rank) and from vertex parity alone. Also epsilon_G(g) epsilon_complement(g) = sgn(g|V), since the increasing orientation of K_n reverses once per inversion. The decomposition keeps the internal and cross-module contributions separately.

The mixed product is a concrete structural analogy to a degree-two versus degree-three transition: the admissible multiplicities change with the parity of the entire module, not the number of boundary contacts. It does not supply a count-realizing Hamilton constructor or prove Chan–Pak. It also gives an exact example of where ordinary unlabeled graph weights forget a marked parity restriction.

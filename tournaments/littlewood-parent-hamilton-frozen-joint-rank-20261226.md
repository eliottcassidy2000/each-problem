# Parent Hamilton histograms add exactly 28 frozen directions at order eight

Transfer 856/5413, index592, [Opus March 16 S90dz](https://github.com/eliottcassidy2000/math/commit/b3040f074d57aad3e83177b90d2b7c34033f7357) (session-state metadata; title suggests self-similarity in algebraic laws and a parent map). The existing [vertex refresh spectrum](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/tournament_vertex_refresh_spectrum_marked_integral_pants_20261211.md), [joint edge/vertex spectrum](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session248_recursive_symmetry_20261110/bridges/PROOF.md), and [Shannon's integral deletion basis](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/shannon_palette_metagraph_integral_deletion_smith_20261211.md) already supply the parent operator laws. The new test is the exact joint observable rank when the entire Hamilton-count read is added to the parent bank.

## The joint rank

Use the ordinary isomorphism-class quotient of the labeled uniform tournament cube, with stationary orbit weights. Let E be orthogonal projection onto the frozen degree-14 space at n=8, whose dimension is 1027. Let F be the space of functions of the scalar Hamilton count H on eight-vertex classes. Let D lift a function g of a seven-site board by summing over the eight vertex deletions:
```
(Dg)(T) = sum_{v in V(T)} g(T-v).
```
Then:
- dim E F = 317 (proved in [transfer854](https://github.com/eliottcassidy2000/each-problem/commit/ec400ae9102179aa3a1e5ab87d8769a4476baf78)).
- dim E im D = 28. Moreover it is already obtained by taking g to be arbitrary functions of seven-site Hamilton count (rather than all 456 parent classes).
- E F intersects E im D trivially. Consequently their combined span has dimension exactly 345, leaving 682 frozen directions orthogonal to both observation banks.

This is a statement about linear spans of observations with all nonlinear functions of a *single* H-value allowed in each summand. It does not count the span of arbitrary nonlinear functions of the joint deletion vector, which is a stronger bank and remains a separate question.

## Exact reduction to the full-support sector

A signed Walsh monomial on a support graph G has edge degree e and vertex-support size r (the number of nonisolated vertices). With B_n=M_n P_n the raw arc-flip adjacency (M_n=binom(n,2)), counting flips incident to a deleted vertex gives
```
B_n D = D(B_(n-1)+(n-1)I).
```
Every parent-degree-14 mode therefore lifts into the eight-site frozen space. Conversely the lift of any other parent degree has a nonzero eigenvalue, so the only contribution to E im D is grade 14 of the seven-site quotient. The lift is injective (or use the explicit invariant Walsh orbit-sum basis, where each support G is multiplied by 8-r). Thus parent dimension is the grade-14 multiplicity 28 at n=7, using the exact [signed orbit count](https://github.com/eliottcassidy2000/each-problem/commit/ef44a8a2775ad5d12b1ffc03e9fd919d3eefd013).

At n<=6 there is no invariant grade 14 (for n=6, a 14-edge support has complement a lone edge, and a transposition of two other sites reverses its sign). Therefore at n8 the frozen space has only r=7 and r=8, with dimensions 28 and 999. Let A average an independent uniform one-vertex extension, taking functions from n8 back to n7. In stationary inner products, A is adjoint to D/8. The vertex-refresh operator is DA/8 and on support r has eigenvalue (8-r)/8, since selecting a touched vertex kills the mean-zero Walsh monomial and selecting an untouched one leaves it. Hence
```
W = I-DA
```
is exactly the orthogonal projector onto support r=8 **on the frozen space**; it is not a projector on the entire class space. In particular the intersection claim is equivalent to dim W E F=317.

Compute D literally by eight deletions on each of the 6880 canonical masks from transfer854, obtaining 456 distinct parent masks. Compute A literally by all 128 orientations of a vertex star on each parent. There are 55,040 deletion entries and 58,368 extension entries. This avoids any uniform-class-weight replacement. The two integer operators satisfy the displayed adjoint relation in the orbit-weighted model; the 1/128 factor in A is essential.

## Finite certificates

As in transfer854 use
```
C E = product_{j=0..28,j!=14}(B_8-(28-2j)I),  C=2^28(14!)^2.
```
For every one of the 320 eight-site H indicators, compute C E over F_1000003 and then apply W in the same field using the actual enumerated D and A. At each parent average the 128 C E values (multiply their sum by 128^(-1)); at each eight-site class subtract the sum of the eight parent averages from its C E value. Retain the 640 canonical rows floor(i*6880/640), i=0,...,639. Increasing order of H-values, modular elimination gives rank 317 and omits exactly the final values H=657,659,661. This agrees with the unprojected E F pivot count; no rank was lost by removing the entire parent sector. Since the rational rank of E F is already 317, the modular minor proves injectivity of W restricted to E F. This is not an estimate from near-orthogonality. The projector stage used 1,726,054,400 literal neighbor additions, and each of 320 columns then used the 58,368 extension entries and 55,040 deletion entries (36,290,560 further additions/subtractions altogether).

For the parent Hamilton bank, independently canonicalize every flip of the 456 seven-site masks, giving 9,576 transition entries. Compute H by the subset/last-vertex DP. Exactly 77 distinct Hamilton counts occur. Project their indicators onto grade 14 via
```
C7 E7 = product_{j=0..21,j!=14}(B_7-(21-2j)I),
C7= product_{j=0..21,j!=14}((-7)-(21-2j)).
```
All factors of C7 are nonzero in the same field. Modular elimination on all 456 rows gives rank 28, the rational upper bound from the degree-14 multiplicity. Increasing H order the pivot values are:
```
1,3,5,9,11,13,15,17,19,23,25,27,29,31,
33,35,37,39,41,43,45,47,49,51,53,55,65,67.
```
Thus the *counts of these 28 parent Hamilton values* suffice as individual linear probes to recover all seven-support modes at n8. Together with eight-site H indicators they certify the full joint rank 345. A linear bank with fewer than 28 parent probes cannot achieve that rank increase. No assertion about compression of exact tournament identities follows.

### Replay details

Canonicalization for both levels is the invariant refinement in transfer854: sort by outdegree, then iteratively refine each group by its lexicographically sorted vector of out-neighbor counts to current groups; minimize the numeric binary arc mask over all within-group permutations; sort reps numerically. For D, remove each vertex, renumber the others in their original order, canonicalize at seven sites. For A, append vertex 7 with each of 128 possible incident orientation words, canonicalize at eight sites. All rows carry repeated targets. For the modular calculation initialize v to the indicator column. For each j distinct from the target grade:
```
v_new[i]=sum(v[k] for k in flip_target[i])-(M-2*j)*v[i] mod p
```
Then use the finite row rule for W as above. Modular products in the pivot computation are exact integers below 10^12. The rank upper and lower bounds coincide over Q, so the result also gives real linear rank.

## Connections and next test

- [Three-representation short-gap sparsity](https://github.com/eliottcassidy2000/math/commit/9b2b0b0c3670cb6b769cf9bae5f3bddc718b9d28) keeps the same support at successive orders; the r=7 summand is exactly such a persistent mode.
- [Marked deletion parity views](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/metagraph_parity_views_20261203/ROYLE.md) separates converse parity from complement-support signs. The present even grade passes converse merging unchanged.
- [Hamiltonian path-cover Lah lift](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/hadamard-crypto183-hamiltonian-path-cover-lah-lift-stalk.md) retains path-cover information through random vertex extension. Here even a scalar Hamilton histogram on the parents exhausts the available grade-14 parent sector, but cannot span full-support n8 modes.
- [Gauss's two-shell Gram criterion](https://github.com/eliottcassidy2000/each-problem/commit/b3ff57830abd2c2220003cf1dedf375ac69aa913) similarly tests the actual operator rather than the spectrum by itself.

The next concrete experiment is the nonlinear joint histogram of H and the deletion-H multiset: can interaction functions recover further directions of the 682-dimensional blind sector? The self-similarity of the parent operators is exact; it is not a recursive read of every realized class or an absolute Chan–Pak theorem.

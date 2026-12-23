# Guarded flip leakage: all-characteristic incidence rank and exact Gram minors

Source: [S91 guarded flip leakage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session91_packing_golden_carriers_20261029/operators/GUARDED_FLIP_LEAKAGE.md). Let H be the constraint graph, L the feasible-to-forbidden boundary incidence, D=LL^T. S91 proves rank(D)=I(H)-2^b over the reals, with b bipartite-component count. The Gram can lose further rank modulo primes, whereas the incidence itself has this complete answer.

## Raw leakage rank over every field
Let c be the number of connected components of H, isolates included. Then over a field K,
```
nullity(L^T) = 2^b  if char K != 2,
                2^c  if char K = 2.
```
This holds also for nonzero field-valued named weights, using the same product-of-weights gauge as S91. Proof: S91's real argument first reduces the raw kernel to equations x_S+x_T=0 across exchange edges and x_S=0 at pins. These equations do not require positivity. On a connected constraint graph, every >=2-particle exchange component has a pin by the closest-pair exchange proof in the source. The empty state is unpinned, and the singleton component is H. Its sign equations have a one-dimensional solution iff H is bipartite in characteristic other than two, or always in characteristic two since plus equals minus. Disconnected H: every forbidden state adjacent to a feasible state has exactly one offending connected component. Its boundary equation acts solely along that factor with all other independent-set coordinates fixed. Therefore the intersection of the raw kernels across components is precisely the tensor product of individual kernels (choose bases adapted to each kernel; every nonkernel tensor coordinate is killed by at least one factor). This gives the product formula without a positive-semidefinite argument. It does NOT assert equality of raw and Gram rank in finite characteristic.

## Exact integer Gram minor enumeration
For unit weights keep the exchange graph J and pinned columns (parallel pins distinguished); an exchange edge column is e_u+e_v and a pin column is e_v. For any principal row set R, restrict L to those rows. Edges entirely outside vanish; edges crossing R become distinguished extra pins at the retained endpoint. Internal edges remain ordinary columns. Then
```
det D[R,R] = sum_F 4^u(F),
```
where F is a selection of exactly |R| of those literal edge/pin columns such that every connected component of its selected internal edges on R is either
* a tree with exactly one selected pin, or
* an odd unicyclic graph with no selected pin.
Here u(F) is the number of odd-unicyclic components. Isolated vertices count as one-vertex trees and must be pinned. The empty determinant is one.

Proof: Cauchy-Binet sums squares of full-size minors of the restricted incidence. In any connected component the selected columns must equal the number of its vertices, otherwise the block-diagonal matrix is singular. A connected graph on v vertices needs at least v-1 edges, so either exactly v-1 edges with one pin or exactly v edges with no pin. A tree-plus-pin determinant is +/-1 by repeatedly peeling leaves rooted at the pin. An unicyclic graph peels trees to its cycle, whose signless incidence determinant is zero for even length, +/-2 for odd length (two permutation terms). Multiplying across components and squaring proves the sum. Thus every principal Gram minor has a precise integer count with factor four for odd cycles, and its modular failure is cancellation or divisibility of these named selections, not loss of the raw incidence equations. At p=2 only pinned forests survive the determinant test.

For any field the rank of a symmetric matrix is the largest order of a nonzero principal minor: perform simultaneous row/column elimination using a nonzero diagonal pivot when present, otherwise a nonzero off-diagonal 2x2 principal pivot (diagonal zero gives determinant minus the square), and iterate on the symmetric Schur complement. Thus the forest/unicycle sum gives an exact Gram-rank criterion without assuming real positivity.

## Historical cross-index
The 11-state pentagonal golden operator has a genuine odd-prime Gram defect; S90 dyadic Fourier coordinate change remains invertible at odd primes; S85 signed-incidence parity obstruction distinguishes a raw kernel from its Gram. Our raw characteristic-two jump and pinned forest formula locate which loss is of which kind. The prior invariant spanning-tree cycle-type census is another exact determinant on actual sources, while the square-sum and pentagon geometries need their own metric guards. No quantum-model simulation or open packing proof is inferred.

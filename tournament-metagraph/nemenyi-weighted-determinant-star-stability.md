# Weighted Hamiltonian determinant gap: sharp order 1/n stability from marked stars

Archive S137 [weighted determinant stability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session137_overnight_proof_frontiers_20261102/discriminant/WEIGHTED_STABILITY.md) proves Δ≥β_n V with β_n~24/n² for n≥3. We improve the asymptotic order to 1/n, which is best possible up to an absolute constant, and retain the expected proper-cycle defect simultaneously.

For a real weighted tournament A (A_ij+A_ji=1, entries in [0,1]), put

    H = weighted Hamilton path sum,
    u=det(I+A), v=(-1)^n det A,
    Δ=H−u−|v|, V=Σ_{i<j} A_ij A_ji.

Let T be the independent-edge random deterministic tournament with probabilities A, and C_proper(T) count proper directed cycles. Then for every n≥3,

    Δ(A) >= E C_proper(T) + max_x Σ_{i≠x} A_xi A_ix
         >= E C_proper(T) + 2V/n.

More generally the maximum may range over any pairwise vertex-intersecting bank of unordered edges (a star or triangle, including subbanks). At order3 this recovers Δ≥V. Keep the archived stronger small-n coefficient where it beats 2/n; in particular beta4=3/4.

## Exact single-edge rounding identity

For ε=±1 define the signed margin F_ε=H−u+εv. Fix every edge except {i,j}, put A_ij=p,A_ji=1−p, and let R be the induced weighted remainder deleting i,j. H is affine in p: a Hamiltonian path never traverses both opposite orientations of the same unordered edge. In each determinant, the only terms containing both factors A_ij,A_ji are permutations using the 2-cycle (i,j); their coefficient is −u(R) in det(I+A) and −v(R) in the signed determinant v. Every other term is affine in p. Thus the exact interpolation difference is

    F_ε(A)−[(1−p)F_ε(A|p=0)+pF_ε(A|p=1)]
       = p(1−p)[u(R)−εv(R)].

For n≥3 the remainder is nonempty and u(R)>|v(R)| by the archive's skew determinant argument. Therefore the right side is nonnegative for every weighted remainder. If all remainder edges have already been rounded to deterministic values, the bracket is a positive integer and is at least1. This stronger observation is the key; averaging over deletion roots alone did not retain it.

## Round outside the marked star first

Fix any vertex x. Sequentially independently round every unordered edge not incident to x. Each application of the identity gives a nonnegative difference, so the initial F_ε is at least the expected value after those rounds. Now round the star edges in any order. For each such edge {x,i}, deleting x,i removes the *entire* as-yet-unrounded bank. Its remaining determinant bracket is a positive integer, giving a guaranteed extra A_xi A_ix in the inequality. Summing these differences telescopically yields

    F_ε(A) >= E F_ε(T)+Σ_{i≠x} A_xi A_ix.

The archived unweighted proper-cycle theorem gives F_ε(T)≥C_proper(T) for both signs. This argument uses interpolation of the actual signed margin, not the false equality of mean and deterministic determinant; each omitted positive correction is explicitly accounted for by the edge identity. Take the lesser sign margin, then maximize x. Sum of the star variances over all x is 2V, yielding the claimed bound. The same proof works for any intersecting edge bank, because deleting either tested edge removes all the other unrounded edges. For a triangle bank n=3, no outside rounding is needed.

## Order sharpness and quantitative deterministic rounding

Take the ordinal sum of m symmetric weighted two-vertex blocks (both internal arc weights1/2), plus a singleton when n is odd. All interblock arcs go forward. Then H=1, V=m/4, u=(3/4)^m. At even n, |v|=(1/4)^m, at odd n v=0. Thus Δ/V is asymptotic to 4/m~8/n. Any universal best coefficient multiplying V is at most (8+o(1))/n. Our coefficient 2/n is therefore of the optimal asymptotic order, a factor at most four from the explicit obstruction. We do not claim the exact best constant.

For unordered-entry rounding distance d=Σ min(A_ij,1−A_ij), d≤2V gives

    d <= n [Δ−E C_proper(T)] <= n Δ,

improving the archive's quadratic-order bound in n. This still does not by itself reconstruct a transitive tournament.

Three archive roots: S130 marked parity-sheet obstructions, S125 actual named vertex cofactor versus scalar determinant, S134 named crossing seams in induced growth. The current improvement exploits ordering of rounding so that the active remainder is physically integral before testing each marked edge. No general circuit lower bound, new determinant equality classification, or H-spectrum proof is claimed; global positivity and deterministic cycle defect are inherited from S137.

## Successor credit and stronger archived bound

The subsequent [S138 multistar stability theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/stability/MULTISTAR_STABILITY.md) already proves the star interpolation method and its exact k-center extension, giving ~4/n; S138 further proves 8/n+O(n^-2) and large-order exact optimality. Credit those stronger results. This S137 pass is a compact independent recovery of the one-star proof, not a newly unresolved asymptotic closure.

# Binary marked charges reduce the sharp subcubic modulus gate to roughly 3g sites

The [unit charge gate](https://github.com/eliottcassidy2000/math/blob/bf0da9292f02f2bfd9a73b3b0b230e92fcd846db/research/erdos600_forest_endpoint_modulus_gate_sharp_order_20261214.md) asks when A y=1 is soluble modulo a given integer on a forest. Let the target now be a freely chosen binary mark t in {0,1}^V, and ask for the exact nonzero gate g: A y=t is solvable mod m exactly when m divides g, and fails integrally. For every g≥2 and Δ≥2, the minimum order at maximum degree at most Δ is exactly

    2g + 2 ceil((g−1)/(Δ−1)) − 1.

A tree attains it with exactly g marked vertices; no realization can use fewer marks. In particular a path can realize every gate once binary targets are allowed, whereas the uniform target on paths allows only g=0,1. The subcubic minimum for g=7 is 19, versus 37 for the uniform target.

## A matching still exposes the full integral obstruction

Use a maximum matching and eliminate its covered vertices by their unimodular principal adjacency matrix, as in the cited proof. Each unmatched root u leaves an integer defect δ_u, and g is the gcd of these defects. Expanding δ_u along the nonbacktracking alternating tree, the root contributes t_u and the consecutive matched pairs contribute alternating signs −,+,−,+,… times *one* mark on their far endpoint (the row of the match used to solve its entry). An unmatched neighbor encountered along the expansion terminates the branch when its free variable is set to zero. The forest makes all contributing sites distinct.

Let P count reachable pairs with negative sign, and N pairs with positive sign. With d=Δ−1 we have P≤Δ+dN and N≤dP. For a positive defect of magnitude D≥2, one needs N≥D−1, hence P≥ceil((D−1)/d). For a negative defect of magnitude D, one needs P≥D, hence N≥max(0,ceil((D−Δ)/d)). In either case P+N≥D−1+ceil((D−1)/d): in the negative case use Δ=d+1 and D≥2. This proves the order bound from any nonzero defect, since D is at least its gcd g. A defect of absolute value at least g also requires at least g unit marks, by its signed expansion on distinct sites.

## Equality with a sparse marked alternating tree

Use one unmatched root, P=ceil((g−1)/d) negative pairs and N=g−1 positive pairs. Root the first negative pair at the unmatched vertex. Distribute the N positive pairs as children of the P negative pairs, between one and d at each (possible because P≤N≤dP). Use one positive child of each nonfinal negative pair to attach the next negative pair along a chain; let all other positive pairs terminate. Realize a parent connection to the near endpoint of each pair and connect children from its far endpoint. The resulting tree has maximum degree at most Δ. The indicated matching leaves only the root uncovered and hence is maximum. Mark the root and the far endpoint of every positive pair, leaving all other targets zero. Its single defect is 1+N=g. This attains simultaneously the order and mark lower bounds, with no torsion in the adjacency cokernel.

This is a sharp control result for nonuniform local charges. A constant charge has the special feature that it vanishes automatically under global balance; a binary mark generally does not. It can be used instead as a named score read, not silently discarded in the physical lift. This statement classifies the auxiliary marked forest gate and does not settle Erdős #600.

# Seven physical reads have an optimal dyadic observation budget

Source: [math Session 253, colored-core compiler lattices](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/integral/PROOF.md). Its seven named physical measurements achieve determinant magnitude 8 in ambient coordinates. No selection of physical addresses can improve the row lattice, even if the bank is allowed arbitrarily many rows.

Use the source coordinates (h,d,L,i,o,s,e). A physical evaluation at nonnegative integer (A,B) is the row
    (1, g(A)+g(B)−2, AB, A, B, A mod 2, B mod 2).
Here g is always odd by the [archived digit law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session252_fivefold_bridges_20261111/golden/PROOF.md). Therefore every permissible row lies in the index-eight lattice of rows with d coefficient even, i and s coefficients congruent, and o and e coefficients congruent modulo two. The source's named matrix E has determinant −8, so its rows generate exactly that lattice. In particular additional counts cannot distinguish any extra ambient residue classes at 2 through the same address family.

For the physically relevant *difference* lattice Δ of source states, the original seven reads have Smith factors (2,2,2,2,2,2,4) relative to a basis of Δ, as the source proves. Any larger bank factors by an integer matrix through those seven. Hence at fixed dyadic precision 2^k, k≥1, any bank leaves at least
    2^(6·min(1,k) + min(2,k))
states per fiber on Δ/2^kΔ, and the original bank attains that count. These are fibers of the affine integer hull, not a lower bound on the number of nonisomorphic realizable cores in a given fiber.

Subtract before reducing to recover exactly: take the count h and the six differences t_ab=(p_ab−h)/2, then retain one additional half-difference (t20−t30+t10−h)/2, which equals (d−h)/2. Replacing t20 by that extra half-difference gives an integral coordinate system on the physical affine hull: h and the retained five differences recover i,o,L and s,e by the source inverse, and the added quantity recovers d. For the difference lattice, store (h−1)/2 instead of raw h to make the full table unimodular. This is a concrete bit budget for changing numerical storage, not a claim of extra single-path-count observations.

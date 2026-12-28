# Moore57: exclude the collineation-only Gewirtz hyperoval carrier

2026-12-28. The [constituent screen](https://github.com/eliottcassidy2000/each-problem/commit/b86a0ae92017937a16e272c6cbdcff7b9195fac0), independently recovered by Hadamard, Euler, Lagrange and Ramanujan, rules out imprimitive common carriers and the primitive eight-point triple action but does not by itself exclude the 56-point Gewirtz rank-three action. Here is a second obstruction that does not require a character table.

## Sharp exhaustion becomes an integer incidence contradiction

For any two distinct second-sphere fibers P,Q of a hypothetical Moore57 graph, form the 56 named relative permutations
S_PQ = { identity } ∪ { A_PR A_RQ A_QP : R ≠ P,Q }.
The off-block exhaustion identity implies their sum as permutation matrices is J_56. They are pairwise distinct: duplicate permutations would give an entry at least two. In other words they form a sharply transitive set (not necessarily a subgroup) of the common matching group.

General lemma: let a group act on v objects and w points, preserving a w×v incidence matrix M of full row rank over Q, with all column sums k and all row sums r. If a sharply transitive set of v permutations of the objects exists, then w divides v. Indeed for each g write P_g for its action on objects and Q_g for its action on points, so M P_g=Q_g M. If ΣP_g=J_v then
(ΣQ_g)M=M J_v=r J_(w×v).
Since J_w M=k J_(w×v), full row rank gives ΣQ_g=(r/k)J_w=(v/w)J_w. This is an integer matrix, proving divisibility. No assumption that the sharp set is a group, or that Q_g is faithful.

Use the usual Gewirtz geometric model: one orbit of 56 hyperovals in PG(2,4), equivalently the 56 hexads avoiding a distinguished point in the Steiner system S(3,6,22). The 21 remaining points and 56 blocks have a 2-(21,6,4) incidence design. This follows directly from the Steiner property: each point lies on 21 total blocks, five through the distinguished point; each pair lies on five total blocks, one through the distinguished point. Thus M has row sum16, column sum6, and M M^T=12I+4J, strictly positive definite. (The standard Gewirtz model and orbit geometry are described in Dixon–Mortimer, *Permutation Groups*, §6.7; the [Gewirtz graph data](https://www.math.mun.ca/distanceregular/graphs/gewirtz.html) gives its 56-vertex rank-three spectrum.)

If all gauged matching permutations come from collineations of the 21-point plane preserving the chosen hyperoval orbit, the sharp set would satisfy ΣQ_g=(8/3)J_21, contradiction. This excludes every common collineation-only carrier on the standard 56 hyperovals, including the PSL(3,4) action and any extending collineations preserving that orbit. It applies regardless of simplicity, solvability, or the constituent dimensions 20 and 35.

## If a correlation extension is allowed: exact signed necessary condition

This is scoped to a carrier admitting a point/line action where a correlation sends the 6 hyperoval points to the 6 external lines of its image, and collineations preserve each type. PG(2,4) has no tangents to a hyperoval: all 15 secant lines contain 2 points, and the other 6 contain none. Let D be the 21×21 point–line incidence matrix. The external-line matrix is E=J_(21×56)−D^T M/2. For a sharp set, assign to a fixed point row its images as point rows under collineations (integer multiplicity vector α) or external-line rows under correlations (β). Let n_1=Σβ be the number of correlations in the sharp set. The sum of the resulting rows must be the constant 16. Full row rank of M gives
6 α − 3 D β = (16−n_1) 1,
so n_1≡1 (mod3), and the collineation count is also 1 (mod3). Thus a pure collineation set is impossible, and even correlation-inclusive sets pay a named mod-three charge.

If this duality type is a group character χ:G→{±1}, let S be the 57×57 symmetric zero-diagonal matrix with off-diagonal S_PQ=χ(A_PQ). For every P≠Q, the 55 relative two-step holonomies plus identity must include n_1 correlation-type elements. Hence
(S²)_PQ S_PQ =55−2n_1≡2 (mod3).
The diagonal is 56. Therefore S satisfies **(S−I)²=0 over F_3** and rank(S−I)≤28. This is a concrete signed seam necessary condition, not an exclusion of all correlations or a construction of a Moore graph. It depends on the stated geometric incidence action; no full primitive classification is assumed.

Three related archive roots: [Baer line orientation](https://github.com/eliottcassidy2000/each-problem/commit/99f9495c64d7662f42ae22f8f2d96a435c07e5e4), [named Smith gluing](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [local degree-57 rectangle energy](https://github.com/eliottcassidy2000/each-problem/commit/1c8f4b2bee9428e323d75fbd0a446809f2bf3ee3). The next problem is whether the duality-inclusive carrier passes the simultaneous sharp-set constraints, not just the spectral constituent test. No claim that Moore57 is impossible.

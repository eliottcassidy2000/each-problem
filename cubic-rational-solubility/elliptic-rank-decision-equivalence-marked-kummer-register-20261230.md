# Smooth plane cubic rational solubility and elliptic rank are recursively equivalent

This is an exact conditional/reduction statement for **ordinary terminating algorithms**, derived from classical 3-descent. It complements the [primitive-recursive singular bound and external-line compiler](https://github.com/eliottcassidy2000/each-problem/commit/7b13c4a13272b0367530355da4a4d4217cce5d14). It is not a newly solved rank problem or a claim that the ordinary equivalence upgrades automatically to primitive recursion.

Primary computational source: [Cremona–Fisher–O'Neil–Simon–Stoll, Explicit n-descent on elliptic curves III: Algorithms](https://arxiv.org/abs/1107.3516), especially the construction of a ternary cubic for each inverse pair of nontrivial 3-Selmer elements. See also their [Algebra](https://arxiv.org/abs/math/0606580) and [Geometry](https://arxiv.org/abs/math/0611606) papers and [Magma's explicit ThreeSelmerElement/ThreeDescent documentation](https://www.math.uzh.ch/sepp/magma-2.26.5-dm/html/text1513.htm). The standard finite algorithms, run with rigorous class group and local arithmetic, are the imported tools here; their total running times are not analyzed as primitive recursive in this note.

## Exact finite membership problem

For E/Q elliptic, write S=Sel_3(E), a finite F_3-vector space with dimension s. There is the exact sequence

    0 → E(Q)/3E(Q) → S → Sha(E)[3] → 0.

Let K be the literal image (Kummer subspace) of E(Q)/3E(Q) in S, not just its dimension. Set t=dim_F3 E(Q)[3], which is effectively computable (e.g. by division polynomial). For every nontrivial inverse pair {u,−u} in S, explicit 3-descent constructs a smooth plane cubic C_u and a 3-cover map to E. Its rational solubility is equivalent to u∈K; the inverse pair has the same answer (and the same cubic up to the change of covering map). Every class in S is represented this way because local solubility gives zero local obstruction to the degree-three plane embedding, hence zero global obstruction by Brauer–Hasse–Noether.

In particular, if b is the number of rationally soluble representatives in the (3^s−1)/2-element inverse-pair list, then by Mordell–Weil

    1+2b = |K| = 3^(rank(E(Q))+t).

Consequently a total decision algorithm for all smooth rational plane cubics computes rank(E) by exactly one decision per nontrivial inverse pair and integer logarithm of 1+2b, less t. In addition to the scalar rank it computes the entire marked Kummer membership register.

## Reverse direction, no Sha finiteness conjecture needed for the reduction

Suppose a total algorithm for rank(E(Q)) is given. For smooth projective plane cubic C/Q compute its Jacobian E and its 3-cover class from the rational hyperplane divisor D using the map P ↦ [3P−D] ∈ Pic^0(C)=E. Over an algebraic closure this is multiplication by 3 after choosing a flex basepoint (the flex divisor is 3 times its point). Such class recognition is part of the explicit descent algorithms cited above. If C is not everywhere locally soluble it is immediately negative, equivalently its cover class cannot be a Selmer class. Otherwise identify its class u in S.

Compute rank r and t as above. Exactly b=(3^(r+t)−1)/2 inverse pairs in the finite 3-descent list are soluble. Simultaneously enumerate primitive integer triples of height at most H for every listed cubic, for H=1,2,..., until precisely b distinct pairs have shown an actual rational point. If b=0 no search is necessary. The process terminates because there are exactly b positive pairs, each with a finite-height witness. The positive pairs discovered exhaust K apart from 0, and now decide u membership, counting 0 as positive. If desired, the same enumeration directly produces a witness for C on positive inputs.

Thus a rank algorithm would decide rational points on all smooth plane cubics, without a separate assumption of Sha finiteness; the rank algorithm itself is the unsolved input here. In one direction finite 3-descent plus a bounded list of oracle calls determines the rank; in the opposite direction the exact rank plus a dovetailed witness search identifies the marked Kummer subspace.

For a prescribed affine plane cubic of total degree 3, use its projective closure. The singular branch is unconditionally primitive-recursive by the preceding note. For a smooth closure, decide projective solubility from the rank-based procedure above, then find a point if soluble. The point identifies C with E. If rank positive there are infinitely many rational points, at most three on the given infinity line, so an affine point exists. If rank zero the rational torsion subgroup of E is computable (e.g. use a Weierstrass model and Nagell–Lutz); transport all its points to C and check the requested affine patch. Conversely any affine plane-cubic decision algorithm solves smooth projective cubics by the external-line compiler choosing an infinity line missing every rational point. Hence at the ordinary recursive level these three problems are equivalent:

1. Decide rational solubility for smooth projective plane cubics.
2. Compute the rank of every elliptic curve over Q.
3. Decide rational solubility for all exact-degree-three affine plane cubics.

## Primitive recursion and the information price

The reductions above are precise about what they cost. If the finite 3-descent compiler is independently shown primitive recursive in its input, a primitive-recursive plane cubic decision algorithm would compute rank primitive recursively (the list has (3^s−1)/2 members and counting is bounded). The reverse direction invokes unbounded witness search, so a primitive-recursive rank algorithm alone is not yet a primitive-recursive solution of these equations. To upgrade the reverse reduction one needs e.g. a primitive-recursive height cap for the soluble representatives in the descent list, or a primitive-recursive calculation of the **marked Kummer subspace K** rather than just rank.

As a purely finite information statement, consider a black box that tests whether a given projective line in F_3^s belongs to an unknown linear subspace K⊆F_3^s. If no extra restrictions on K are assumed, distinguishing K=0 from K of dimension one requires all (3^s−1)/2 line-membership queries in the worst case. Indeed the all-negative transcript is compatible with any unqueried one-dimensional subspace. The complete projective list is also sufficient. This lower bound is for the abstract membership oracle only, not for the number of cubic equations a clever arithmetic rank algorithm must actually solve: genuine Selmer groups and their pairings provide additional information.

This register perspective is the same distinction made in the archived [rank-saturating three-isogeny clocks](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/bsd_three_isogeny_cubic_residue_rank_saturation_20261210.md): even a known rank and an exact Selmer dimension do not identify the marked class whose rational lifting is in question. An effective global decoder for that marked class, with a uniform primitive-recursive budget, is a concrete target stronger than simply computing the scalar rank.

No unconditional decision of the smooth case or proof of BSD is claimed. Cubic rational solubility in larger numbers of variables is not covered by this equivalence.

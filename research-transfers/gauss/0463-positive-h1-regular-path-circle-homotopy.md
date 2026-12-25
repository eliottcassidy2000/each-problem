# Transfer 463 — regular GLMY H1-positive tournaments are homotopy-equivalent to a directed circle

Source [KPS S43f](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67204-L67225), HYP-299: β1·β3=0. The [complete H1 classification](https://github.com/eliottcassidy2000/each-problem/commit/a9b20db4adba39f8610b9ce26f4fbbc616b162d5) makes this accessible for actual GLMY regular paths, where consecutive repeats are normalized to zero but nonconsecutive repeats are permitted. This convention distinction is essential.

## Main theorem (regular GLMY, integral)
If a tournament has nonzero H1, then its integral path homology is Z in degrees 0 and 1 and zero in every higher degree. In particular HYP-299 holds for regular GLMY paths, and the same is true over every field. This is not a proof for the separate distinct-vertex convention.

By the classification T=R_q[B_0,…,B_(q−1)] with arbitrary nonempty internal tournaments; q=2m+1. The H1 classification applies to both conventions because a tournament has no allowed two-edge path with repeated endpoints (no reciprocal arcs).

Let π:T→R_q collapse each block and let s choose one representative per block. Both are digraph maps (arcs may map to equality). Let α be the rotation i→i+1, and f=sαπ. Crucial observation: for every site x in B_i there is an arc x→f(x) because the next block is an outneighbor. Thus id_T→f is a directed graph homotopy in one step. Also sπ→f pointwise for the same reason. Each map separately preserves arcs: within fibers the collapsed image is equality, and on distinct fibers rotation preserves the coarse arcs. The ordinary prism identity, with regular normalization, gives chain homotopies id~f~sπ. Since πs=id, π and s are inverse on path homology. No assumption of a source or sink inside any fiber is needed. This argument also applies to substitution into any quotient admitting a forward-moving automorphism with no fixed vertices (though the quotient's own homology may differ).

## Integral interval-cycle computation
For completeness the field theorem is Tang–Yau [Theorem 3.15](https://arxiv.org/html/2602.04140v2#S3.Thmtheorem15). Their infinite-interval resolution approach extends here to Z; details below.

Let X have integer sites and edges x→x+j for 1≤j≤m. Every finite-support chain lies in a finite interval. That interval contracts by the digraph maps x↦max(x,k) for successive k up to the right endpoint, each step pointwise equal or a forward arc. The regular prism gives integral acyclicity of the augmented complex.

Write R=Z[t,t^(-1)] acting by translation. At degree p, every allowed path has one initial site and a p-letter step word in [m]. Forbidden faces arise only by merging consecutive steps whose sum exceeds m. Their cancellation conditions are independent by initial site and remaining step word. Thus Ω_p(X) is R⊗L_p with L_p the integer kernel of a finite word-constraint matrix. L_p is free abelian; consequently Ω(X) is a free R-resolution of the trivial module Z=R/(t−1).

The quotient of X by q=2m+1 translations is the carousel. Each merged step is ≤2m<q, and the allowed words and forbidden-word equations at a named starting site are literally the same upstairs and downstairs, with the starting site now taken modulo q. Hence its regular path complex is Ω(X)⊗_R R/(t^q−1), including integrality of that identification. Compare the free resolution with 0→R --(t−1)→ R→Z→0. After tensoring, the two-term complex has kernel Z·(1+t+…+t^(q−1)) and cokernel Z, and no higher terms. This gives the integral circle homology. Over a field the same reasoning works without any assumption about base change in an arbitrary path complex.

## Separate distinct-vertex evidence
For the archived distinct-path convention, a digraph map can collapse two nonconsecutive vertices to the same label, so the regular prism cannot silently be used. We tested 400 random H1-positive carousel substitutions at orders 6,…,11, quotient orders 3,5,7,9 up to the actual order, 20 trials per size pair with random block sizes and random internal arcs. All H3 values were zero over F2. For verification without floating bases, form full deleted-face matrix D_p on all distinct allowed p-paths, and forbidden-row submatrix F_p. Then

β_p = |A_p| − rank D_p − rank D_(p+1) + rank F_(p+1).

Indeed rank ∂ on Ω_p is rank D_p−rank F_p and dim Ω_p=|A_p|−rank F_p. Enumerate paths recursively by unused sites and outgoing arcs, compute the ranks by exact XOR column elimination. This is finite evidence, not a proof of the distinct-vertex exclusion or all-characteristic integral vanishing.

Three archive lenses: [Sturmian partial-sum cover-time](https://github.com/eliottcassidy2000/math/commit/20704eb6db9d47890ca1865064d0c8ed5d336aed) motivates the literal cyclic lift; [real tight/loose dichotomy, fixed template failure](https://github.com/eliottcassidy2000/math/commit/cdac14b3bf853cc311954c72ccefcb9bec546eb4) warns against treating the two path conventions as interchangeable; [golden shadow memory correction](https://github.com/eliottcassidy2000/math/commit/c1e2ba433718c69f44d8b9aa54aa3839f26d1bb6) separates memory of internal steps from the circular coarse clock. Hardy's [positive-H1 deletion classification](https://github.com/eliottcassidy2000/each-problem/commit/fe468296bff80e06309854606a6d63c0ddcf6b1c) is consistent with the canonical carousel quotient; the present homotopy handles arbitrary internal blocks for regular paths.

This closes the positive-H1 half of higher homology in regular GLMY. It does not imply general H2=0 for zero-H1 tournaments, nor the good-deletion conjecture.

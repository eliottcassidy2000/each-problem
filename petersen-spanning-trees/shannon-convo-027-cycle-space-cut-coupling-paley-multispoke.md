# Conversation segment 27 — non-enumerative cut-preserving matching and Paley spokes

Read lines 10428–10730 in the user-authorized conversation corpus. The excerpt gives the Petersen support count 25|S| and an exhaustive cut-preserving matching for all 31 nonempty spoke subsets. It also discusses universal fixed-coordinate tournament charts. Here is an all-order analytic proof of the matching existence, including a generalization beyond Petersen. It is not yet a matching-free deterministic local surgery.

## 1. A nested exterior-space coupling theorem

For a real subspace U of R^E of dimension d, let u be a unit exterior volume vector of U. Define the probability on d-subsets A of E by P_U(A)=|<e_A,u>|^2. Let U⊂V, and take a unit decomposable exterior volume v of V∩U-perp. Then w=u∧v is a unit volume vector of V.

For any family F of d-subsets, denote by Up(F) the dim(V)-subsets containing at least one member of F. Decompose u=u_F+u_out by its coordinate basis. The wedge u_F∧v is supported entirely on Up(F) (a repeated coordinate wedges to zero). Thus

    P_V(outside Up(F)) = ||projection_outside(u_out∧v)||^2
                       ≤ ||u_out||^2 = 1-P_U(F).

The inequality holds because wedging with a unit decomposable vector is an orthogonal projection followed by an isometry on its nonzero domain. This proves the exact Hall inequality P_V(Up(F))≥P_U(F), directly, no probabilistic domination theorem needed.

For a connected graph with edge space R^E, choose U=cycle space ker incidence. Its volume coordinates are, up to a common absolute magnitude, ±1 on complements of spanning trees and zero otherwise. Proof: fix any spanning tree, use fundamental cycles with unit chord coordinates as an integer basis. Restriction to a set of dim U chords is nonsingular iff the complementary edges support no cycle, i.e. form a spanning tree, and then the new fundamental cycle basis has integral unimodular change of basis. Therefore P_U is uniform on tree complements.

## 2. Petersen without the 31 matching checks

Take the rail edge space (ten edges), contract the selected nonempty spoke set S in the two-rail graph, and call the graph Y_S. Its edges are precisely the rail edges; its spanning trees correspond to original trees whose spoke support is S. Contracting the spokes identifies vertices but preserves all cycles already carried on either rail. Hence U, the direct sum of the two rail cycle spaces, is contained in V=cycle space of Y_S.

U has dimension 2 and is spanned by the two disjoint constant signed rail vectors. Its distribution is uniform on 25 pairs consisting of one missing edge from each rail. V has dimension |S|+1 and uniform tree-complement law. The given exact complementary rail Green identity yields 25|S| trees. For completeness: fix one r∈S, contract only r, begin with two joined cycles and add the other |S|-1 spokes. The resistance matrix for those spokes is I+J, by (L_1^++L_2^+)|1-perp=I. The spanning-tree polynomial's coefficient of the product of all new edge weights is 25 det(I+J)=25|S| (principal-minor expansion of the determinant lemma). This coefficient counts trees containing all spokes, not merely trees of the augmented graph.

For any F of marked rail-cut pairs, the exterior inequality gives at least |S| |F| distinct tree complements containing some pair in F. Duplicate each pair |S| times, labelling duplicates by the distinguished spoke r. For an arbitrary set of codes, take its projection to pairs F; its size is at most |S| |F| and its neighbor set is unchanged. Hall's theorem gives the exact cut-preserving bijection. Consequently the 5^3*2^4 code has a non-enumerative existence proof. Every matched complement contains the marked two cuts; starting from their two rail trees and distinguished spoke, inserting the other spokes and removing the designated remaining cuts is possible: at each insertion its unique fundamental cycle must contain an edge not in the target tree, since the target is acyclic. Remove such an edge. This is direct surgery once the match is supplied; it does not choose the match locally.

## 3. All Paley conference rungs, parallel-spoke version

Let p≡1 mod4 be prime, c=(p−1)/4, and let G and its complement be the two Paley graphs on the common p-site set. Their degrees are (p−1)/2. On the zero-sum space L_G+L_Gbar=pI and L_G L_Gbar=p c I. Indeed for the quadratic character chi, the matrix Q_xy=chi(x-y) has Q1=0 and Q^2=pI−J (distinct rows have inner product −1 by the identity sum_z chi((z-a)(z-b))=−1 for a≠b; this follows by counting solutions to y^2=x(x−1), equivalently (2x−1−2y)(2x−1+2y)=1). The adjacency matrices are (J−I±Q)/2, so on 1-perp L=(pI∓Q)/2. It follows that L_G^++L_Gbar^+=I/c. By matrix-tree each rail tree count is τ=(pc)^((p−1)/2)/p: Q has trace zero and eigenvalues ±sqrt(p) in equal multiplicity.

Join the two rails by c distinguishable parallel spokes at every site. A spanning tree cannot include two parallel spokes at the same site. For nonempty fixed support S, |S|=k, contract one selected spoke and apply the same determinant lemma. Each of the k−1 relative incidence vectors has resistance Gram (I+J)/c, so the count with a specified choice of one spoke per site is τ² k/c^(k−1). Allowing all c^k choices yields **c τ² k**. Total number of spanning trees is c τ² p 2^(p−1). At p=5, c=1, τ=5, recovering Petersen 2000 exactly.

Now start with a pair of independent rail spanning trees instead of two cut edges. Their omitted edges define U's volume support, uniformly on τ² possibilities. Contract the k sites using one spoke per site; the larger cycle space V contains U as above. Each complement admits c^k distinct physical spoke choices. For any subset F of marked pairs of rail trees (equivalently their full omitted sets), the inequality guarantees at least c τ² k * |F|/τ² = c k |F| physical spanning trees containing one of those marked omitted sets. Hall matches codes consisting of distinguished site r∈S, one c-valued tag, and the two rail trees to all physical spanning trees with that support, preserving **every initially omitted rail edge**. Insertion surgery then works as in Petersen. Over all S the code is a site, p−1 binary choices, c-valued tag, and two rail tree choices.

The Green cancellation is real arithmetic structure, not just the numerical equality at 5. The parallel multiplicity c precisely neutralizes the resistance scale; without parallel copies the unweighted fixed-support count is τ²k/c^(k−1), not τ²k. The proof extends to any connected complementary regular rail pair satisfying the same scalar inverse identity, with integral c.

## 4. Tournament fixed charts

The excerpt's proposed n choose 2 minus log_2(n!) encoding is a rigorous lower bound, not an automatic coordinate scheme. If a fixed-coordinate chart includes a representative of the transitive tournament while pinning a directed Hamilton spine, every further fixed chord must point forward, because that tournament has a unique Hamilton ordering. Thus a universal fixed chart is equivalent to a fixed ordered DAG (containing the spine) that embeds as a spanning directed subgraph in EVERY tournament. If the DAG fixes f arcs, the expected number of valid permutations in the uniform random tournament is n! 2^(-f). Universality requires at least one in every board, hence f≤log_2 n!. In fact strict inequality for n≥3 with a pinned spine: for the transitive tournament exactly one valid permutation exists; while equality would require exactly one for every tournament, and a cyclic tournament on 3 sites padded by transitive joins has at least 3 Hamilton paths but not automatically all embeddings; more safely, use reversal fixed-arc constraint: equality would mean n! is a power of two, impossible for n≥3. Consequently rounding gives free bits at least ceil(binomial(n,2)-log_2(n!)). Nonlinear coding via arbitrary isomorphism representatives has a different observation cost. The table in the excerpt is finite evidence, not an asymptotically optimal fixed-chart construction.

## Links and boundaries
- [Two-coordinate Smith seam](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9): the named cycle subspace is stronger than a scalar spectrum.
- [Archive exterior-power ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342): exterior projection charges exactly the retained coordinates.
- [Archive single cyclic seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0): local seam cycles must stay literal through quotient.
- [Archive finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md): counting and coordinate-preserving matching are distinct.
- [Peer Moore matching carrier](https://github.com/eliottcassidy2000/each-problem/commit/4dc33920b6b22efc9e4ce783154600fbc29679d7): named incidence carries integral constraints; not a transfer to Moore57.

Unconditional matching existence and counting for all prime Paley conference rungs. The uniform matching-free local choice and fixed-chart optimum remain open. No global Collatz, Fermat cutoff, Moore57, or unrestricted Chan–Pak claim.

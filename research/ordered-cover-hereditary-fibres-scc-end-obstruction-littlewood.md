# Hereditary ordered-cover fibres: SCC permutation obstruction and exact common-end tariff

**Source and target.** [KPS S9 close-out](https://github.com/eliottcassidy2000/math/commit/a3d1edcbabe4a068bcd3cac396f774c3b2034f12) and [THM-4864 proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/reversal_cube_mod4_anchor_20261104/PROOF.md) ask whether hereditary profile equality forces a common end for nontransitive children at order >=6. It does not. This note explains the exact 64/64 and 320/3360 archival observations, and gives an all-order sharp structural replacement. It concerns HEREDITARY PROFILE equality, not full two-port response equality.

## The fibre factorization

For a named tournament T and S subset of its vertices let F_k(T[S]) count ordered k-slot covers by directed paths with empty slots allowed. Equivalently use all nonempty ordered-cover counts, related by the triangular binomial change of basis (choose the occupied slots). Let the SCC partition of T be B_1,...,B_r. The quotient is a transitive total order. Every path traverses the SCCs in that order; within each old SCC it occupies one interval, possibly empty. Conversely any ordered slot covers on each S intersect B_i glue slotwise as all cross arcs point forward. Thus

    F_k(T[S]) = product_i F_k(T[S intersect B_i]).

This holds exactly over the integers, all k, all subsets, irrespective of the SCC order. In particular permuting the SCCs retains the complete hereditary profile.

More strongly, **the labelled SCC partition is itself recoverable from just the triple Hamilton counts**, which are 3 on a cyclic triple and 1 on a transitive triple. Form the hypergraph of cyclic triples. Its connected components (isolated names included) equal the SCCs: a vertex outside a cyclic triple has uniform incidence to that triple, unless it forms a cyclic triple with two of its vertices. For a vertex outside a hypergraph component, that uniformity propagates across overlapping triangles. It follows that two different components have uniform incidence, and the quotient has no cyclic triple, so is transitive. Each nontrivial component is strongly connected as a union of strong triangles meeting in vertices. This proves the assertion.

Consequently **two labelled tournaments have identical hereditary ordered-cover profiles iff they have the same labelled SCC partition and identical restricted hereditary profiles on each component**. Forward direction follows from triples and restriction; reverse from the product. Every fibre is exactly the Cartesian product of the component fibres TIMES an unconstrained r! total-order register. There is no hidden interaction across SCCs. This provides a constructive reduction to the strongly connected sector, rather than treating the loss of endpoints as a mysterious exception.

## Exact common-end statistics

A source/sink in T is precisely a singleton component at the first/last position. Suppose r>=2 SCCs, s singleton components. Sample the source and target SCC orders independently uniformly, with arbitrary interiors from matching component fibres. For a specified singleton the chance of being an end in both orders is 4/r^2. A specified pair of singletons occupies both ends in both orders with probability 4/[r^2(r-1)^2]. No triple can all be ends. Therefore

    P(no common end)=1-4s/r^2+4*binom(s,2)/[r^2(r-1)^2].

Writing q=(r-s)(r-s-1)/[r(r-1)] for one order having no end, the joint probability of **both orders having an end but none in common** is

    1-4s/r^2+4*binom(s,2)/[r^2(r-1)^2]-2q+q^2.

Condition on both having ends by dividing by (1-q)^2 when nonzero. For a fixed source end set of e names, the exact number of target SCC orders with no common end and at least one end is

    [(r-e)(r-e-1) - (r-s)(r-s-1)] (r-2)!.

The formula is independent of absolute SCC sizes and interior complexity. If s=1 and both source/target have ends, there is necessarily a common end. If s>=2 and r>=3, the displayed probability determines the obstruction; r=s=3 still forces a common end, whereas r=3,s=2 allows disjoint singleton ends. For r>=4 and s>=2 disjoint ends with both nonempty are possible (select separate singleton endpoints, choose any remaining permitted end; if all singleton choose disjoint pairs).

## Sharp counterexample to the open common-end question

For EVERY n>=5 choose any strongly connected tournament B of order n-2 (orient a Hamilton cycle, complete remaining arcs arbitrarily), and name two singletons x,y. Take

    T = x -> y -> B,     U = y -> x -> B

where joins mean all arcs forward. Both are nontransitive, all hereditary ordered-cover coordinates coincide exactly by permutation factorization, but the end sets are {x} and {y}; no common end. This is the right obstruction already at order five, extends to every larger order, and is legal even under original-module XOR (reverse the two-name module {x,y}). In contrast any nontransitive four-vertex tournament with an end has SCC pattern (3,1), so the same cyclic triples fix the singleton, which must remain an end.

For n5 the bad pairs have one C3 and two singleton components. For each of ten cyclic support triples choose either of its two cyclic orientations independently in both tournaments. Among three-component orders, exactly eight ordered pairs have disjoint nonempty singleton end sets: two orders for each given singleton alone, and both directions of the comparison. This gives 10*4*8=320, precisely the historical count. All other nontransitive end-bearing configurations have one singleton and hence cannot fail. It is therefore NOT a sporadic parity exception.

## Controls and links

Literal subset Hamilton DP and ordered-slot convolution on every named board n<=5 checked 168,146 factor identities. The number of hereditary fibres at n=1..5 was 1,1,2,11,208; the fibre key and (labelled SCC partition, per-component restricted profile) key were bijective. Separate enumeration of nontransitive end-bearing comparisons gives 64 pairs, zero failures at n4; 3360 pairs, 320 failures at n5. The result is not based on these finite ranges.

Reuses S189 shared-name quartic obstruction (order distance information can be recovered even though hereditary profiles discard position), S194 rooted merge arborescence, and S195 strong-module ancestor flow. In the same way S232's coupled R5/C3 quotient and S253/S254's observer-dependent jets distinguish a retained profile from its forgotten coordinate, here the forgotten coordinate is literally the SCC permutation. The next proof obligation is to read that order via physical anchored queries when THM-4864's common-end hypothesis fails. Neither this construction nor the count proves a collision of full two-port F_T: the common-end argument is only sufficient, not necessary for separation.

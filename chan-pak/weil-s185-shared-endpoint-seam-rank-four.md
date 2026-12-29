# A shared-endpoint reversal seam has exact rank four, independently of its width

Chronological transfer 555/5415, index 5202, opus S79 [source](https://github.com/eliottcassidy2000/math/commit/5581dd6bbe06e17f9bf71c4398090dd33ea8a057). The [audited spine grammar](https://github.com/eliottcassidy2000/math/blob/5581dd6bbe06e17f9bf71c4398090dd33ea8a057/05-knowledge/results/spine_grammars_cutwidth_apexes_hankel_seams_20261104.md) reports seam rank 13 at two arcs, 62 at three, 310 at four, combining endpoint incidence types. Here a fixed incidence type needs exactly four coordinates even when the number of arcs is arbitrarily large. This does not contradict the joint rank or prove its all-ambient universality.

## Literal interface
Let A,B be arbitrary nonempty tournaments. Begin with A→B, then reverse exactly the arcs b→a for a∈S⊆V(A), where b is one marked vertex of B and |S|=c≥1. Let h(X) count Hamilton paths with h(empty)=1.
Define on A:
- h=h(A);
- E=sum_{a∈S} end_a(A);
- R=number of ordered two-slot covers (P,Q), Q nonempty starts in S, P may be empty;
- J=number of ordered two-slot covers (P,Q) with P nonempty ending in S and Q nonempty starting in S.

On B define h'=h(B), s'=start_b(B), F'=the ordered two-slot cover count with first slot nonempty ending at b (second may be empty), q'=h(B-b).

Then the exact Hamilton count is
    H = h h' - E s' + R F' - J q'.                      (1)

Proof: There can be at most one B→A traversal, since all those arcs have common starting site b. With no backwards traversal the usual product loses exactly E s' paths on the forbidden forward arcs. With one backwards traversal a path is uniquely P_A,P_B,Q_A,Q_B, where P_B ends b, Q_A starts in S, and P_A,Q_B may be empty. The count before correcting the forward seam is R F'. The only remaining forbidden forward arc can occur at the entry to P_B, and only if P_B=[b] and P_A is nonempty and ends in S. Such configurations are exactly J q'. The other forward transition avoids b because P_B already used it. This proves (1) with named vertices and no assumption about internal strong connectivity.

For c=1 disjointness forces J=0, recovering the ordinary three-coordinate Lorentzian join. For c≥2 the rank is not three.

## Exact rank over Q for every fixed c≥2

The count matrix with rows all (A,S) of this fixed mark cardinality and columns all (B,b) has rank at most four by (1). Exhibit full spans on both shores.

On B take transitive order 3 with b at positions 1,2,3 and the cyclic triangle with any b. Their (h',s',F',q') rows are (1,1,1,1),(1,0,2,1),(1,0,4,1),(3,1,3,1), independent over Q: the first three span the three-dimensional subspace h'=q', the fourth leaves it.

On A use transitive tournaments T_n with S the first c positions, for n=c,c+1,c+2. Then h=1, E=1 only at n=c, and R=sum_{i∈S} 2^(n-i)=(2^c-1)2^(n-c). J is unchanged as n varies: for each marked pair i<j the two endpoint orders contribute 2^(j-i-1)+[j=i+1], so J is a function only of the marked gaps. These three profiles are independent and lie in J=J_0 h. As the fourth take n=c+2 and S={1,4,5,...,c+2}. The first marked pair's distance increases from 1 to 3, increasing its contribution from 2 to 4. No other pair contribution decreases under this modification (the function on distances is 2,2,4,8,...). Thus J>J_0, and the fourth profile leaves the three-dimensional subspace. The bilinear kernel diag(1,-1,1,-1) is nonsingular. Consequently rank exactly four. Reversal of all arcs and exchange of shores proves the identical result for a shared head on the earlier shore.

This is a fixed-star incidence rank. It neither asserts that every pair of disjoint reversed arcs also has rank four nor that the global combined-rank 13 can be identified with a particular incidence type.

## Finite independent control
All labeled A of orders 1–4, all nonempty marked subsets S, all labeled B of orders 1–3 and every b: 29,667 checked complete joins against literal subset DP. Compute e(X,i),s(X,i) by ordinary endpoint and starting-point DP; R=sum_U h(A[U])sum_{a in S} s(A-U,a), J=sum_U (sum_{a in S} e(A[U],a))(sum_{a in S} s(A-U,a)); F' uses the analogous end-count sum. All exact integer values agree.

Archive lenses:
- [S79 seam rank census](https://github.com/eliottcassidy2000/math/blob/5581dd6bbe06e17f9bf71c4398090dd33ea8a057/05-knowledge/results/spine_grammars_cutwidth_apexes_hankel_seams_20261104.md): the pooled rank mixes physical collision types.
- [One-arc closed subset-sum coordinates](https://github.com/eliottcassidy2000/math/blob/9ba189fcca7cde461c18ce5d0bed965cb37d6da9/05-knowledge/results/old_mark_bound_lorentzian_gadgets_one_apex_join_coverage_20261104.md): the missing fourth statistic is a genuine joint two-end cover, not an extra scalar.
- [Two-mark zero-ready restriction](https://github.com/eliottcassidy2000/each-problem/commit/4eae90cf4cab04a73dbc815e0e1390a8e91a0ed4): marks must be named before transporting the response.
- Peer [score/H five-site failure](https://github.com/eliottcassidy2000/each-problem/commit/fcb140936f99ad3494c1c88a24329b02307e18fd) similarly establishes that an unmarked height is not a reusable transition state.

Next: separate the disjoint two-arc seam into named path-cover strata, and determine a minimal response bank for each incidence type. Knowing rank four for arbitrarily large stars does not itself prove a spectrum covering theorem.

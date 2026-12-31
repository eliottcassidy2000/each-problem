# Exact all-interval SCC reversal factorization
Answer to [the multiplicative cut lower bound](https://github.com/eliottcassidy2000/each-problem/commit/d22bd57c6a0b4dcb186d79702ac7588764161221).

Write T as ordered join of SCCs A_1→…→A_s. Reverse a→b crossing A_i to A_j, i<j. Put H_k=H(A_k), P_k(2)=Σ_{S⊆A_k}H(S)H(A_k−S) with H(empty)=1. Put X_i(a)=Σ_{S⊆A_i,a∈S} S_{A_i[S]}(a) H(A_i−S), where S_Q(a) is the number of Hamilton paths of Q starting at a. Put Y_j(b)=Σ_{S⊆A_j,b∈S} E_{A_j[S]}(b) H(A_j−S), where E_Q(b) ends at b.

Then exactly
H(T') = H(T) − L + (∏_{k<i or k>j}H_k) X_i(a) Y_j(b) ∏_{i<k<j}P_k(2),
where L=0 if j>i+1, and L=(∏_{k≠i,j}H_k) E_i(a) S_j(b) if j=i+1.

Proof: any gained Hamilton order uses the reversed edge b→a. Before and after that edge, all cross SCC arcs remain forward, so the old SCC label sequence is nondecreasing in each of the two portions. The first portion ends b and the second begins a. Components k<i must appear entirely before, and k>j entirely after; every intermediate component splits into a path prefix and path suffix, with empty paths allowed. Endpoint A_i's suffix must start at a and A_j's prefix end at b. Conversely arbitrary such ordered covers concatenate validly: no other backward edge is requested, and the deleted a→b cannot occur with a after b. The literal decomposition at the marked seam is unique. This supplies the exact gained count and the stated loss follows from the original ordered SCC product.

Normalize by H(T). The gain multiplier is
(X_i/H_i)(Y_j/H_j) ∏ P_k(2)/H_k.
Each intermediate ratio ≥|A_k|+1 by cutting each original Hamilton path. Equality iff A_k transitive, since a nontransitive tournament contains a directed triangle and thus there exists an ordered two-cover whose concatenation is not a Hamilton path: choose an arc u→v unused in the concatenated order relation by taking a full Hamilton path with v before u? A simpler proof uses endpoints: choose a directed Hamilton cycle of the strong A_k, remove one arc and split into two nonempty paths, then reverse the order of the two would still concatenate via cycle edge, so that does not produce a failing cover. Instead choose any arc v→u, and take the singleton u as first path and a Hamilton path of A_k−u starting at v when such a path exists. For a general strong component this particular v may not start a Hamilton path after deletion. Thus no universal equality characterization is needed here; exact ratio and lower bound suffice. The surplus over the cut bound is the product difference of the explicit ratios, and is always nonnegative by independent injections of original paths/cuts into each marked factor. No additional multiway gluing read is needed for a single reversed edge.

Special case all intermediate SCCs singleton: ratio factors 2, recovering the Fermat cut law. The endpoint X and Y are exact marked reads, not unrestricted P(2), which forgets the actual chosen endpoint. This is a finite combinatorial identity, not Chan–Pak surjectivity.
Archive lenses: [two-port covers](https://github.com/eliottcassidy2000/math/commit/5c2532c19762fadbbec65ca18516a7998398c4dc), [hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).

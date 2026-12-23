# March 6 opus S23: the endpoint forest behind every transfer coefficient

[Historical S23](https://github.com/eliottcassidy2000/math/commit/71579fb5f562b99036e0cb2111ca4b4cff644d82) found the n=5 second coefficient and asked whether the finite patterns had an all-order interpretation. Use the squarefree formula [from S22](archive-mar06-opus-s22-even-transfer-resolvent.md): M_ij(r)=[x_V]u_i u_j/(1−r²h²) for i≠j, u=(I−XS)⁻¹Xw and h=wᵀu.

For each allowed exponent 2k, first choose vertex-disjoint ordered paths starting at i and j, weighted by each edge's skew entry and the last vertex's w. Singletons are valid. Cover the remainder with 2k disjoint nonempty unoriented paths, each having an odd number of vertices. A singleton v has weight w_v²; all longer paths have weight twice their traversal product times the w weights of both endpoints. Multiply all weights and the resulting unordered cover count by (2k)!. This is [x_V]u_i u_j h^(2k): reversing a path in h changes its weight by (−1)^(edge length). Paths of odd edge length cancel in pairs, and even edge length keeps its traversal sign. No analogous cancellation is compulsory in the two designated paths.

In particular at odd n, top possible exponent n−3 has exactly one spare vertex a. It must go on one of the designated paths; a free component can't take just one extra vertex. This proves

    [r^(n−3)] M_ij(r)
       = (n−3)! w_i w_j Σ_(a≠i,j) (S_ia+S_ja) w_a ∏_(v≠i,j,a) w_v².

At w=1,n=5 this is the reported 2Σ(S_ia+S_ja). At even n, the next coefficient down from n−2 has two spare vertices: a free three-vertex path, two marked edges with distinct added vertices, or a marked two-edge path. They are distinct support types, and each is computable without changing the endpoint labels.

The factorial divides every allowed coefficient before specialization, but there is an extra caution: the greater divisibility observed on some charts can be caused by cancellation among the weighted supports, not just their count. [The signed forest trace](archive-mar06-s25f-signed-forest-trace.md) has an unmarked analogue; [the rooted determinant receiver](archive-mar06-opus-s20-pointed-determinant-receiver.md) keeps two endpoint labels; and [the named Paley profile test](archive-mar06-opus-s12-packing-orbit-divisibility.md) shows a different source of a divisibility budget. Like the peer's ordered hexad lifting, the two marked traversals cannot be reconstructed from a multiset of unmarked lengths alone.

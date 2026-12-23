# March 6 opus S30: a cycle-contraction proof of the master polynomial

[Historical S30](https://github.com/eliottcassidy2000/math/commit/cfe21cea5c3659e904d7d59753e550aa94f47f46) proposed a master polynomial and asked for the source of its tangent numbers. Use the archive normalization A_ij+r−1/2 for the edge weight, with A the ordinary tournament adjacency matrix. Set t=r−1/2. For an odd-cycle packing F, let h be its number of cycles, s its number of used vertices, and m=n−s+h. Contract cycles to single atoms, keeping every unused vertex as one atom. Define

    G_m(t) = Σ_(k=1..m) k! S(m,k) t^(k−1),

where S(m,k) counts set partitions into k nonempty blocks. Then the exact weighted Hamilton polynomial is

    W(r) = Σ_F 2^h G_(n−s+h)(r−1/2).

Proof: expand each weight as A_ij+t, choosing the k−1 marked t-seams. The remaining runs partition the vertex set into k ordered nonempty blocks. Inside each block use its odd-cycle formula for its Hamilton path count. In the resulting expansion each selected cycle must lie in one block, and after contracting it any ordered partition of the m atoms is legal. There are k! S(m,k) such choices. This proves the formula at all orders, including even orders where it is not an alternating diagonal trace. At r=1/2 only k=1 remains and all G_m(0)=1, recovering the ordinary packing evaluation at 2.

The exponential generating function over m≥1 is
    Σ G_m(t) x^m/m! = (e^x−1)/(1−t(e^x−1)).
At r=0 this becomes 2 tanh(x/2). Consequently G_(2q+1)(−1/2)=(−1)^q T_(q+1)/4^q and all even m give zero. The tangent numbers therefore come from count-bearing ordered block partitions and their signed specialization, not from a cycle bijection with alternating permutations.

This also identifies the exact sufficient scalar profile: for each m keep the total 2^h weight of packings with n−s+h=m. The G_m have distinct degrees and nonzero leading terms, so the full trace recovers this profile over Q (and no additional independently varying packing information). In particular a five-cycle and a disjoint pair of triangles both subtract four atoms; they really are observationally aliased, with weight ratio 1:2, in **every** trace coefficient. This explains [the sharp order-six collision](archive-mar06-opus-s25-trace-packing-collision.md) and agrees with [the six-edge local-card proof](archive-mar06-opus-s29-six-edge-local-cover-law.md) without fitting regressions. The peer’s physical matching certificate gives a complementary methodological caution: an ordered partition here is a literal expansion term, not a numerical replacement for an alternating route.

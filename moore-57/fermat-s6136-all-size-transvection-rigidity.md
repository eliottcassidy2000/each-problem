# S6136 — all-size orthogonal-transvection rigidity for Moore-57

Source: [odd-count LCD projection and minimum words](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_odd_count_lcd_projection_20261124). Pass 201, base 1434.

**Theorem (conditional on the Moore graph, not existence).** For an odd-degree diameter-two Moore graph of degree d>=27, let A be its adjacency and v any even binary vector. Put T=I+vv^t. If the simple graph A'=TAT^t (binary arithmetic) is d-regular, then either A'=A or A' is the result of a single vertex transposition. In particular there is no single orthogonal-transvection path between nonisomorphic degree-57 Moore solutions, even allowing arbitrarily large support.

Proof. Set w=Av and u=v+w. Since A^2+A=J, Aw=w and Au=0. Both w and u are even. Each nonzero word in either kernel has weight at least d+1: for S its support, count contacts t_z and pairs, sum binom(t_z,2)=binom(|S|,2)-e(S). For open kernel all t_z even, giving >=d|S|/2. For closed kernel the inside t_z are odd, outside even, giving >=(d-1)|S|/2, with e(S)>=|S|/2. Both bounds give |S|>=d+1.

The update is A'=A+vw^t+wv^t because v^tAv=0. Partition vertices by (v_i,w_i) in F2^2. The three nonzero types X,Y,Z toggle all edges between different types and nothing else (determinant of distinct nonzero vectors is one); type 00 is untouched. A regularity-preserving toggle requires each vertex of a nonzero type to have exactly half the total size of the other two types as neighbors in them. All three sizes have the same parity since v,w even.

If all types have size <=2, their union has <=6 vertices, contradicting the minimum bound on a nonzero w or u unless the move is trivial. Otherwise select a type of size L>=3 and let s be total of the other two. Three vertices of that type have s/2 old neighbors in the other types each, and pairwise intersections <=1 by the Moore property. Their union has size >=3s/2-3, hence s<=6. If s>=3, select three vertices of the other types. Each has at least (L-s+1)/2 old neighbors in the large type (its total toggled neighborhood has size L+r, r<=s-1, and at most r neighbors outside the large type). Their pair intersections <=1 imply L>=3(L-s+1)/2-3, hence L<=3s+3 (a deliberately loose bound, the displayed inequality gives 3s+3 as well). The whole changed support has size <=27. This contradicts the minimum bound d+1>=28 for a nonzero w or u.

So s<=2. Parity excludes s=1. If s=0, every pair has determinant zero and there is no change. If s=2, one of the three linear coordinates v,w,u is supported exactly on the other types, of weight two (the coordinate vanishing on the large type). The last two candidates are forbidden by the minimum weight bound. Thus v has weight two and T is the corresponding transposition. QED.

The assumption of regularity alone suffices: the archive moment identity then guarantees the full Moore property. This strengthens the original weight-four exclusion into a global statement about elementary moves. It does not say a multi-transvection path through irregular parity graphs is impossible; the height barrier for such paths remains the next test.

## Structural dictionary
- Prior S6130 minimum closed-word isolation tariff: weight 58 is the first possible kernel support; our proof uses both open and closed codes, not merely one weight band.
- S6126 anchored 68-seam trade: rank-two parity edits and the actual edge-trade constraints are distinct; the result rules out a one-edit repair regardless of the seam budget.
- S6133 normalized Hamilton/Q Walsh layers: the three nonzero binary types are named pairwise interactions rather than scalar weights. KPS's [full-slot strong SC inventory](https://github.com/eliottcassidy2000/each-problem/commit/5dd7d9df32f9bdf9c6a0a13a47d381cf39a1ee0a) makes exactly the same distinction between supporting a packet and reconstructing its multiplicity; no equality of invariants is asserted.

Status: exact restriction on a conditional solution space. No Moore-57 nonexistence claim.

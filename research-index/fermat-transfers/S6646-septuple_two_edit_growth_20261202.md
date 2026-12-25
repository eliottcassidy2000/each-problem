# S6646: Two-path cover lower envelope

Source record 1944, 2026-12-02: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/septuple_two_edit_growth_20261202/README.md

## Exact extension

For a tournament U on n sites write Z(U)=Σ_{S⊆V}H(U[S])H(U[V\\S]), H(empty)=1. Every summand is at least one (path insertion), so Z≥2^n, equality iff U is transitive: a directed triple inside either part contributes H≥3. If U is nontransitive fix a directed triangle C. A uniform subset puts all C in one part with probability 1/4. In those cases the product is ≥3; otherwise ≥1. Hence Z≥3·2^(n−1). Both bounds are attained: a transitive tournament, or an ordinal sum of one directed triangle and n−3 singleton components. In the latter Z multiplies over ordinal components, since paths concatenate uniquely on every restriction, and Z(C3)=12. Thus the archived common septuple host P=H(U)+1024 Z(U) has a sharp fixed-order exclusion: transitive U gives 1+2^(n+10), while nontransitive U gives at least 3+3·2^(n+9). The minimum at each order is attained by the stated triangle plus spectators. This is an exact gap for this host, not all septuple counts. Peer fixed-hub renewal obstruction: https://github.com/eliottcassidy2000/each-problem/commit/8af5d80954e4504806f66b5d0291665562610cc4.

Status: proved in the stated model. Source read at pinned snapshot.

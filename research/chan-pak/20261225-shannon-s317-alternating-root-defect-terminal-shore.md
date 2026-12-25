# S317 — Alternating path convolution with a defective root port

Source: [KPS S10, THM-016 and the OCF gap](https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db). This is a new extension to non-tournament ports, not a solution of Chan–Pak or a claim that the old even/odd split alone establishes OCF.

## Exact local defect law

Let W=V∪{v}, with disjoint labels. On V, let T be any weighted tournament (T_ij+T_ji=1, diagonal 0), and allow arbitrary two directed weights incident to v. Let H(S), F_i(S), G_i(S) denote total, starting-at-i, and ending-at-i Hamilton path weights, with H(empty)=1. Put b_i=T_vi+T_iv−1. For every S⊆V,

G_v(S∪{v}) − Σ_{R⊆S} (−1)^|R| H(S\R) F_v(R∪{v}) = Σ_{i∈S} b_i G_i(S).

Proof: the R=empty term is H(S). Expand all other first steps v→i and apply the archived Claim B on the honest interior S, reindexed as Σ_{Q containing i} (−1)^(|Q|+1) H(S\Q)F_i(Q)=G_i(S). Thus the alternating convolution equals H(S)−Σ_i T_vi G_i(S) =Σ_i (1−T_vi)G_i(S). Subtraction from G_v=Σ_i T_iv G_i(S) proves the identity. The empty case holds separately. In particular, the entire dependence on the root pair defects is linear, although the observation is built from Hamiltonian paths.

More generally, in the squarefree ring R[x_i]/(x_i²), with X=diag(x_i), T_ii=0, B=T+Tᵀ−(J−I), let F(x),G(x) be the starting and ending path vectors, H=1+1ᵀG. Then

G(x)+H(x)F(−x)=(I+XT)^−1 X B G(x).

Indeed F(−x)=−(I+XT)^−1 X1; G=X1+XTᵀG=X1H−XTG+XBG since XG=0. The inverse is finite by nilpotence. This expands into signed, vertex-disjoint prefix paths, a *named* defective pair, and an ending path; all repeated labels are killed by the squarefree ring. This keeps the defect carrier, not just total mass. In the single-root case prefixes before the defective edge vanish at coordinate v because they would reuse v or would need a defect elsewhere; the displayed local formula follows.

## Sharp deletion threshold (unweighted missing-only root edges)

Assume interior V is an ordinary tournament, and every pair at v has one directed arc or none. Let M={i:b_i=−1}. A nonempty card S gives a negative residual precisely when its terminal strongly connected component meets M. This uses the fact that all Hamilton paths of a tournament follow its linearly ordered SCCs, and every vertex in a terminal component can end a Hamilton path: use a Hamilton cycle in the strong component (or singleton), and glue the preceding component paths by the uniform cross directions.

Write the SCCs of V in forward order C₁,...,C_r. If M is nonempty, let j be the largest index meeting M. The minimum interior deletion count exposing a nonzero residual is exactly |C_{j+1}|+...+|C_r|. Necessity: any surviving vertex in a later component must be traversed after every surviving vertex of M, so cannot end at a missing pair. Sufficiency: delete exactly all later vertices, and retain every vertex in C_j. The minimum deletion *set* is unique, even if several missing labels share C_j. In particular the full-board observer sees every nonempty missing bank on a strong interior; on a nonstrong interior it can miss an arbitrarily large hidden bank. A pair card {i,v} reads b_i exactly. With both double and missing arcs present the sign argument no longer applies, though the linear identity still holds.

## Computational check

51,000 rooted cards from 800 random boards of orders 2–9, each with a tournament interior and arbitrary 0/1 root arc weights, checked by endpoint subset DP; zero residual mismatches, 145 full boards with a nonempty defect bank and canceled/hidden residual (these include signed cancellation). Replay: for each mask S, F_i(S)=Σ_{j≠i}T_ij F_j(S−i), G_i(S)=Σ_{j≠i}T_ji G_j(S−i), singleton initial value 1, H=sum G and H(empty)=1. Evaluate the two sides for every subset containing root. The analytic identity does not rely on the random checks.

## Cross-indexed lenses

- [Cayley gate / rational rapidity chart](https://github.com/eliottcassidy2000/math/commit/8116d71fde0779d5c2d518fffce9bd4d7fd02e78): a finite nilpotent inverse gives an exact rational transport chart without treating a scalar read as an injective encoding.
- [Spread and diameter screening](https://github.com/eliottcassidy2000/math/commit/da4a76debb5b387fcfac61b29c9d2bcacc2a5999): organize deletions by an order boundary instead of enumerating each subset. Here the boundary is the latest defective SCC.
- [Pair-straddle atom reduction](https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a): separate the named defective pair from its completed paths; the pair criterion is exact here but that does not transfer the GMC radical closure.
- [Gauss's marked Delannoy register](https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51) and peer's [two-measure refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798185904337559): component counts and named physical witnesses are different registers. Here the terminal component is the essential mark.

Chan–Pak application direction: a partially specified extension may have a zero alternating defect on the whole stock but still contain missing contacts. Testing the terminal-shore card rather than every possible card detects a nonnegative missing-contact obstruction. This is a port diagnostic, not yet a completion of prescribed Hamilton-path counts.

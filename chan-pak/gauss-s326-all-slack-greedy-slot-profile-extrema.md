# S326: simultaneous greedy extrema for the entire base-four carry fibre

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session326_exact_source_profiles_20261114/SLOT_CARRY_INVERSE.md) gives the exact nonnegative packing polynomial relaxation at fixed order n, H, Q(2), and total slack t. It proves a full coordinate order at slack one. We prove **simultaneous maximal and minimal ordered path-cover profiles at arbitrary slack**, without enumerating carry vectors.

With the source notation write the bounded greedy base-four coins as a_0,…,a_r. Each split at level j≥1 removes one 4^j coin and creates four 4^(j−1) coins, so any allowed profile is obtained by t splits. Counts u_j obey u_j≥0, u_j≤a_j+4u_(j+1), Σu_j=t. The corresponding polynomial is
Q(z)=Q_base(z)−2 z^δ (z²−4) Σ_(j≥1)u_j z^(2j−2).
Here Q_base corresponds to greedy coins before splitting, and δ=1 or 2 is order parity. These are relaxed profiles; arbitrary coefficients need not arise from tournaments.

## 1. A forest order on split vectors

Think of coin splitting as choosing ancestor-closed internal nodes from a forest of complete 4-ary trees: each initial coin of denomination 4^j has j internal levels (height j). A split node at height j creates four available child splits at height j−1 when j≥2. Choosing t nodes means performing t splits.

Define tail counts H_k(u)=Σ_(j≥k)u_j. Two deterministic policies:
- low-first: choose a currently available split node of minimum height;
- high-first: choose one of maximum height.
For any t with a feasible split sequence, both can perform t splits; exhausting all available nodes would mean the entire finite split forest was used.

**Claim:** for every feasible vector u and threshold k,
H_k(low-first)≤H_k(u)≤H_k(high-first).
For high-first, all nodes at heights ≥k are exhausted before any below k, since every ancestor of a high node is high. Consequently H_k(high-first)=min(t, Σ_(j≥k) a_j (4^(j−k+1)−1)/3), the maximum possible.

For the low-first inequality, induct on the maximum forest height r. The base r=1 is trivial. The threshold k=1 always has tail t. Fix k≥2 and separate nodes of height ≥k (high) from lower nodes. The high subforest is itself a complete typed forest of height at most r−k+1, after relabeling height k as 1; the childless high nodes are those of original height exactly k. For a fixed number H of high selections, the inductive claim says low-first on this truncated subforest minimizes the number of selections above k and hence maximizes the count u_k(H) at height exactly k. For k=r this conclusion follows from the base case.

The available lower nodes consist of initial roots below k, whose total possible capacity is A_low=Σ_(j<k) a_j(4^j−1)/3, plus four full subtrees of height k−1 created by each height-k split. No other high split directly creates any lower node. Thus any history with H high splits has length at most
H + A_low + 4 (4^(k−1)−1)/3 · u_k(H).
The low-first history attains exactly this capacity after performing H high splits and exhausting all newly available lower subtrees: its sequence of high selections is low-first on the high subforest, and it always drains lower nodes before selecting another high one. Therefore whenever any history reaches length t with H high selections, the low-first history reaches length t with at most H high selections. This gives the desired minimum for threshold k and completes the induction. The claim is independent of tie choices because the argument uses only counts of available nodes by height.

## 2. Simultaneous extrema for all higher ordered slot coordinates

For every nondecreasing per-height weight w_j,
Σ_j w_j u_j = w_1 t+Σ_(k≥2)(w_k−w_(k−1))H_k(u).
Thus low-first minimizes and high-first maximizes each such weighted cost simultaneously. In particular for every real z>2 the polynomial penalty is minimized by low-first, maximized by high-first. This gives the sharp entire higher-slot extrema in the relaxation (not separately optimized at each z).

More strongly, write Q_low−Q_u exactly as
2 z^δ (z²−4)(z²−1) Σ_(k≥2)[H_k(u)−H_k(low)] z^(2k−4).
The bracket coefficients are nonnegative. Similarly Q_u−Q_high has the same structure with nonnegative tail differences. Factoring z(z−1)(z−2), the remaining polynomial g(z) has nonnegative coefficients, since z^(δ−1), (z+1) and (z+2) do. For the ordered nonempty m-cover coefficient F_m=Δ^m Q(0), the difference of these polynomials is
(m)_3 Δ^(m−3)g(3) for m≥3,
obtained by cancelling binomial factors in the finite difference; for m=1,2 the difference is zero. Thus every F_m is simultaneously maximized by low-first and minimized by high-first. The signs are strict for 3≤m≤degree of the nonzero polynomial difference, and zero outside it. This extends the source's first-slack comparison: the entire relaxed fibre may have intermediate incomparable profiles, but it always has a unique pair of universal extremal coefficient vectors (multiplicities of actual tournaments still unknown).

A physical strong triangle lower bound c_r≥τ can be included without changing the theorem: reserve τ initial top coins from being split (if τ>a_r the relaxation is impossible), and apply the same split forest to the remaining coins. No split creates a new top coin; hence this is exactly the c_r inequality and the reserved coins only contribute a fixed polynomial term. Other physical cycle-pack constraints are not implied by this reservation.

## Controls and connections
Direct comparison over small random base-four coin banks with r≤4, t≤24 and feasible split vectors checked 33,019 threshold tail counts, all agreeing with the greedy extrema. The forest proof covers arbitrary t and r.

- [S128 integer feedback order](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S128.md) distinguishes a scalar norm from a full ordered representation.
- [S228 recursive target depth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S228.md): the full cost frontier is generated by typed recursion rather than a fixed-depth fit.
- [S276 carry overlap hierarchy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S276.md): chronological carry order can determine which next symbols remain legal.
- [Heraclitus's sorted odd-run allocation](https://github.com/eliottcassidy2000/each-problem/commit/4aa1c3646bd5d3465505453e2ec0e15d7b329a3d) greedily retains independent decreasing marginal charges. Here the charges have a *precedence forest* and the threshold-sum lemma proves both greedy endpoints in spite of it. These are relaxed profile extrema, not proof that either extremum is physically realized or that Chan–Pak holds.

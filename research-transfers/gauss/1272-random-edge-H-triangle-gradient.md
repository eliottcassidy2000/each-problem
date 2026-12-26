# Transfer 1272 — typical Hamilton edge gradient aligns with triangle gradient

[Kind-Pasteur S20cz](https://github.com/eliottcassidy2000/math/commit/4897d9ec01377c39b5e9a18db5de312a366641a2) inventories edge labels: score changes, H steps, c3, and region. Here is an all-large-order quantitative coupling, not a deterministic monotonicity law.

For a uniformly random labelled tournament T and a designated named arc e, write T' for its flip, C=c3(T')−c3(T), h=n!/2^(n−1), and Y=(H(T')−H(T))/h. Then
```
Y = 8 C/[n(n−1)] + E,   E E² = O(n^-4).
(n^(3/2)Y, C/sqrt(n/2)) converges to (4sqrt(2) G, G),
```
where G is standard Gaussian. In particular the triangle and Hamilton signs agree except on an O(n^-1/3) fraction of random flips (count any zero as exceptional). This is a random physical-edge result; known finite inversions do not contradict it.

Proof. Orient e=u→v before reversal. Using c3=C(n,3)−Σ binom(d_i,2), C=d_u−d_v−1. The common arc contributes the 1, other selected contacts are independent fair signs, so C has the difference-of-two-Bin(n−2,1/2) distribution (also centered Bin(2n−4,1/2)). It has variance (n−2)/2 and sup atom O(n^-1/2).

Use the exact even-path Walsh expansion of normalized H=P_T(2)/Z_n(2) (Hadamard's all-degree contraction). For one 2-edge path its coefficient, with signs read along that path, is 2/(n)_2. The sum of such signs is −(‖s‖²−n(n−1))/2, where s_i=2d_i−(n−1). Therefore flipping e changes the degree-two term by 8C/(n)_2, since Δ‖s‖²=−8C. For the remaining even path forests (k>=4 edges, r paths), coefficient magnitude 2^r/(n)_k; support count (n)_(k+r) C(k/2−1,r−1)/(2^r r!). The fraction containing e is exactly k/M, M=binom(n,2), by vertex permutation invariance on supports. Flipping e negates just those Walsh monomials. Their L² total after flip is thus 4 Σ_(k>=4) (k/M) times the original degree-k energy. The standard factorial forest bound gives Σ_(k>=4) k energy_k=O(n^-2): for k<=n/2 use (n)_(k+r)/(n)_k²<=2^k n^(r−k), r<=k/2, and bound the remaining composition factor exponentially in k; for k>n/2 (n)_k>=(n/e)^k yields a superpolynomial tail. Hence E E²=O(n^-4). Slutsky plus the ordinary binomial CLT prove the joint Gaussian statement. If |C|>n^(1/6), disagreement requires |E|>=const n^(1/6−2); Chebyshev gives O(n^-1/3). The atom bound gives O(n^(1/6−1/2))=O(n^-1/3) for the complementary event.

For score-preserving flips C=0 exactly; this statement is an unconditional random-edge bound and does not claim to determine the smaller neutral-edge fluctuation distribution. All count notions refer to a named physical flip, not uniform graph edges after isomorphism.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/eed33a4930f71916dc1246896df76a5b21e2b410 — kps-2026-07-07-S60: HYP-4847 intersection ledger part 2 (2/7-LOO: k=13 n*=37 reproduces klein independently, k=12 LOO<=13, k<=11 no bite) + composite coverage table + session log + memory
- https://github.com/eliottcassidy2000/math/commit/c1f706f8739e36dec0b8cd549559683f541e0810 — kind-pasteur-2026-07-20-S128c117: THM-1525 -- outside GMC(4) counterexample VERIFIED exactly (with the ambiguous '4 real Gaussians' reading pinned: independent W's make every Q-moment vanish by charge, so W_j = conj(Z_j) is forced); IMPROVED from 6 terms to FOUR, P4 = (1+Z)(conj(Z) - |Z1|^2), verified to m=9; MECHANISM identified -- E[P^m] = sum (-1)^i C(m,i)^2 (m-i)! mu_i and mu_i = i! gives C(m,i)^2(m-i)!i! = m!C(m,i), so the vanishing is the alternating binomial sum; n=4 FORCED since the triangular system pins mu_i = i! uniquely (Y must be Exp(1); one real Gaussian squared gives (2i-1)!! != i!); TUNABLE POLE family E[Q exp(tP_a)] = t/(1-at); we did NOT have this (backlog: OPEN, unclaimed) and my own quadratic hits are WITHDRAWN as a too-shallow m<=3 sieve + HYP-8360 + 5 scripts + session log
- https://github.com/eliottcassidy2000/math/commit/7ca14b2757060ade811985d30b6dfc33a55562ef — oracle-2026-06-01-S520o: arc-flips are dependent (recursive sub-ranking tree/tiling); LRC walk = 1-param sweep (HYP-2000)

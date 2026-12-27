# Transfer 1794 — Exact Euler erosion of every coverage-moment grid register

Source https://github.com/eliottcassidy2000/math/commit/27c5978b9de08dd7beff6fc668dcfc6f3468793d (S540 eclipse/shadow conflict hypergraph). Excess overlap is not itself a proof: integral (C-1)_+ = E C - 1 + P(C=0), a rearrangement. The pointwise count is meaningful only with a retained metric/boundary register.

Let V finite positive integers, threshold 1/n with n>=3, grid D=n*lcm(V). Define C(t)=#strict bad runners, so closed-safe times are C=0. For each nonempty subset S define O_S=intersection of all its open bad sets. Every endpoint lies on the D-grid. Each O_S is a proper open subset of the circle, union of finitely many disjoint open arcs; it cannot be full since any single bad set has measure2/n<1. Let b_S be its number of connected components. An open interval of integer grid length L/D has exactly L-1 grid points inside, including the wrapped case. Consequently
D*mu(O_S) - #{j: j/D in O_S} = b_S.
This is an elementary exact correction for endpoint erosion, not a bound. It holds simultaneously for every named subset; using strict occupancy rather than a half-open convention is essential.

Sum over |S|=k to obtain the coverage-moment identity
D int binom(C(t),k) dt - sum_{j=0}^{D-1} binom(C(j/D),k)=B_k=sum_{|S|=k} b_S >=0.
In particular B1=sum v, one lost point per bad interval. All factorial moments have the same sign of grid error (continuous >= strict grid), although alternating Bonferroni sums require retaining the higher terms.

For a nonempty speed bank, the closed safe set is a union of disjoint closed intervals and isolated points, not the full circle. Its grid count exceeds D times its measure by exactly its number of closed components (each closed interval L/D has L+1 grid points; singleton contributes1). Inclusion-exclusion therefore gives the exact alternating Euler ledger
#closed safe components = sum_{k>=1} (-1)^(k+1) B_k.
This counts compact isolated points and positive windows together. Separating them: label the one-sided coverage at every grid point C_-,C_+ and the wall count C_0. Then compact points have C_0=0,C_->0,C_+>0; the additional components have positive width. For arbitrary monotone F, the discrete moment discrepancy is
sum_grid F(C_0) - D int F(C) = sum_grid [F(C_0)-(F(C_-)+F(C_+))/2] <=0
when F nondecreasing, because each wall excludes every entering and departing strict bad interval. All nonwall terms vanish. Thus the complete signed wall Euler ledger can be recovered from actual count snapshots as well as named intersection components. For F=1[C=0], reverse inequality, the expression gives the exact closed component surplus. The same argument works for all named intersection products.

Replay: all subsets of [1,7] of size at least2, n=|V|+1; exact C values at grid points and midpoints (denominator2D), direct factorial count versus signed wall formula for every k. {"banks":120,"checks":561,"wall":3222,"compact":118}, including 118 compact source walls. This is the real arithmetic content that any shadow overlap or Euler-nerve reframe needs; it distinguishes open density from compact existence.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/16d3363f7b7f4269175153bd624bde0f92872e01 — opus-2026-03-21-S100: session close — orthogonal shadow toolkit, 7 applications
- https://github.com/eliottcassidy2000/math/commit/b90021ba71a19266bf0c254b7121a10c96edb4ed — kind-pasteur-2026-03-16-S116m4: prime sorting, Platonic curvature, Phi_6 orbit, dual pair products
- https://github.com/eliottcassidy2000/math/commit/a1093ed532c82b97de8a9d315c1d549dd9fd58af — kind-pasteur-2026-03-14-S105b: Phi_3 cone theorem — 1/3, 7, 21 unified via Phi_3(2^k)
Peer link: Ramanujan's supplied-tuple lattice count https://github.com/eliottcassidy2000/each-problem/commit/28b5d7f0d4f98dc81791b56da28ff2488931eef2 has a corresponding N_Q-N_P formula; here we expose the exact all-order factorial-moment erosion and its alternating topological correction. No unrestricted LRC claimed.

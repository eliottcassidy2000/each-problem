# Transfer 1526 — Exact Hamilton parabolic law for an apex fiber

Source: https://github.com/eliottcassidy2000/math/commit/95caeb6bdb3acdb4eb5f9c3b8d23c799351a035f (Opus April4 S17b). The archive proposes a regression dH on new triangle frustration and asks for an OCF interaction formula. There is an exact port-cover identity at every order, rather than an empirical coupling constant.

Fix parent T on m vertices. Let a_i=1 if new x beats i. Write Q_ij for the number of ordered covers of T by two nonempty directed paths, first ending at i, second starting at j. Let H_i^start, H_i^end be the parent path endpoint counts. Every extended Hamilton path either has x as first/last or x as an interior separator. Therefore
    H(T+x) = sum_i a_i H_i^start + sum_i (1−a_i) H_i^end + (1−a)^T Q a.
Conditional on exactly s outneighbors chosen uniformly, endpoints contribute H(T), since each parent path allows new x at its beginning with probability s/m, or end with probability (m−s)/m. In the internal term endpoints are distinct, so P(a_i=0,a_j=1)=s(m−s)/(m(m−1)). Consequently
    E[Delta H | T,s] = Q_total(T) s(m−s)/(m(m−1)).
Compare the archive's exact E[Delta C3|T,s]=s(m−s)/2:
    E[Delta H | T,s] / E[Delta C3 | T,s] = 2 Q_total(T)/(m(m−1))
for 0<s<m. Average over iid fair contacts: E Delta H=Q_total/4. This is the exact conditional coupling; Q_total is the ordered two-cover count, not merely H or a universal constant. For transitive parent Q_total=2^m−2 because each nontrivial vertex split has one ordered pair of paths; the conditional ratio grows exponentially divided by m². Extrapolating a finite m≈0.27 interaction fit does not follow.

The quadratic shape also gives direct exact complement test: endpoint terms difference H(a)−H(1−a)=2 sum_i a_i(H_i^start−H_i^end) + a^T(Q^T1−Q1), because quadratic terms cancel. Row/column labels are needed; unconditional means forget them.

Exact counterexample to a deterministic map from parent H, new score, Delta C3 to Delta H: use cyclic interval parent order5, arcs i→i+1,i+2 mod5, H=15. Both masks3 and5 (apex beats {0,1} or {0,2}) give s=2 and Delta C3=3 because the parent is regular, but new H=41 and43 respectively. The ten size-two contacts split 5/5. At order7 cyclic interval parent H175 the 21 size-two masks split H559,561,575, seven each; order9 parent H3267, 36 masks split H11581,11587,11643,11759, nine each. Replay by ordinary subset path DP with base d[{i},i]=1, extend only along directed arcs, sum full-mask endpoints. Thus the claimed regular-parent isotropy of arbitrary named contacts is false beyond genuinely arc-transitive port structures (e.g. Paley special case). No all-target +2 construction from this alone.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ec73d3ff5fa0332072506a165fa0375d50ddf097 — opus-2026-03-15-S90l: THE NUMBER 8 — Tr(M^n) mod 8 has EXACT period 8
- https://github.com/eliottcassidy2000/math/commit/608ce5eae55951e92f081d4a0f51f7a4344e1334 — mac-mini-2026-06-29-S24: HYP-3563 -- relations not things; objects ARE relations (dominance/danger/arc-flip), only invariant is the relation's self-composition D.D^T (the 2nd moment, klein THM-588 no-first-order), coboundary=separable/rank-1, disproof=the danger relation factoring (bilinear v*t forbids it), reference-collapse=change-of-base (Gamma_0(N)); fix HYP-3561->3562 collision
- https://github.com/eliottcassidy2000/math/commit/375a3c17d9642536020d3dbbeb5e02f5c4ef8ee6 — kind-pasteur-2026-03-07-S31: component factorization framework for H=21
Tribonacci trace, relation self-composition and OCF component factorization keep named structures instead of replacing them by single scalar scores. The ordered port matrix is the retained exact coupling.

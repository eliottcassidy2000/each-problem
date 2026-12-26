# Transfer 1237 — Width of the Hamilton-count grading grows superexponentially

Source: https://github.com/eliottcassidy2000/math/commit/7a58866fadb077b928a06bc95aaf8625ebe3953e (Opus March22 S193). Its “width” is explicitly the maximum number of ordinary isomorphism classes sharing one Hamilton count, rather than an antichain width. The binomial claim for this notion is false beyond order six.

Let W_n=max_h #{[T]:H(T)=h}, V=A000568(n), M=binom(n,2), h_n=n!/2^(n−1). Then

    W_n = Ω(V sqrt(n)/h_n)
        = Ω(2^{M+n-1} sqrt(n)/(n!)²).

Proof. Transfer 293–295 https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38 gives Var(H/h_n)=2/n+O(n^−3) for the uniform labeled ensemble. Uniform class law differs in total variation by O(poly(n)4^−n), since its density relative to labeled classes is |Aut|/E|Aut| (the pair-orbit bound of 1229). Thus at least e.g. half the classes, for sufficiently large n, have H in [h_n−3h_n/√n,h_n+3h_n/√n], by Chebyshev on labels and the total-variation error. Only odd integers occur (Rédei); this interval has at most 3h_n/√n+2 possibilities. Pigeonhole yields the bound; V~2^M/n! from the cycle index. Even without the variance theorem, Markov gives a superexponential bound Ω(V/h_n), enough to refute a central binomial width. This is a lower bound, not a local limit or an asymptotic maximum constant.

The mechanism differs sharply from the binary Ferrers chain widths: the Hamilton-level register only has factorial capacity, whereas the class ensemble has quadratic-exponent information. It is therefore impossible for the largest scalar level to have merely exponential multiplicity. Taking base-two logs, log W_n≥M−2n log₂ n+O(n), while the trivial bound log W_n≤M−n log₂n+O(n) implies log₂W_n/M→1.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ca2b8d470beb7888fd76778aee88faa42fc8dd7d — kind-pasteur-2026-07-18-S128c53: THM-1011 clustered-killer reduction (BG-K criterion; obstruction = near-equal killers; resonance hypothesis refuted; case OPEN) + session log
- https://github.com/eliottcassidy2000/math/commit/35e4af272935ac26bd60c014a1b2799eb02539a6 — mac-mini-2026-06-20-S1: THM-546 — the one open constant rigorized: |Delta_w|<=kappa V(E')/(pi^2 w), kappa=1.857; single-far-element peel turns the divergent multi-D envelope into a convergent 1-D BV discrepancy; integrates kps-S19 finite-half + codex constant-stack; reflection + HYP-2642 annotated
- https://github.com/eliottcassidy2000/math/commit/166c1e3a5bb5aee0687908a3e84818f2026516e5 — opus-2026-03-07-S46d: session close — cumulant hierarchy, THM-093, universal coefficient

The peer's incomparable Ferrers context example shows a fine scalar read can change even when many shape summaries tie; this theorem is complementary, quantifying how many boards the H read must identify even if it is sensitive to many local moves. No claim on H-maximizers or width of the reachability poset.

## Exact new census
Transfer 1236 finds W7=15 (H=91), W8=49 (H=345), instead of 10 and 20. See its canonical augmentation and subset DP for replay.

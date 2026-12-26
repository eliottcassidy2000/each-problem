# Transfer 1577 — tournament EKR star conjecture fails at the first nontrivial cyclic pentagon

Source: https://github.com/eliottcassidy2000/math/commit/3a06468e9fff6366a2cc367dd68bc6d95d57b805 (Oracle May 17 S1).
The archive proposes omega(Omega(T)) = max_v star_size(v), an Erdős–Ko–Rado type assertion for all directed odd-cycle occurrences. It already fails at n=5.

Take the cyclic interval tournament on Z/5 with steps 1,2. It has exactly five directed triangles, by regularity (each vertex has score 2 so the number is binom(5,3)-5 binom(2,2)=5). It also has exactly two directed Hamilton cycles: starting at zero and choosing a sequence of five increments from {1,2}, their integer sum must be 5 or 10 to return mod 5, so all steps are 1 or all steps are 2. These are the only possible odd-cycle lengths. Thus Omega is K7: every pair of odd cycles intersects because each needs at least 3 of the 5 sites. But vertex transitivity gives exactly three directed triangles through each vertex and two 5-cycles, so every star has size 5. Hence omega=7>5. The clique of all cycles has empty common intersection. The distinction is not a failure of cycle multiplicity or a claw-free issue: the conflict graph is complete, real-rooted at P(z)=1+7z, and has the strongest possible pairwise intersection.

This gives arbitrarily large counterexamples by adjoining transitive ordinals or source/sink singletons (no crossing cycles), and also taking ordinal sums of independent copies: the largest clique remains size7 while maximum site-star remains5. A universal Helly property therefore cannot support the proposed TRRT proof. For the five-vertex cyclic founder the exact EKR ratio is 7/5; its cycle-space rank or score alone would not capture this gap. Both 7 and 5 here refer to distinct geometric objects and neither is a claim that H=7: H=P(2)=15.

The other archive fugacity extraction is exact in degree<=2. In arbitrary degree a clean parity residual is
 P(2)-3P(1)-P(-1)+3 = sum_{j>=3} [2^j-3-(-1)^j] alpha_j,
 with all coefficients positive. In particular the first term is 6alpha3, then 12alpha4. Equality at degree<=2 is iff there is no third disjoint odd cycle. This gives a certificate from three evaluations independent of real-rootedness, and supports the strong-pack work without claiming a general extremal result.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/574f839fc173fc7a7baaaa608e0a544d5c4ba88e — mac-mini-2026-06-09-S1: Erdos 592 — tree-grid ladder with R(2,2)=5 exact, shift-graph uniqueness, no-pattern-witness theorem, graded-Schur reformulation (THM-453, T768, HYP-2344..2346, MISTAKE-066/067)
- https://github.com/eliottcassidy2000/math/commit/794568c236755af1ee899a307337c61f524f8710 — kind-pasteur-2026-07-16-S128c35: THM-932 generic certification law (200/200 exact) + THM-930/929 finalized + session log
- https://github.com/eliottcassidy2000/math/commit/86812454afd77da03285bdb0d0bd7dd3d5bb6b03 — opus-2026-03-21-S118: session close — the tau bridge

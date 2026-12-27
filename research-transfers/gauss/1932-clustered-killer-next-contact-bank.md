# Transfer 1932 — finite next-contact bank for clustered killers above an AP core

Source https://github.com/eliottcassidy2000/math/commit/60366681dc79b2490ad0bfa3745f524eabc36bee (Codex S568 / clock triage), with Riemann's exact Farey-roof question https://github.com/eliottcassidy2000/each-problem/commit/595b8c2a67e6c48ca59a4ae7c739e7624b685711.

Let core {1,...,m}, q=m+1≥4, add r≥1 extra distinct speeds v in [K,C K], K≥m, C≥1, with 2r<q. Fix λ>m r(q−2)/[q(q−2r)], and K>qλ. Then exact optimum of the full bank can be read from O(q binom(m+r,2)(Cqλ+1)) rational pair-sum points, independent of absolute K. This is a bound on literal next contacts, not just candidate denominators.

1. Uniform lower roof: at t0=1/q every core phase has distance≥1/q. On I=(t0−λ/(mK),t0+λ/(mK)) all are strictly above α=1/q−λ/K. Each extra has bad arc mean β=2α and interval discrepancy ≤β(1−β)/v, since its centered periodic integral has that range. As β≤2/q≤1/2, total bad length≤(2r/q)|I|+r(2/q)(1−2/q)/K, strictly <|I| by choice of λ. Avoid equality points to get a strict witness >α. This improves the naive requirement to scan O(K) points before finding the roof band.

2. Localization: if core clearance≥1/q−ε>0, the q distinct phases 0,t,...,mt have every cyclic gap ≥1/q−ε (differences are core speeds). Sorting the q points starting at zero gives the jth point in [j/q−jε,j/q+(q−j)ε]. The point t mod1 is one of them, so all times with clearance above α lie in the q−1 named intervals around j/q, each of width qλ/K, clipped to [0,1]. No assumption about coprimality needed; after localization one may discard any empty cap by exact residues.

3. Maximal clearance of a multi-speed bank is attained at a pair-sum time a/D, D=v_i+v_j, as increasing and decreasing active branches meet (or all phases are 1/2). All D≤2 CK. Each named cap contains at most floor(D qλ/K)+1≤floor(2Cqλ)+1 such numerators. Test only these using integer floor/ceil to generate the exact numerator range, then integer residues. Since the maximum >α, every maximum is inside the caps. This gives the asserted exact bank without a search outside the localized roofs.

The same argument is adaptive: any already-certified clearance L>0 (not necessarily the uniform guarantee) replaces α and sets ε=1/q−L, shrinking the number to at most (q−1) binom(m+r,2)(floor(2CK q ε)+1). This makes a first-roof rejection lead to a small next-contact bank at high K rather than another full orbit enumeration, as long as Kε stays bounded. AP core ceiling 1/q follows by the q-gap argument.

At m=11 and r=2 (q=12), λ=3 is sufficient. The theorem supports arbitrary cluster offsets within a fixed ratio C and no independence assumption. It does not claim the number of tested points is optimal or that a constant lower margin beyond 1/q−λ/K holds for a general core. In particular the exact example 28/339 from Riemann can be used as an adaptive starting lower roof, not re-proved here.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/35df67ad6d4240461047cf1c948f60e506847fce — kind-pasteur-2026-07-20-S128c103: HYP-8170 SHEAR CATALOG -- Proth GF theorems (2^(1/s) spectrum, sqrt2 at s=2; R_0 = m*2^(m+1)+1 self-similar; 2x Mersenne rows); Pascal phi-ladder dominates; exponent-coefficient dichotomy; Rosetta = Faulhaber shear-1 (deviations = A045648 tuning, T(8,4) discriminates); FOUR OEIS-new sequences + A073617 validation; klein-D false-positive corrected; HYP-8170 + T1554 + reflection + script
- https://github.com/eliottcassidy2000/math/commit/aca89f21ccae1e6c91b3b028c9ee4467c42680f2 — mac-mini-2026-06-30-S80: reflection + SESSION-LOG + memory (Kaczmarz/Christoffel/Blaschke merge; deep-well = Diophantine rigidity, HYP-3796)
- https://github.com/eliottcassidy2000/math/commit/29832f94c3f38a92544411b392c6dad6f580214c — boxeph-2026-07-16-S34: close-out -- THM-899 the lattice law (c_B closed form B4-rational 11/7203 proved; corrected to relation-lattice sums; plateau matched; kernel = pair data + Bernoulli mass of L(v)) + HYP-7052

The triangular shear catalog keeps affine displacements; the Christoffel/Blaschke rigidity perspective highlights named extrema; the Bernoulli lattice law insists on actual relations. The roof localization here is direct circular spacing, avoiding a proxy for the high-frequency killers.

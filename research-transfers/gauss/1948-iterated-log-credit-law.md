# Transfer 1948 — sharp iterated-log product law with imperfect scale credit

Source https://github.com/eliottcassidy2000/math/commit/3f7510349abbeb4a5cc3c3e46a18af037b427d82 (Codex S600 / HYP-2146; actual mathematical close-out, also checkpoint https://github.com/eliottcassidy2000/math/commit/67d4591de98702725023097c50f04c2d7f4d7806).

The archived scale-ledger analogy becomes a precise theorem when the savings are CONDITIONAL on surviving mass, not merely marginal. Let L_0(x)=x, L_{i+1}=log L_i on a sufficiently large domain, and f_r(x)=1/[x L_1(x)...L_r(x)]. Then ∫ f_r= L_(r+1)(x). Fix c>0 and start where cf_r≤1/2. Suppose at credited integer scales j in A, residual mass contracts by factor at most 1−c f_r(j), and at other scales it does not increase. No independence needed. Then
 R_N≤R_m exp(−c sum_{j∈A,m≤j≤N} f_r(j)).

Quantitative missed-scale robustness: if A(x)=# credited scales≤x ≥δx−C x/(log x)^β with δ>0 and β>0 for r≥1 (β>1 for r=0), then
 R_N ≤ C' R_m [L_r(N)]^(−cδ).
Proof: Abel summation of the count lower bound against the decreasing weight f_r gives weighted credit at least δ∫_m^N f_r minus a bounded error. Indeed boundary error x f_r(x)/(log x)^β is bounded, and the derivative loss is integrable since −f_r'(x)=O(f_r(x)/x) and ∫ f_r(x)/(log x)^β converges under the asserted β ranges. For r≥1 compare 1/[x(log x)^(1+β)]; for r=0 require β>1. Thus the log^(r)-level survival exponent cδ survives quantitatively sparse adverse scales. Under the corresponding two-sided discrepancy bound and exact factors (no contractions at other scales), the asymptotic is sharp: log(1−cf) = −cf+O(f²), square summable, and the count discrepancy weighted integral converges, while sum f−∫ f has a finite limit. Hence R_N ∼ C_* R_m [L_r(N)]^(−cδ), C_*>0. This supplies an actual exponent theorem rather than a proposed third-log dividend.

More generally if at credited scales conditional savings are c f_r+η_j with sum |η_j|<∞ and factors positive bounded away from zero, the same asymptotic holds up to a finite positive multiplier. For a finite residual of M discrete possibilities, the upper bound yields extinction after L_r(N)>(C'M)^(1/(cδ)), i.e. iterated exponential scale cost r. This identifies the exact proof burden of adding one more compressed scale. The bound says nothing if residual mass is a continuum and never falls to zero, or if conditional credit is absent.

Counterexample to using marginal credit: let every eliminated event be the SAME small set E of fixed positive measure, containing all nominal per-scale required marginal masses. The residual after the first deletion never shrinks thereafter, despite a divergent sum of advertised marginal savings. Thus independent-event heuristics are unnecessary when conditional bounds are proven, but simply adding overlap estimates from different scales without controlling their residual intersections is invalid.

No improvement to Tao's general runner bound follows without an actual coupled scale-credit theorem for the physical obstruction bank. The result can be applied to a determinant-ledger elimination with proven conditional savings, not to the numerical rank-tax templates just by analogy.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/732c8102d90e0d258d96726eba7221fe36c7fdd5 — opus-2026-03-21-S98: session close — N-fold ways, self-referential Bott range, representation density
- https://github.com/eliottcassidy2000/math/commit/3de780ec155c490463654b5cd644a7b256228c43 — opus-2026-04-02-S2: full-size benchmarks, ablation study, production codec
- https://github.com/eliottcassidy2000/math/commit/49703d9fcdcb5f704629c5937ddaf73bb0035fa5 — boxeph-2026-07-17-S79: close-out -- Lipschitz converter kernel-pure (M-floor -> mu_0-floor; chain complete) + mu_0 landscape (no non-tight zeros; the split) + HYP-7286

The N-fold hierarchy, image codec ablation and Lipschitz certificate chain all distinguish a formal recursion from measurable resources. This theorem makes explicit which conditional scale credit supports the logarithmic exponent, and why an iterated-log dividend cannot be inferred from repeated marginal estimates.

# Transfer 2176 — exact multiplicity of successful sign cuts at a fixed phase

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55338 (S702). The prior optimal signed mutual-gap theorem gives the best value at each phase after sorting folded distances. Extend from existence to the complete number of achieving sign assignments.

At fixed t, fold m moving phases to x₁≤...≤x_m in [0,1/2], with a named tie-breaking order. A sign choice is a choice of positions +x_i or −x_i on the circle. For δ>0, the distance for an equal-sign pair is |x_i−x_j|; for opposite signs it is min(x_i+x_j,1−x_i−x_j). The latter is always at least the former. Hence if any pair has opposite-sign distance <δ, no assignment is possible. These endpoint failures are detected exactly by x₁+x₂<δ or 1−x_(m−1)−x_m<δ when m≥2. If the stationary observer is included there is the additional condition x₁≥δ independent of signs.

Otherwise the only constraints are that signs must differ on the graph whose edges join |x_i−x_j|<δ. This is a proper interval graph. It is bipartite iff no consecutive triple has span <δ (three such points would be a clique; conversely if all triple spans ≥δ, every edge is between adjacent indices). Thus when feasible the constraint graph is a disjoint union of paths and isolated vertices, and the count of signings is exactly
2^(m−e(t)), where e(t)=#{i<m : x_(i+1)−x_i<δ}.
In particular fair signed choices succeed with probability 2^(−e(t)), never a function of the maximum clearance alone. Modulo global sign divide by two for m>0. This counts named sign choices even when x=0 or 1/2 makes the physical ± positions coincide; it is the exact gauge-choice count, not the number of distinct position sets.

The same formula works directly on rational grid q: sort the folded integer residues r_i=min(v_i a mod q, q−v_i a mod q) and replace δ by an integer height h. Reject if r₁+r₂<h, q−r_(m−1)−r_m<h, or r_(i+2)−r_i<h (and r₁<h if observer included). Otherwise the exact successful bank count is 2^(m−#{adjacent gaps<h}). The half-turn need not be a binding small discrepancy; if it has a duplicate, the second endpoint test rejects automatically.

A global random-cut safe measure follows by integrating the named probability over t. The corresponding best/adaptive cut good measure is the measure of times passing the endpoint/triple inequalities; their pointwise ratio is precisely 2^e(t). Consequently quotienting over sign cuts can conceal an exponentially rare feasible choice even when the best clearance is unchanged. This does not establish a lower bound for the global signed mutual-gap floor or for ordinary LRC. It is a literal phase-by-phase entropy read, matching the peer's distinction between first support and mass in a modular carry bank.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/585dad2f8237dadffedb496f14d23af64a184273 — mac-mini-2026-06-20-S8: LRC(14) sector route assembled (4 regimes closed, gap localized to comfortable-budget multi-block lemma); HYP-2713/2714 + reflection
- https://github.com/eliottcassidy2000/math/commit/dfba1561e2ffc07952b7c8b204495d589a895dac — mac-mini-2026-06-30-S73: THE HUGE-SPEED TAIL IS STEINHAUS SCALING (HYP-3784). Exact law M({1..n-2,n(n-1)k})=nk/(n(n-1)k+1) (verified n=7..14): 1/M=(n-1)+1/(nk) self-conco
- https://github.com/eliottcassidy2000/math/commit/b8c761c34cd2fa6d0cd88560e1a9ff1f4c20201d — opus-2026-07-10-S209: ADD the d=2,3 detuned peel (LRCDissociatedAssembly.lean, kernel-pure, foundational-axioms-only, root-wired) -- MultiDetunedDispatch (THM-678 as a na

Integer grid replay: 2800 sampled folded residue lists of sizes 2..9 at q=3..30, all signs enumerated and exact formula agrees.
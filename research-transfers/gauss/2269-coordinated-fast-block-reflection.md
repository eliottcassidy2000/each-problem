# Transfer 2269 — Aligned fast blocks and reflected coordinated strangers

Source: https://github.com/eliottcassidy2000/math/commit/42889141a7075bfaf595adf40bfb7e4101c93549 (THM-525, multi-stranger transversality).
This extends the one-stranger reflection from https://github.com/eliottcassidy2000/each-problem/commit/83e16ed9d10c08cab396aba16a9ee844a813e6bc to a whole group of jointly moving speeds. Keep all within-group correlations.

## Theorem
Fix integer cores A and B, threshold a=p/q, A-good set G_A of mass L_A comprising h intervals with endpoints on Q=q·lcm(A) grid. Let b=L_B. For every positive integer g,
 L(A∪gB)=L_A b+J_B(g mod Q)/g,
 J_B(s)=Σ_i [F_B(sw_i)−F_B(su_i)],
 F_B(t)=∫_0^t (1_{G_B}(x)−b) dx, periodically extended.
Then J_B is odd on Z/Q, and |J_B|≤h b(1−b). In particular g multiple of Q gives exact product L_A b, for the *joint* group B (not the product of individual runner masses). For g=Q−s the weighted difference is the negative of the s-difference. Proof: substitute gt on each A interval; symmetry of G_B makes the centered derivative even and F_B odd. A periodic 0/1 function of mean b has primitive oscillation ≤b(1−b), because total positive variation per revolution is exactly b(1−b). Q-grid makes the differences periodic, as above.

## Exact two- and multi-stranger negative resonance
If B is a nonempty subset of A, adjoining 1·B changes nothing; J_B(1)=L_A(1−b), so
 L(A∪(Q−1)B)=L_A [b−(1−b)/(Q−1)].
Every speed of the scaled B is greater than max A for Q≥3 max A, hence this adds |B| distinct strangers, all sharing one new scale. At g=mQ−1 (m≥1), the deficit is L_A(1−b)/(mQ−1), exact and strictly negative for 0<b<1. At g=mQ it vanishes exactly; g=mQ+1 gives equal weighted positive debt. Thus even arbitrarily many correlated added speeds have a common exact reflection construction; no assumption that their debts add individually is made. The internal measure b is indispensable. If b=0 all expansions have zero measure, while for b>0 the bracket is eventually strictly positive.

If there is an accepted strict-margin guarantee for B as in 2268, use b≥ceil(1/δ)^(-|B|) to bound the smallest scale ensuring positivity for this literal family. Outside the aligned fast-block regime, the number h and the moving shape B remain unresolved; the theorem does not cover every coordinated growing-speed pattern. In particular it does not prove G2 for arbitrary parked runner w. It is the exact product/debt extension asked for in the preceding seminar, and a candidate for finite-rank movement between distinct clusters.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/393c339e939e31be0d779a45bb8c90f4f8b04026 — kps-2026-07-09-S123: integrate death-star B5 into assembly (LRCResidualFromLedger.lean sorry-free, 8513 jobs) -- residualObligation_of_B5 + lrc14_from_B5 (cite + [every residual fa
- https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a — kind-pasteur-2026-03-14-S108: session close — audit + proof pursuit + A000255
- https://github.com/eliottcassidy2000/math/commit/528c5fb6b463021d25d95c1a9eddcd061b918d8c — opus-2026-03-24-S301: session close — completeness theorem proved
The residual B5 ledger distinguishes the missing obligation, A000255 audits separate finite from all-order, and the metagraph min-Hamming theorem preserves physical overlap instead of multiplying unrelated class statistics.

# Transfer 1859 — the infinite log-clearance is a pivotal-core measure, not a runner label

Source: https://github.com/eliottcassidy2000/math/commit/ee46a57e0517e0ebdaa1dc7727d2d8d616512518 (S548/HYP-2048).

At fixed threshold θ, let μ(S) be the normalized measure surviving all the named constraints in S, μ(∅)=1. The log cascade telescopes to −log μ(S) for positive measure. To extend it through a zero, use
`F_e(S)=log((1+e)/(μ(S)+e)), e>0.`
Let player i's charge φ_i(e) be the average marginal F_e(P∪i)−F_e(P) over all orders, where P is the prefix before i. This is the Shapley allocation; it is nonnegative and sums exactly to F_e(V).

**Theorem.** As e→0,
`φ_i(e)=λ_i log(1/e)+β_i+o(1)`,
where λ_i is the probability under a random ordering that i is the first constraint to make surviving mass zero. In particular Σλ_i=1 if μ(V)=0, and zero otherwise. The finite part is obtained by the same marginal average on G(S)=−log μ(S) when μ(S)>0 and G(S)=0 when μ(S)=0. Proof: the finite subset list admits an exact termwise expansion F_e(S) = 1[μ(S)=0]log(1/e)+G(S)+o(1); monotonicity of measure turns the marginal of the coefficient into the first-zero indicator.

Let M be the antichain of inclusion-minimal zero-measure subfamilies. All λ_i can be recovered from M without positive-measure integration:
`λ_i = Σ_(∅≠J⊆M, i∈U_J) (−1)^(|J|+1)/|U_J|, U_J=∪_(K∈J)K.`
Indeed the zero indicator is inclusion-exclusion of unanimity games 1[K⊆S], multiplied games give the union, and a unanimity game's pivot is uniformly one member of the union. Example two overlapping minimal cores {1,2},{2,3} give (1/6,2/3,1/6), although a deterministic prefix can make any of the three the entire trap. This abstract example need not be an integer runner system.

**Physical AP application.** At θ=1/n the AP of speeds 1..n−1 has μ(V)=0 and every proper subset has positive measure, by the exact proper-deletion collar (transfer1853, https://github.com/eliottcassidy2000/each-problem/commit/8689c56929f90387fde86adf2fedc08981818e90). Consequently each speed gets exactly 1/(n−1) of the divergent charge; the apex is not special and neither is the final runner in a chosen cascade order. At n=4, single masses are 1/2 and pair masses μ12=μ23=1/4, μ13=1/6 (direct interval intersection). Thus the finite-part charge difference β2−β1=β2−β3=(1/2)log(2/3), even though their divergent pieces agree. The divergence identifies the zero-measure core, while the finite part still distinguishes the physical shape. Nothing here establishes AP is the sole minimal zero system, which is the archived conjecture, nor does zero measure imply lack of closed witnesses.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/16b884fb6f302abc772538ba2f2c3dca413946d4 — codex-2026-05-31-S450: add LRC anti-Bohr analogy atlas
- https://github.com/eliottcassidy2000/math/commit/60e83e63e6645c2f89f2702515fd50b2063066e9 — mac-mini-2026-07-01-S83: reflection + SESSION-LOG (merged metagraph lines = even/odd parity decomposition, HYP-3808)
- https://github.com/eliottcassidy2000/math/commit/f3fb935c5ca1758746c91fcd7be8938be90294f4 — opus-2026-03-22-S199: session close — deep Buffon, integral geometry web
The anti-Bohr atlas keeps the literal incidence, the parity metagraph allocates counts by actual pairings, and Buffon integral geometry warns that a chosen sampling measure changes the result. The same distinction applies to Hadamard's translated coast-floor price: the physical measure of each cylinder and its frequency are not interchangeable.

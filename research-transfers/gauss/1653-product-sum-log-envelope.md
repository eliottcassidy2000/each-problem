# Transfer 1653 — infinitely many exact product-sum arity minima
Source: https://github.com/eliottcassidy2000/math/commit/dedf5f0fb9d02b49d8424b8325d9fcd30b696dbd
Let m(k) be the minimum common product and sum of k positive integers, k≥2. Writing the non-one core a_1,...,a_r (each≥2) and its product P, the repaired length obeys
k=P−Σ_i(a_i−1).
Since a−1≥log_2 a for every integer a≥2, with equality only at a=2, every product-sum representation satisfies k≤P−log_2 P. The function P−log_2 P is strictly increasing for real P≥2.
## Theorem
For every j≥2,
m(2^j−j)=2^j,
and the unique minimum core is j copies of 2, repaired by 2^j−2j ones. Proof: this core attains equality in the log bound. Any smaller product P≥2 would give strictly smaller arity, impossible. At product2^j and matching arity all the factorwise inequalities must be equalities; only 2's. No need to enumerate multiplicative partitions or assume prime factors.
More generally define the exact defect tax E=P−k−log_2 P=Σ_i(a_i−1−log_2 a_i)≥0. Every non-two core entry pays at least 2−log_2 3≈0.415, since a−1−log_2 a increases on a≥2. Thus at most floor(E/(2−log_2 3)) non-two factors can occur in any near-envelope representation. For a given tax B, also each individual factor a satisfies a−1−log_2 a≤B, making the exceptional factor alphabet finite and all remaining factors literal 2's. This is a rigorous near-minimal product-sum packing grammar, not a smooth approximation to arbitrary arity minima. It explains why the archived natural-operation feature must keep multiplicative patterns.
The equality sequence k=2,5,12,27,58,... has exact recurrence k_(j+1)=2k_j+j−1, linking the earlier triangular/ternary motifs to a binary product-sum scale without assuming a Fermat-prime cutoff. This is a number-theoretic identity, not a geometric LRC implication.
## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/0a7305c203a634710d889fc8e866e123d1edbc4d — opus-2026-07-05-S89: HYP-4176 -- Lemmas A+B proved (telescope + event costs); sliver unconditionality = one finite optimization; degeneracy stratification scopes S87 792/792 as the rigorous generic-type closure; q=14/21 exact mechanics verified; addenda + tables + logs
- https://github.com/eliottcassidy2000/math/commit/14c1f7581a1ae3a153d43e0fe8b18bbf985ce544 — opus-2026-07-17-S369: close-out -- THM-1080 multiplicative-minimum short-vector bound + Schur triple equivalence + mod-7 independence criterion + AP lattice decoupling + MISTAKE-156 + 4 scripts + HYP-7520 + session log
- https://github.com/eliottcassidy2000/math/commit/252a61208178cffc28037e90fd169f245d210cf5 — codex-2026-06-03-S617: repair HYP-2187 namespace after S599v
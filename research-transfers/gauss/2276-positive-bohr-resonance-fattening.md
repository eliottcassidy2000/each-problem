# Transfer 2276 — Positive resonance lower bound for uniform fattening

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54658 (codex S1, OPEN-Q-108). Complements the Bohr-cell proof in https://github.com/eliottcassidy2000/each-problem/commit/343c5f60a85bedfe99152ae10b0fe4d41766755f when a strict gap margin is known.

## Theorem
Suppose integer speeds v_1,...,v_k have a time t0 at which min_i ||v_i t0||≥b>a, δ=b−a∈(0,1/2). Let Λ={m∈Z^k: Σ m_i v_i=0}. Then
 |{t:min_i||v_i t||>a}| ≥ δ^k Σ_{m∈Λ} ∏_i sinc²(πδ m_i),
where sinc(z)=sin(z)/z (sinc(0)=1). In particular ≥δ^k, and every explicit short relation contributes nonnegative extra mass, with no singular-series cancellation problem.

Proof: define tent Tδ(u)=(1−||u||/δ)_+. It is the convolution of the radius-δ/2 interval indicator with itself, divided by δ, on the circle. Fourier coefficients are δ sinc²(πδm), nonnegative and absolutely summable. Thus product Fourier expansion is absolutely convergent, and integrating along u↦(v_i u)_i imposes the exact resonance Λ. However product of these tents ≤ indicator of the open small Bohr set (strict distance <δ). Translation by t0 maps that set into the strict safe set by the circle triangle inequality. The claimed lower bound follows. The δ^k bound is often tiny (e.g. (1/182)^12 in the conditional 12-speed case) and is not the conjectured 7/858. The novelty is a relation-sensitive positive kernel after an already-known point and margin, not a proof of unknown margin.

## Multiple witnesses and reflection
If t_1,...,t_r are known b-safe points and each pair has phase sup-distance ≥2δ in at least one named coordinate, their translated small Bohr sets are pairwise disjoint. Multiply the entire resonance lower bound by r. In particular for t0 and −t0 either some ||2v_i t0||≥2δ, giving the doubled bound, or every ||2v_i t0||<2δ. If b>δ, the latter forces every phase v_i t0 within δ of 1/2 (cannot be within δ of 0), so the *same* point is safe at margin at least 1/2−δ−a; use the larger tent radius if positive. This is a concrete alternative between a second disjoint witness and a stronger single margin.

This is exact positive lower-bound geometry, not a route from an arbitrary signed sinc sum to positivity. The given strict margin is a necessary input. The archive's numerical conjecture on the minimum over 12-cores is not proved.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/a9cb02c7cab4539a894d083328e20717682b291c — opus-2026-03-19-S92a: Substack hook — The 98% Shortcut, before/after pseudocode and formulas, constraint=speedup
- https://github.com/eliottcassidy2000/math/commit/848941c3badb9e76a535b4a44037541e8404f447 — klein-2026-07-09-S197: ×7 collapse extends LEM-012 to L>=k-6 (elementary, k=8 fully closed); capstone dichotomy = [structured: Dirichlet clustering] vs [Sidon-like: 𝒲̂ few-resonan
- https://github.com/eliottcassidy2000/math/commit/d6983c16b32e0610cb08dbdbcc6d1f46f467d42d — kind-pasteur-2026-03-22-S20bo: Steiner triples -- Paley=BIBD, Fano=octonions, design explains transition
Burnside's partition shortcut isolates contributing modes; near-AP correlation collapse explains why short relations pay; the Steiner design example suggests preserving actual witness positions, not merely their count.

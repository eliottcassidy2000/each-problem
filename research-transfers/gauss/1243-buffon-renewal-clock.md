# Transfer 1243 — Buffon nested marks form an exact heavy-tailed renewal clock

Source: https://github.com/eliottcassidy2000/math/commit/f3fb935c5ca1758746c91fcd7be8938be90294f4 (Opus March22 S199), geometry of Buffon and tournament neutral return. Use the exact angular profile, not just an analogy.

Set f_k=binom(2k,k)/4^k with f_0=1. Choose θ uniformly on [0,π] and U uniform [0,1] independently. In the usual needle experiment with line spacing D, U is normalized distance to the nearest line (2 distance/D). For k≥1 choose needle length D sin^(2k−1) θ: its projection on the perpendicular divided by D is sin^(2k) θ (the profile sin^(2k) for LENGTH would instead give exponent 2k+1 and a different integral). Since this length is ≤D, the crossing event is exactly U≤sin^(2k)θ. Reuse the same angle and offset at every k, nesting the events.

Let K=max{k≥0 : U≤sin^(2k)θ}. Then
    Pr(K≥k)=f_k,
    Pr(K=k)=f_k−f_{k+1}=f_k/(2(k+1)),
    E z^(K+1)=1−sqrt(1−z).
Proof: the sine moment integral is the exact central binomial mean. The recurrence f_{k+1}/f_k=(2k+1)/(2k+2) gives the mass; probability generating function follows from Σ f_k z^k=(1−z)^−1/2 and standard tail-to-mass relation. Equivalently conditional on θ, K+1 has geometric waiting law with hazard cos²θ, mixed over Beta(1/2,1/2). Consequently E(K)=∞ and E(K^s)<∞ exactly for 0<s<1/2, from f_k~1/√(πk). Independent Bernoulli trials at each k would not produce this clock.

Now renew independently after each K+1. Let u_j be the probability there is a renewal at integer time j, including u_0=1. Generating functions give Σu_j z^j=1/(1−E z^(K+1))=(1−z)^−1/2, hence u_j=f_j EXACTLY. This is also the renewal sequence of one-dimensional simple symmetric random walk observed at even times (its first positive return generating function follows from the same renewal equation). Thus the Buffon angle experiment realizes the whole return clock, not just an asymptotic constant.

## Marked survival changes the geometry
Given survival to k, the posterior hazard X=cos²θ has Beta(1/2,k+1/2) law by multiplying the arcsine prior density by (1−X)^k. Hence one more crossing has probability (2k+1)/(2k+2); the residual survival at another j is f_{k+j}/f_k. In the scaling j=⌊tk⌋ this tends to (1+t)^−1/2, not e^−t. Also kX converges to Gamma(1/2, rate1) by the beta density rescaling. The near-horizontal angular sector is a named slowly decaying mode; its heavy-tailed aging is lost if each step gets a fresh orientation. This is a concrete instance of the difference between first-hit and subsequent renewal: one must keep the mark until the actual drop occurs.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/223a79e08677127a0e9d774a9fa4b520699a5a88 — kind-pasteur-2026-03-21-S17b: Gap-OCR unification via achievable polytope
- https://github.com/eliottcassidy2000/math/commit/33fbea4c7df655a7786bdc8c1b7738ce2c201d97 — klein-2026-07-10-S238: THM-689 DEAD-ZONE LEMMA (HYP-5915) -- k=7 RIGIDITY PROVED (zero-slack covers are perfect nets: meas(D)=0, k<=7 closed unconditionally); k=8..12 REDUCED to CONSECUTIVE-MAXIMALITY (exhaustive min-m_P census 0.38-0.86 beats consecutive dead zones 0.06-0.43, margins 1.9-6.4x; dilation invariance proved; hill-climbs return consecutive); FIRST-WINDOW THEOREM W_P subset G_P (degenerate exactly at ratio 13 -- the tight locus = vanishing window); hunt: ZERO mu_inf=0 classes (min 0.0447 at consecutive apex). Hypohamiltonian criticality reflection (owner directive): minimal counterexamples are hypo-objects; tight AP = our Petersen; Redei odd count <-> parity-pairing even count. Scripts + outs + canon + reflection + INDEX + backlog + log + memory
- https://github.com/eliottcassidy2000/math/commit/06f5056ca9554053901295378f9a32580d315e44 — codex-2026-06-21-S77: formalize HYP-2805 genuine-wide correction

Hadamard's recent Kaprekar zero branch resets dimension instead of producing an independent renewal; Euler's re-hit bound tracks the exceptional event. Our exact renewal requires an explicit fresh independent angle after each failure. Reusing the same angle even across failures would be a different process. This is a geometric/probabilistic model, not a proof of a native integer orbit, Gilbreath or a Gauss circle remainder.

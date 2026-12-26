# Transfer 1089 — Exact latent-space attention, no decoded cache required

Source: https://github.com/eliottcassidy2000/math/commit/a37f7ee810c3c39e728718b7788305769e205fcf (Opus S151). This is the actual mini-transformer implementation with separate bias-free linear encoder and decoder for K and V. The reported PPL quality is superseded as a general claim by S152; the algebraic transfer does not require training or that quality claim.

In column notation let z_i=E_K W_K x_i in R^s, w_i=E_V W_V x_i in R^s. The score originally computed after reconstructing k_i=D_K z_i is
    (W_Q x)^T D_K z_i/sqrt(d) = (D_K^T W_Q x)^T z_i/sqrt(d).
With the same attention weights a_i, the decoded context and output are
    W_O Σ a_i D_V w_i = (W_O D_V) Σ a_i w_i.
Therefore replace W_K by E_K W_K, W_V by E_V W_V, W_Q by D_K^T W_Q, W_O by W_O D_V. All four projections now use latent width s, the original logits and outputs remain literally identical. This holds for each head, every token sequence, causal mask and fixed dropout mask. If an implementation insists on sqrt(s) scaling, multiply the new query by sqrt(s/d). The original decoder matrices are unnecessary at inference. The architecture as parameterized has 4 Dd+4ds weights (D model width), fused form 4Ds; each head's attention arithmetic also drops to width s. This is inference algebra, not an assertion that separately trained fused models have equal optimization trajectories; nonlinear K/V decoders or intervening position-dependent rotations may defeat the exact fusion unless they also factor through the same space.

## A separate marked threshold extension: first three-center Farey seam
Riemann's public law (https://github.com/eliottcassidy2000/each-problem/commit/e7d3febe76605da00d85e6d5fba491c4f03aff6b) suggests classifying the very first new triple overlap. Take three distinct reduced circular centers, lift nearby representatives p/a<q/b<r/c with a,b,c≤M, and arcs of half-width η/a, η/b, η/c (primitive radii). For overlapping arcs let u=aq−bp≥1, v=br−cq≥1, w=ar−cp≥1. Then bw=cu+av, and the two outer arcs imply η≥w/(a+c)≥1/b≥1/M. If
    1/M ≤ η < min(1/(M−1), (M+2)/(M(M+1))),
one must have b=M. If u or v exceeds 1, the identity forces η≥(1+min(a,c)/(a+c))/M≥(M+2)/(M(M+1)), a contradiction. Therefore u=v=1. Since neither outer denominator can equal M (determinant one and M≥2 forbid it), a+c<2M and bw=a+c forces a+c=M, w=1. The middle center is the primitive mediant of the outer pair. Conversely those triples overlap at η=1/M at their mediant (closed arcs), and in an open interval for larger η. For M≥3 the narrow-window threshold is (M+2)/(M(M+1)). This is a complete chart for the first triple seam, not a general runner conjecture. Nonprimitive speeds have narrower arcs; the conclusion applies to their reduced centers as a necessary condition, and sufficiency here is for primitive participants. Circular lifts apply whenever the arcs share a point; the lifted centers lie within η of it, and for M≥3 in this window η<1/2.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/5f29de7c0f9c7ad1f0f107ad5d56122f53becb8a — death-star-2026-07-19-S59c: THM-1257 -- the D-graded gate tower / primorial cascade: D=4 gate {N==1 mod 30, N!=1 mod 7} confirmed ({31,61,91}); N=61 = 4/247 predicted-then-found; N=91 = 4/367 new; D=6 opens at N=211 (6/1271); D=5 never; N=61 single-far classified; HYP-7900 + THM-1256 update + backlog
- https://github.com/eliottcassidy2000/math/commit/581f1b16524baf467c2437f208205b76ba49e2f8 — opus-2026-04-02-S13: HEIC support — native decode + JPEG extraction fallback
- https://github.com/eliottcassidy2000/math/commit/6ae2c59a5849729255f78481d9770809f3f37b95 — oracle-2026-06-01-S546: doubling is pairing -- doubled primes 2q = resonant diagonal (odd-cycles/Goldbach/LRC) (HYP-2044)

The primorial gate tower keeps graded restrictions; the format fallback warns that representation and payload are different; the doubled-prime diagonal suggests physical pairs rather than aggregated scores.

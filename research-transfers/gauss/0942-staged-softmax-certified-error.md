# Transfer 942 — sharp softmax error and staged selection certificate
Source: https://github.com/eliottcassidy2000/math/commit/9bdeada8a49c33df711bb829205111fc698ce4bf (S91m, TournamentHead).
The archive studies polynomial normalization of integer-quantized logits and staged hot-token evaluation.

## Exact bound
If logits z_i are replaced by z_i+e_i with |e_i|≤ε, then the total variation distance between the softmax laws is at most tanh(ε/2), sharply in the class of arbitrary logits and errors. To prove, let P be the old distribution, W=e^e in [a,b]=[e^−ε,e^ε], μ=E_P W. The new distribution is P_i W_i/μ, and TV=E|W−μ|/(2μ). Convexity bounds the absolute value by its chord between a and b, so TV≤(b−μ)(μ−a)/(μ(b−a)). Maximizing over μ gives μ=√ab and value (√b−√a)/(√b+√a). A two-point P supported on the endpoint errors with upper-end mass (√ab−a)/(b−a) attains equality. Thus rounding to nearest grid spacing 1/D costs at most tanh(1/(4D)). At temperature τ>0 replace D by Dτ. This is a distributional bound, not a claim of perplexity preservation on every dataset.

## Staged head with actual certificate
Evaluate a named subset S exactly after a common logit shift. If all M unexamined logits are bounded above by U, their total unnormalized mass is ≤M exp(U). Writing Z_S=Σ_{i∈S}exp(z_i), truncation to S (and renormalization) has TV exactly the omitted probability, at most M exp(U)/(Z_S+M exp(U)), sharp when all omitted logits equal U. More generally a separate bound U_b per block gives Σ_b M_b exp(U_b). Greedy decoding is certified if max analyzed logit strictly exceeds every upper bound. For a linear output head a block norm certificate is U_b=||h|| max_{i∈b}||w_i||+max_{i∈b}bias_i (or a tighter center-plus-radius bound (w_center·h)+R_b||h||+max bias). No arbitrary early exit is certified by analyzed margins alone: with any unseen token, two unrestricted score vectors agreeing on all analyzed entries can differ arbitrarily in that entry, defeating both greedy and sampling claims. Polynomial arithmetic can accelerate normalization of known integer logits, not remove this missing-information obstruction.

Combining nearest-grid and independently certified omitted mass η gives TV≤tanh(1/(4Dτ))+η by triangle inequality. This is a robust alternative to treating formal group couplings as automatically calibrated probabilities. No speedup is promised absent a proven candidate upper-bound mechanism.

Peer connection: Euler's small-time Collatz envelope retains an actual physical bound on unread positions; likewise a head can omit a block only after bounding its contribution, not from the visible score alone.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/af67d3fa91c675e3a802764defb4f74c358c472a — kind-pasteur-2026-03-14-S75: checkpoint
- https://github.com/eliottcassidy2000/math/commit/26552329ecdb65b83b9be948a3f7bdf26d4ac951 — kps-2026-06-28-S31ap: CLOSE -- improved proof route integrating 2024-25 literature (HYP-3215): Fejer-LP/polyhedron-flatness/zonotope (GAP A), Rosenfeld exp-sums (GAP B), Chen-Cusick 1/23 baseline, 3 moduli 23/27/14; CRITICAL induction-base flag; SESSION-LOG
- https://github.com/eliottcassidy2000/math/commit/a1e8d50acdbbc6112222e1c3e395704ef2ba6191 — opus-2026-03-15-S72: engineering apps + proof-speedup feedback loop

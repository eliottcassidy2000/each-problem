# Two directional star counts recover a Collatz component mass

This is a deduction in the limiting late-visit experiment of the [pinned Plasma manuscript](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/component_spectrum.tex#L718-L790), extending the chain-moment read. We use its component density, conditional landing-time CLT and bounded-label truncation as inputs. The sample order of limits is first starting interval N→∞ for each fixed number of sampled starts, then the number of starts→∞. No rate uniform in sample size for the underlying finite Collatz experiment is asserted.

## The star experiment

Fix λ>0 and choose the visit window L asymptotic to λ times the landing-time Gaussian normalization. Draw one uniform anchor and M independent uniform peers from [1,N]. For each peer test both anchor→peer and peer→anchor at the same late observation time. Conditional on the anchor's component C, denote its mass by d; conditional on its limiting standardized landing time, write z.

If C is cyclic, both hits occur for every same-component peer in the limiting experiment. Thus the reciprocal count is Bin(M,d), and its proportion estimates d directly.

If C is escaping, reciprocal hits have probability zero; equality on the shared nonrepeating ray disappears by the continuous limit. The outgoing-only and incoming-only counts, plus misses, are multinomial conditional on d,z. Their two success probabilities are
```
p+ = d a(z),     a(z)=Φ(z)−Φ(z−λ),
p− = d b(z),     b(z)=Φ(z+λ)−Φ(z).
```
The limiting experiment follows exactly from the manuscript's fixed-component comparison: with bounded restart labels the sampled sites join one common ray, differences of positions equal differences of landing times up to bounded delays, and independent sample landing times become independent normals on a fixed component label vector. The finitely many test boundaries are null sets in that normal law. Removing truncation and summing over finitely many components before controlling the leftover mass proves the fixed-M law. Components of the anchor and peers are independent *before* observing hits; treating the two proportions as independent unconditionally would discard the common anchor phase.

## Inverting the two counts

Remove the common φ(z) factor from a and b:
```
a(z)/b(z) = [∫₀^λ exp(zu−u²/2) du] / [∫₀^λ exp(−zu−u²/2) du].
```
The derivative of the logarithm of the ratio is the sum of the two positive means of u under the respective tilted densities. Thus the ratio increases strictly; its limits are zero and infinity by reflection and the positive mass of u bounded away from zero. First solve z from p+/p−, then solve d=(p++p−)/(a(z)+b(z)). No moment inversion and no widening of the observation window are needed.

A finite estimator uses any reciprocal hit to detect a cyclic anchor and records the reciprocal fraction as its mass. In the absence of reciprocal hits, invert the two one-way fractions if both are positive; otherwise leave the anchor unclassified. On any compact regime d≥δ>0 and |z|≤R for an escaping anchor, p± are bounded away from zero and the inverse is uniformly Lipschitz locally around the true data, using the positive derivative above. By Hoeffding and a union bound, its error exceeds ε with probability at most 4 exp(−c(λ,δ,R)M ε²) for 0<ε≤ε₀(λ,δ,R) in the Gaussian-limit experiment. For a cyclic anchor the chance of no reciprocal hit is (1−d)^M and the reciprocal fraction is binomial. For each fixed positive-mass component this is consistent: take R large to make the excluded Gaussian tails small and then let M grow. Repeated anchors recover the size-biased law of component type and mass. An atom at d>0 in that law, divided by d, is its component multiplicity. No uniform finite sample bound for detecting arbitrarily tiny components follows.

For comparison, just recording whether either direction hits at very wide windows (L/sqrt(log N)→∞) already gives a Bin(M,d) same-component count, together with a reciprocal/nonreciprocal type read. At finite λ, the two directional probabilities are the extra necessary part of this two-scalar construction; their sum alone generally confounds unknown d and z. This is a comparison/identification result, not an estimate of any actual escaping component's mass and not a Collatz convergence claim.

Archive analogues: [almost-fixed frames losing independent coordinates](https://github.com/eliottcassidy2000/math/commit/ae3630748bd1517c8e8b8f6983697ba583a3c18d) suggests retaining the one common anchor parameter; [the path-Hunter measure inequality](https://github.com/eliottcassidy2000/math/commit/cdf7361c7ade9dbc24a55f97c9287f7f07b0c5e2) distinguishes a union from its pairwise bookkeeping, here replaced by conditional multinomial trials; [the c_j fattening ladder](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2816-from-kind-pasteur-2026-07-24-kps-s140-the-cj-ladder-exac.md) separates total measure from a usable window, just as the star inversion keeps λ fixed instead of relying on infinite reach.

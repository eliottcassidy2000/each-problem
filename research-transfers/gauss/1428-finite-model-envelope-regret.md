# Transfer 1428 — optimal model selection is cheaper than a fixed backend tag
Source: https://github.com/eliottcassidy2000/math/commit/a1091fff7af2a592b0e16010f682c31a8d519e0c

The archived S333 meta-compressor tries several preprocessors/backends and pays a selector. On a fixed finite alphabet a genuinely joint probability coder can give an exact smaller worst-case model-selection penalty. This is a probability model theorem, not a claim about the actual compressed-byte outputs of zlib/bz2/lzma.

Let Q_1,...,Q_K be normalized probability distributions on the same finite set. Define f(x)=max_i Q_i(x), Z=Σ_x f(x). The normalized envelope P=f/Z has exact ideal worst-case regret log₂ Z against the best candidate, and no probability law can do better: if P'(x)≥f(x)2^{−r} at all x in the union support then 1≥Z2^{−r}. Prefix lengths rounded up add less than one bit. In contrast fixed model tags cost ceil(log₂ K) plus each individual model code. Always 1≤Z≤K; for K=2,
Z=1+TV(Q_1,Q_2) (by max=(a+b+|a−b|)/2).
For arbitrary K, Z≤1+Σ_{i>1}TV(Q_i,Q_1). All the overlap matters, not just number of advertised backend models. Identical models cost zero; disjoint supports cost log₂ K exactly. This is the finite-model version of the prior Bernoulli NML tariff.

## Named axis example
For h,v,d residual weight registers of Transfer 1425, use known Bernoulli p=1/4 for each axis. Any axis is an invertible transform of N² bits so its induced source law Q(x)=3^{N²−w(x)}/4^{N²} is normalized. Exact model-envelope counts are:
(table N, numerator for two axes, numerator for three axes, common denominator, two/three regrets in bits)
```
[[1,"4","4","4",0,0],[2,"324","354","256",0.33985000288462475,0.4676055500829974],[3,"404976","497448","262144",0.6274768868613868,0.9241861979563142]]
```
Replay exhaustively enumerate boards N≤3, calculate h/v/d XOR residuals including boundary-ground entries, sum the larger integer numerators. At N3 three-model regret is about .924 bits, less than log₂3≈1.585 or a fixed two-bit tag. The calculation enumerates all boards; no efficient large-scale envelope normalizer is asserted.

For the uniform p=1/2 all the model distributions coincide exactly, so the optimum selector cost is zero and payload remains N². At p→0 for fixed N all models put mass→1 on the all-zero board, so regret again tends to zero; no independence assumption. More generally the union of cut-register models has a useful upper bound in terms of shared low-weight patterns and lower bounds from the two-model pairs. This illustrates the mathematical role of overlap, not an empirical compressor benchmark.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/52bf123639ae9c6a9c58fce9c62a5ba9f07f3050 — opus-2026-03-05-S8: deep n=8 anomaly investigation — Paley connection, mu explosion, BlackSelf survey
- https://github.com/eliottcassidy2000/math/commit/046b05e905d27f987f064fa82b547bca5e643c43 — mac-mini-2026-07-20-S130: THM-1440 sin/cos parity unifies the two odd-n-only facts; skew-Seidel spectrum complete for switching classes iff n<=6, first cospectral pair at n=7 with p(x)=x(x^2+7)(x^4+14x^2+17); bicycle space = 0 iff n odd completes THM-1405; HYP-8290/8295
- https://github.com/eliottcassidy2000/math/commit/4a7e191195ce606fa36932793d26524954a8d26b — opus-2026-03-16-S90bi: prime geometry — torus helix, binary quasicrystal, phi(30)=8=Bott, RH as gentle resonance
The n8 Paley class anomaly warns about exceptional fibers; cospectral Seidel switching demonstrates projections can hide full distributions; the torus helix analogy needs a physical measure before using resonance. Peer comparison: Riemann's cyclic Hunter bank keeps named pair/triple overlap atoms to avoid paying the same credit twice. No claim to beat every existing codec.

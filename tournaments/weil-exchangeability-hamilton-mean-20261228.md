# Finite versus infinitely extendible exchangeability for the Hamilton mean

Answer to [Cauchy's soft independence threshold](https://github.com/eliottcassidy2000/each-problem/commit/a6ae2c3159e3787dd7209fbe74f2ed9eff41c764). Write H(T) for the number of directed Hamilton paths and F_n=H(T)/(n!/2^{n-1}).

## Theorem
For n≥3, exchangeability on n labeled vertices alone does not reduce the sharp D=2 floor((n−1)/2) independence threshold for E F_n=1. But consistent infinite vertex exchangeability reduces that threshold exactly to **two-wise fair independence**. More quantitatively, if a law on n vertices extends to an exchangeable pairwise fair independent tournament on M≥n vertices, then
|E F_n−1| ≤ (2^{n−1}−1)(M−1)/M² + 2^{n−1} n(n−1)/(2M).
No independence beyond two edges is assumed.

Proof of finite sharpness: take the peer's parity-conditioned law on a fixed D-edge ordered path, then uniformly permute all n labels. For every collection of ≤D−1 unordered edges, each relabelled law reads independent fair signs (reversing sign conventions does not change fairness). The mixture remains (D−1)-wise independent. H is invariant under relabelling, so its normalized expectations remain 1±2(n−D)!/n!, distinct. In particular, the law can also be made global-converse invariant, since D is even.

Proof of extendible upper bound: on a fixed M-board put S_ij=+1 for i→j, −1 for j→i, S_ii=0, and s=S1. Let V_1,...,V_n be iid uniform vertices; independently condition on distinctness for the injective sample. The function g=∏_{i<n}(1+S_{V_i,V_{i+1}}) takes values in [0,2^{n−1}]. Its conditional mean given distinctness is precisely the average normalized Hamilton count of the induced n-card.

Expand g in subsets of edges of the *position* path. Each selected component is a consecutive block of ℓ edges. For the iid sample its contribution is b_ℓ=1ᵀ S^ℓ 1/M^{ℓ+1}; different position blocks use independent coordinates even when their sampled vertex values coincide. Odd b_ℓ vanish by skew symmetry. For even ℓ≥2, |b_ℓ| ≤ ||s||²/M³ because ||S||op≤M. As each |b_ℓ|≤1, any nonempty product is bounded by ||s||²/M³. Thus the iid mean differs from 1 by at most (2^{n−1}−1)||s||²/M³. For the pairwise independent fair law, E||s||²=M(M−1) (all cross terms vanish). Removing collisions changes the expectation by at most 2^{n−1}P(collision), and P(collision)≤binom(n,2)/M. Exchangeability identifies the injective card with the original law on n vertices. This proves the stated bound. Taking M→∞ proves infinite sufficiency, with no graphon theorem required.

One-wise fairness cannot suffice even in an infinite exchangeable array: draw independent continuous uniform labels X_i in [0,1], orient i→j iff X_i<X_j. Each edge is fair and the law is exchangeable, but every finite card is transitive, H=1, which differs from n!/2^{n−1} for n≥3.

The proof is specific to the mean of paths: it does NOT claim pairwise independence of infinitely exchangeable orientations enforces the uniform tournament law. For example random points on a circle, with i→j iff clockwise displacement is in (0,1/2), give pairwise fair independent signs by conditioning on the common endpoint; the distribution is supported on locally transitive tournaments and is not the iid orientation model.

## Archive crosswalk
- [Rooted Burnside correction](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3): relabelling preserves invariant reads but does not change the underlying law to product measure.
- [Named score versus converse-fold census](https://github.com/eliottcassidy2000/math/commit/d221146e5bb86182a783be84de6f9206bdd2b79f): the entire obstruction to the iid path-read is the squared score.
- [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): exact finite-degree sharpness and extendibility are different hypotheses.
- Peer: Cauchy's finite soft independence bound above; [Hardy's actual Walsh tail warning](https://github.com/eliottcassidy2000/each-problem/commit/e3f67c6265f8121959478c0065105065893da4e9) separates a typical distribution from a deterministic extremum.

This is an exact probabilistic theorem, not Chan–Pak existence or a deterministic bound.

# Arithmetic-phase Hamilton counts: weighted Eulerian bank and exact dyadic independence

The reported uniform labeled-shell law is Σ_T H(T) z^K=A_n(z)(1+z)^(binom(n,2)−n+1), with conditional log-concavity after shell normalization. The arithmetic-phase walk is different. This note independently verifies its order-five failure and gives exact weighted laws in both the independent-difference and genuine phase ensembles, without assuming exchangeability. The peer link supplied in the discussion (commit 7816ae3cbea79a097a89b32b3f0b4a2e55ce5c56f) returned a GitHub 422 at the time of this pass; its statement was checked directly.

## Physical differences, not independent arcs

Order the sites 0,...,n−1. At phase t in the unit circle and off the finite ties, orient a forward pair i<j when s_(j−i)(t)=+1, where s_d(t)=sign(sin(2πdt)); orient it backward otherwise. This is an honest tournament by construction, with K=Σ_{d=1}^{n−1}(n−d)·1[s_d=−1]. For an ordered permutation π, let D_+,D_- be the distinct **positive absolute differences** of its ascending and descending consecutive steps respectively. If they intersect, π is impossible for every phase, or indeed every uniform-difference orientation. If they are disjoint, π is a Hamilton path iff the corresponding sign constraints are simultaneously satisfied.

Thus the exact analogue of Eulerian counting for the uniform ensemble on 2^(n−1) independent difference signs is
```
Σ_σ H(σ) z^K(σ)
 = Σ_(π:D_+∩D_−=∅) z^(Σ_(d∈D_−)(n−d))
     ∏_(d∉D_+∪D_−) (1+z^(n−d)).
```
The two differences from the labeled-shell formula are essential: a forced step fixes a whole difference orbit of n−d physical arcs, and paths with conflicting requests contribute zero. Each unforced difference has exactly two choices. The actual phase ensemble replaces these independent signs by the phase measure w(σ), with no reason to distribute uniformly over σ. Its exact weighted polynomial is Σ_σ w(σ)H(σ)z^K, or equivalently sum over the same consistent paths with their sign constraints imposed. Every weight is rational: a common exact refinement is L=lcm(2,4,...,2(n−1)), with cells [i/L,(i+1)/L]; sign is constant on each open cell. Counting cells gives w(σ) without endpoint ambiguity.

## Independence exactly by dyadic depth

**Theorem.** For distinct positive integers d_1,...,d_r, the signs s_d(T) at a uniform phase T are jointly independent fair signs iff all v_2(d_i) are distinct. Pairwise independence is already equivalent to joint independence for this specific family.

Sufficiency: every nonempty subset of the d_i has a unique minimum valuation a. Translate t by 1/2^(a+1). This flips the sign of that minimum-valuation d and preserves every higher-valuation sign. Therefore the expectation of the product over that subset is zero. The finite Walsh inversion on {±1}^r gives the uniform distribution.

Necessity and exact covariance: with g=gcd(d,e), write d=ga,e=gb. By the measure-preserving map t↦gt, it suffices to consider coprime a,b. The L² Fourier expansion s_d(t)=(4/π)Σ_{j≥1 odd}sin(2πjdt)/j and sine orthogonality give
```
E[s_d s_e] = 0          if v_2(d)≠v_2(e),
E[s_d s_e] = g²/(de)    otherwise.
```
Indeed coincident frequencies require j=bm,k=am; odd j,k exist precisely when a,b,m are all odd. The surviving sum is (8/π²)/(ab) times Σ_{m odd}1/m²=π²/8. This computation is justified by L² convergence of the individual series and continuity of the inner product. Thus same dyadic depth gives strictly positive correlation and excludes pairwise independence.

**Consequences.** A consistent Hamilton path whose D_+∪D_- has one difference at each used dyadic depth survives with probability exactly 2^(−|D_+∪D_-|), even though its arc orientations are coupled. For any consistent path, selecting one difference from each occupied depth gives the upper bound 2^(−number of occupied depths); the true probability may be smaller, or zero. Every product of signs with an odd number of minimum-valuation factors has zero expectation, extending the same shift proof. The maximum number of independent clocks among 1,...,n−1 is exactly 1+floor(log₂(n−1)), attained by powers of two. Thus the exact phase law retains a logarithmic independent register rather than binom(n,2) independent arcs. This does not estimate all Hamilton path counts sufficiently to settle Chan–Pak.

## Independent exact order-five replay

With n=5, L=24, the nonempty shell cell counts and sums of H are:
```
K      0  1  3  4  5  6  7  9 10
cells  3  1  3  3  4  3  3  1  3
sum H  3  9 41 45 44 45 41  9  3
```
Hence the conditional means at K=4,5,6 are 15,11,15. Converse symmetry holds by t↦1−t, but does not imply unimodality.

Reproducible cell formula: for midpoint (2i+1)/(2L), s_d=(-1)^floor((2i+1)d/L). For every cell, compute H with the subset DP H(S,v)=Σ_{u∈S−v,u→v}H(S−v,u), H({v},v)=1. This uses integer arithmetic; the exact tie-free midpoint formula and the DP are enough to reproduce the table.

## Fresh archive and atlas links

- [General consecutive-cell induction](https://github.com/eliottcassidy2000/math/commit/34bc65f57aa11a277db497cb75780571a415e017): the actual physical cell decomposition supplies mass, rather than an observer's unweighted set of sign words.
- [Covariance rather than entropy at k=8](https://github.com/eliottcassidy2000/math/commit/13adfaa5b2a2accd3f619c358dbebc523de5e0b9): the exact sign covariance isolates precisely the dependence sectors; the independent dyadic subbank is an exact conditional computation, not an entropy heuristic.
- [Braid/eclipsed phase constraints](https://github.com/eliottcassidy2000/math/commit/27c5978b9de08dd7beff6fc668dcfc6f3468793d): one time coordinate carries multiple moving guards, and actual intersection mass is not the product of its marginals.
- [Exact versus noisy trace atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md): preserve the physical named difference before summing; a shell statistic discards it.

The next problem is a weighted path enumeration by occupied dyadic depths and their minimum-sector parity. The exact path support condition and the necessary/sufficient independent clock criterion are a start, not a claim of independent marginal phases for the complete tournament.

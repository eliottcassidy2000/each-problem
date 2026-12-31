# S4 transfer: primitive congruence carriers, compact density, and the margin bridge

[Archive S4](https://github.com/eliottcassidy2000/math/commit/a6836357fdb6e98f0e88de3a2e4321a855c38e10) conjectured factorization over dominant-runner strata and a bounded primitive dominance-irreducible core. A different compactification retains *all* integral relations, instead of the relative size of speeds. It does not require a bound on primitive irreducible cores (indeed consecutive M,...,M+k−1 have unbounded height and no dominance).

The [archived relation-height split](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/hypotheses/HYP-2599-lrc14-subtorus-relation-height-split.md), [density reformulation](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-527-lrc-lonely-density-reformulation-and-the-bounded-spread-compact-reduction.md), and [Giri–Kravitz](https://arxiv.org/html/2304.01462v2) are prior context. The latter studies maximum loneliness and the hierarchy of subtori. The following refinement tracks the modulus on *primitive* physical vectors and their Haar safe mass.

## 1. Exact marked closure

Fix k≥2, M≥1. Use signed ordered integer vectors v, with nonzero pairwise distinct absolute values, gcd(v)=1, and at least one coordinate divisible by M. Taking absolute values and reordering preserves the loneliness and measure; we use signed coordinates to retain the marked subtorus. Let μ_v denote Haar probability on its one-dimensional connected torus in (R/Z)^k.

The weak closure consists exactly of these original line measures and Haar probabilities on ALL connected subtori T of dimension ≥2 where no coordinate character e_i or e_i±e_j vanishes identically.

Proof: the Fourier coefficient at a∈Z^k is 1 if a·v=0, else 0. In any convergent subsequence each such bit is eventually constant. The limit's set of ones is a saturated sublattice A (if da lies in A, a lies in A), hence the Fourier coefficients identify normalized Haar on the connected annihilator T of A. All the excluded characters remain excluded. Rank-one limits are eventually the same line, since a finite basis of their annihilator eventually annihilates every v and primitive directions on a fixed line are unique up to sign. Conversely let T have dimension r≥2 and saturated tangent lattice Λ. The kernel Λ∩{x_1=0} is saturated, has rank r−1≥1, and contains a primitive ambient vector w. For every finite character list outside A choose λ in w+MΛ avoiding the finitely many corresponding hyperplanes, as well as the coordinate and equal-absolute-value hyperplanes. Such a coset cannot fit in a finite union of proper affine hyperplanes in its real span. Then λ_1 is a multiple of M, gcd(λ) is coprime to M because w is primitive, and division by gcd leaves a primitive allowable direction in T. Increasing the finite list exhausts the characters outside A. Thus these allowed lines converge weakly to Haar on T by Fourier approximation.

For 0<α<1/2 let L_α(T)=μ_T{x: ||x_i||>α for every i}. This measure is continuous on the closure: each coordinate projection is surjective, so the finite union of boundary level sets has Haar measure zero. Hence the infimum over admissible primitive lines is attained in this compactification. **If the infimum is zero then an actual admissible primitive line has zero strict safe measure.** Indeed a minimizing T of positive dimension has no strict safe point, since its nonempty relative open sets have positive Haar measure; and it contains an admissible line by the preceding construction. In particular, for the covering family M=14, individual strict safety at α=1/14 is equivalent to a uniform positive safe density. This is not a proof of either premise. Tight tuples have zero strict measure even if the non-strict conjecture holds.

## 2. Quantitative margin–measure bridge

For any such torus (including every primitive line), put δ=max(0,max_{x∈T}min_i ||x_i||−α). Then

δ^k ≤ L_α(T) ≤ min(1,2kδ).

The upper bound follows by covering the strict safe set by the k strips α<||x_i||≤α+δ (each coordinate marginal is uniform). If δ>0, let x* be a maximizer. The translate of the open sup-norm δ-ball about the origin is contained in the strict safe set. The product of the periodized tents f_δ(x_i)=(1−||x_i||/δ)_+ is nonnegative and supported in that ball (zero on its boundary). Its Fourier coefficients factor as δ sinc²(πmδ), hence are nonnegative and absolutely summable. Integrating over T selects precisely the annihilator A, giving at least the constant term δ^k. If δ=0 both bounds hold trivially.

This sharpens the [independent cube-partition bound](https://github.com/eliottcassidy2000/each-problem/commit/3420ca9033522216b42660f8bc075367a2af9d90) from ceil(1/δ)^(-k) to δ^k. A uniform positive density and uniform strict margin cannot be separated for the SAME physical predicate, though a cluster-window density and a different internal clearance can differ.

## 3. Explicit high-height conditional result

[Giri–Kravitz §3.4](https://arxiv.org/html/2304.01462v2), using their Lemma 3.2, shows under LRC for k−1 moving speeds that a primitive vector v with Euclidean norm V and V ω_(k−1) ε^(k−1)>1 has maximum loneliness at least 1/k−ε. Here ω_d is unit Euclidean d-ball volume. Taking ε down to (ω_(k−1)V)^(-1/(k−1)) gives, at α=1/(k+1),

L_α(v) ≥ [max(0, 1/(k(k+1))−(ω_(k−1)V)^(-1/(k−1)))]^k.

Consequently if V≥(2k(k+1))^(k−1)/ω_(k−1), then L_α(v)≥(2k(k+1))^(-k). For k=13 this is 364^(-13) conditional on the twelve-moving-speed conjecture. The height cutoff is about 364^12/(π^6/720); this is not a useful practical finite census, but it is explicit. Neither result assumes a bounded primitive core. It supplies the uniform measure side of the finite-height argument, rather than asserting a new general LRC theorem.

Independent review: the compactness, saturated-lattice congruence construction, Fourier tent inequality, and primary-source conditional height inequality were independently checked. The result proves a genuine equivalence and cutoff conditional on the stated hypothesis, not the strict positivity premise.

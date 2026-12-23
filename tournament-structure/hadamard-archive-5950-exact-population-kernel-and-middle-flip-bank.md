# S5950 — unmatched histogram kernel and an optimal physical middle-flip bank

Source [64-phase population tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot20_phase_tomography_20261209/README.md) proves the bipartite-forest criterion (at n=6, quarter-turn joint label nullity100; n=7 nullity3840) and [selective repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot20_phase_tomography_20261209/SELECTIVE-REPAIR.md) recovers any live population using exactly its cycle-rank number of extra scalars. [S5949](https://github.com/eliottcassidy2000/each-problem/commit/e7ccb6ec2349d44bdc7bb30d70efd98bc1c0b93f) certifies a large family of individual-phase lags, which does not imply forest recovery. Here we identify an all-order population kernel in a natural refinement and supply a physical flip bank that removes it. Work over real signed masses, equivalently characteristic zero.

Peer [Hardy's bilateral seam summary](https://github.com/eliottcassidy2000/each-problem/commit/3632a7d60d6341b9cb2a09994e6a46323006ead8), [Parmenides's full pair rank](https://github.com/eliottcassidy2000/each-problem/commit/666b7842d037181c3a18cbe9398eb9efe1507b9c), [Gauss's missing exterior directions](https://github.com/eliottcassidy2000/each-problem/commit/05e5eab592b8b5e0e9aedb719bca0ab6f44), and [S5948 degenerate trace precision](https://github.com/eliottcassidy2000/each-problem/commit/25c2933dfa0da46c8742a50f66f7c67454c68bb8) explain the distinction between a scalar output and a complete one-sided receiver.

## 1. One physical bit refines Q into reflection labels exactly

Use the disjoint-suffix chart of S5949, with top s bits a, their reflected partners b, middle z, 2≤s≤m, L=2^s, n≥5. Write R(a,b,z)=(b,a,Rz). All fixed chord positions of R lie in the middle; their count f=floor((n−1)/2)≥2. Coarser edge label Q merges under both complement C and reflection R. Reading Q together with the value of ONE fixed chord refines it exactly into the reflection orbit Q_R: R preserves that bit, C flips it. This is a physical paired label (not two unmatched marginal histograms). It is independent of the merged node label U, which is already constant on each R orbit.

Read two Q_R histograms at raw time offsets 0 and one odd top-suffix shift, without matching individual samples. The shift T:(a,b,z)↦(a+t,b,z) acts on Z/L with t odd. This is the native bit-address clock; it also describes the base-nine clock when s≤3 since its high increment is then constant odd. We do NOT assume this literal translation for the deeper affine clock.

## 2. Exact invisible populations: diagonal sum and antisymmetric middle

Let signed mass f(a,b,z) be in the kernel of both histograms. The first says f+f∘R=0, with fixed-point masses forced zero. The second then says f(a−t,b,z)=f(a,b−t,z). Since odd t generates Z/L, this is equivalent to
```
f(a,b,z)=h_z(a+b mod L),   h_(Rz)=−h_z.
```
Conversely these conditions directly make both histograms vanish (at fixed points h_z=0 since z=Rz). Not just two: **all raw translations confined to these top s bits have exactly the same combined kernel**. No arbitrarily long sequence of such observations breaks the diagonal address mode. This is a complete classification by named middle pair and named sum.

If the middle has r reflected pairs and f fixed bits (d=2s+2r+f), then the nullity is
```
β_R = L·(2^(2r+f)−2^(r+f))/2
    = L·2^(f+r−1)(2^r−1).
```
In direct graph terms the two involutions generate a translation (a,b)↦(a−t,b+t); for z≠Rz two orbits of length L join into a 2L-edge alternating circuit, each carrying one free scalar. For fixed z, the two involutions have fixed endpoints according as a+b is even or odd, so the components are paths of L edges, no lost scalars. The formula is consistent with the bipartite incidence rank, and isolates the exact live unresolved directions before testing extra merges.

At n5,s2 β_R=0; n6,s2 β_R=96 (the historical Q,U quarter bank loses100, so four are extra merging defects); n7,s2 β_R=3840 (same as historical joint bucket). Taking the largest disjoint suffix s=m, the refined raw lag reduces n6's nullity to zero, n7's to256. This exploits all-order structure rather than searching random lags.

## 3. Universal repair by actual named middle-chord flips

An additional physical operation flips middle mask F (subset of nonpath chords), leaving a,b and the Hamilton path untouched. Its Q_R histogram annihilates an existing diagonal-kernel mass exactly when
```
h_(z⊕F)(u)+h_(Rz⊕F)(u)=0 for all z,u
iff h_z(u)=h_(z⊕F⊕RF)(u) for all z,u.
```
The second form uses h_(Rz)=−h_z. Fixed positions in F cancel. Thus each additional histogram tests only the paired-flip vector F⊕RF, one binary coordinate for each of the r reflected middle pairs.

Let W⊂F₂^r be the span of these paired-flip vectors, rank w. Label z by f fixed bits, its pair differences d∈F₂^r, and one chosen bit b₀∈F₂^r on each pair. A paired flip adds its vector to b₀ while preserving d and the fixed bits; R sends b₀↦b₀+d. The remaining unknown h for each sum and fixed-bit assignment is constant on W cosets and antisymmetric under translation by d. If d∈W it must vanish; otherwise the quotient cosets pair off, each pair giving one degree of freedom. **Exact residual nullity after any such middle-mask histogram bank is**
```
β(W) = L·2^f · (2^r−2^w) · 2^(r−w−1),     w<r;
β(W)=0, w=r.
```
This is independent of the actual nonzero mask weights, but depends on their rank in the specified paired-flip chart. Hence exactly r more physical middle-mask histogram views are necessary and sufficient within this bank. Choose one chord from each reflected middle pair: the difference vectors form the standard basis. A rank-deficient bank leaves a definite nonzero antisymmetric population; it is not a counting argument that assumes generic columns. This repairs every order, with two raw arithmetic histogram views, one R-resolving bit per tagged sample, and r named physical flip views. It is a distinct measurement model from raw time lags alone, and from the source's smaller optimal scalar support-adaptive repair.

If instead only additional scalar readings are allowed, β_R is the exact minimum on full support. One convenient set: for each nonfixed middle pair and each sum u, obtain the mass of the phases with a+b=u on one chosen orientation z. On the nullity space that is L h_z(u), giving a diagonal receiver. No additional global search of all lags or pair matching is required. On a sparse support the original selective repair may need fewer; we claim the full-support optimum and the exact full-histogram mask rank here.

## 4. Finite and scope checks

Literal union-find on the raw Q_R two-time multigraph checked every s=2,...,m at orders5–7:
```
n5 s2:0
n6 s2:96, s3:32, s4:0
n7 s2:3840, s3:1792, s4:768, s5:256.
```
All nullities agree with the formula. Independently enumerated all F₂ subspaces W for r≤5 (465 spaces) and checked the quotient antisymmetric-pair count for every d. These are exact rank checks; the closed form proves all orders. Characteristic two can introduce further aliasing after middle-mask observations and is not included in this real-population theorem.

This achieves a deterministic all-order mixture-recovery design with a clear separation of native time transport and physical chord flips. It names precisely how the middle phase must be measured; it does not prove some two unrefined joint histograms are a forest at every order, and does not prove a Chan–Pak, Collatz, or analytic number-theory target.

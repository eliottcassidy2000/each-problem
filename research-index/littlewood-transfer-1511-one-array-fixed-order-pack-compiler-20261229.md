# Transfer 1511 — one-array evaluation/Möbius compiler for fixed odd-pack order

The pinned manifest anchor [Kind Pasteur Apr16 S1](https://github.com/eliottcassidy2000/math/commit/6e52fe252f753a020cd8edf3bdfe1a075a38679b) only untracks reproducible binary files. The substantive same-session source is [n23 exact decomposition, 8 GB barrier](https://github.com/eliottcassidy2000/math/commit/f579f6e23679474ab95bdca3c839863de3c18c5a); earlier [n21](https://github.com/eliottcassidy2000/math/commit/a1912c9c4d235729c4e3a8994fcecf60c69624c4) and [Paley/cyclic census](https://github.com/eliottcassidy2000/math/commit/05db30c87285319e98db09891af5aeedde713489) are its other commits. This transfer addresses its stated n25 memory problem, without claiming an executed crossover result.

Let C(U) be the number of directed odd simple cycles on exact support U⊆V, as in the [ranked-zeta exact compiler](https://github.com/eliottcassidy2000/each-problem/commit/bc2625aa3536124cc9de593f70deb70849db136b). Write α_k for the number of unordered packs of k vertex-disjoint cycles. For each W define B_W(t)=Σ_{U⊆W} C(U)t^{|U|}.

Define a size-aggregated polynomial G_s(t)=Σ_{|W|=s} B_W(t)^k for s=0,...,n. Then
**k! α_k = Σ_{d=0}^n Σ_{s=0}^d (−1)^{d−s} binom(n−s,d−s) [t^d]G_s(t).**

Proof: for a given union S of size d, the number of ordered k-tuples with exact union S and sum of sizes d is [t^d]Σ_{W⊆S}(−1)^{|S−W|}B_W(t)^k. Inclusion-exclusion excludes every tuple with a smaller union, and equality of sum of sizes with union size forces disjoint supports. Sum over all |S|=d; each W of size s occurs in exactly binom(n−s,d−s) such subsets. Divide by k! (the ordered pack multiplicity) and sum d.

## Modular evaluation algorithm

Choose a prime ℓ>kn and ℓ>k. Work mod ℓ. For each of kn+1 distinct field points a, build ONE array F[U]=C(U)a^{|U|}. In-place subset zeta transform makes F[W]=B_W(a). Aggregate one pass over W, adding F[W]^k to slot s=|W|. Save the n+1 resulting values G_s(a), discard/reuse F, move to next point. Each G_s has degree≤kn; interpolate it uniquely from the kn+1 points. Extract coefficients for the boxed formula, and divide by k! mod ℓ.

For fixed k this requires O(k n²2^n) field operations for the zeta sweeps, plus polynomial interpolation work (naive O(k² n³) for n+1 polys using common-point interpolation). It stores O(2^n + k n²) field elements plus the cycle-count input C, rather than holding n full zeta layers. The input C can be read one pass per evaluation. At n25 a uint32 field array has 2^25×4 bytes =128 MiB, versus the archive's 20.9 GB three-ranked-array estimate; even holding C in another 64-bit array uses only 256 MiB for that input (larger exact C may be stored on disk or reduced modulo ℓ). Runtime is still exponential, and this is a memory/time trade, not a performance benchmark.

Every pack extends uniquely to a permutation with those nontrivial directed cycles and fixed remaining vertices, so α_k≤n!. Thus use distinct primes ℓ_i>kn with product >n! for unconditional exact CRT recovery, independent of estimated α magnitudes. Alternatively a separately verified integer bound on H(T) gives α_k≤H(T)/2^k. The archived n23 counts can be audited with either guard; this transfer does not certify the predicted α₃/α₂ crossing near31.

Three archive lenses: [S1 subset convolution and memory barrier](https://github.com/eliottcassidy2000/math/commit/f579f6e23679474ab95bdca3c839863de3c18c5a), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The [interval-assisted CRT](https://github.com/eliottcassidy2000/each-problem/commit/39935b517b7f2388b7a751e5b75fdd295d5da221) similarly uses a certified integer range to recover rather than guess magnitude. Exact theoretical compiler only; no large-order run asserted.

Independent review PASS: use per-polynomial Newton interpolation (or streamed Lagrange basis vectors) to achieve the stated storage without retaining all bases; 42 seeded boards, 72 fixed-k modular evaluation/interpolation checks against rooted exact pack recurrence at ℓ=1009, all passed.

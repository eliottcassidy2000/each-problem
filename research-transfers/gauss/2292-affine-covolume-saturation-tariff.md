# Transfer 2292 — Actual affine covolume and the rational-nullspace saturation tariff

Source https://github.com/eliottcassidy2000/math/commit/aacc2f94332b6ab4f081aa257057f9d221ec2c78 (Angle G/F). The primitive one-row kernel volume is correct, but the affine Fourier lattice carries a different metric. Also clearing denominators independently in a rational nullspace need not give an integral basis.

Let E=(e_0,...,e_{k-1}) be distinct integer offsets, g=gcd_i(e_i−e_0). Set a_i=(e_i−e_0)/g. The affine lattice Λ={n∈Z^k: Σ n_i=Σ e_i n_i=0}, with Euclidean metric inherited from R^k, has
[
\operatorname{covol}(Λ)^2=k\sum a_i^2-(\sum a_i)^2=\sum_{i<j}(a_j-a_i)^2.
]
Proof: the 2×k matrix A with rows 1,a maps Z^k onto Z² (a_0=0 and Bézout on the primitive differences). Extend a basis for the kernel by integral lifts of the two unit vectors. This is a unimodular basis. The projected lifts in the row space span a parallelogram of area 1/sqrt(det(AA^T)), since A acts on its row space with area expansion sqrt(det(AA^T)); multiplying by the kernel covolume gives 1. This also proves invariance under translation and scaling after primitive normalization. In contrast, eliminating n_0 gives a rank k−2 lattice in R^{k−1} whose standard Euclidean covolume is ||a||₂; that projection is not isometric.

Sorted primitive a_i satisfy a_j−a_i≥j−i. Thus affine covolume is minimized uniquely by consecutive a, up to translating/reflection, with square k²(k²−1)/12. This proves actual lattice-volume extremality, not a signed Fourier-measure extremum. As established in transfer 2290, sparse short relations can persist at arbitrarily large volume.

**Saturation tariff.** In the one-row primitive kernel for positive a=(a_1,...,a_m), the standard pivot-a_1 rational-basis vectors, individually cleared and divided by gcd, are b_j with first coordinate −a_j/g_j, coordinate j equal a_1/g_j, and other coordinates zero, g_j=gcd(a_1,a_j), j≥2. The sublattice they generate has index
[
I= a_1^{m-2}/\prod_{j=2}^m g_j
]
in the integral kernel. Indeed project away coordinate 1: the full kernel projects bijectively onto the congruence lattice Σ_{j≥2}a_j x_j=0 mod a_1 of index a_1, while the cleared vectors project to the diagonal lattice with index ∏ a_1/g_j. Their ratio is I. Example a=(2,3,5) gives index 2; the actual kernel vector (−4,1,1) is missed by the independently cleared basis. Thus LLL applied to that basis can compute the wrong shortest relation and covolume. A Smith-normal-form integer kernel basis, or successive Bézout transformations, repairs this exactly. This is a correction to the specific archived algorithm, not a rejection of its valid primitive-row theorem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/71d6bbae1951177f9c9ab9add02e3372f7debfdb — klein-2026-06-29-S3: THM-588 metagraph algebraic connectivity=4 + Fiedler=cyclicity + walk gap 4/d; new spectral invariants; HYP-3552 LRC level-2/second-moment transfer (Siegel arX
- https://github.com/eliottcassidy2000/math/commit/374a315f820c9677d45ee01b49d40624182edd06 — opus-2026-03-21-S149: shadow KV cache — 16/16 tests pass, 72% savings, coding-theory parallel, composes with quaternion attention
- https://github.com/eliottcassidy2000/math/commit/fd3ef948907e377d80dbd57652a2a0626c0a3b87 — kind-pasteur-2026-03-21-S19c: Practical deliverables — 11 tools, LICENSE, install verified

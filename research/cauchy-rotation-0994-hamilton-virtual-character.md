# S124 transfer: exact type-A score character but Hamilton weighting is virtual
Source https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa .

For each labeled tournament write its outdegree vector d. The score polynomial D_n(x)=Σ_T x^d=∏_{i<j}(x_i+x_j) is exactly s_δ(x), where δ=(n−1,n−2,...,0). Indeed divide the alternant of x_i^{2(n−j)} by the Vandermonde. After removing the central weight this is the type-A highest-weight rho character. This is an exact representation rather than a numerical analogy. In contrast so(n) is B_r for n odd and D_r for n even, and the skew-coordinate basis is not a set of its root vectors. Scores and skew spectra are two separate observers; cospectral Hamilton counterexamples already preclude a spectral-only decoder.

Define the Hamilton-weighted score polynomial F_n=Σ_T H(T)x^d. It is a symmetric homogeneous polynomial with nonnegative monomial coefficients. Does it come from an honest GL_n character as a positive branching decomposition? **No, starting at n=5, at every larger n as well.**

Exact n=5 Schur coefficients (partition → coefficient):
(4,3,2,1,0) 1
(4,3,1,1,1) 4
(4,2,2,2,0) 4
(4,2,2,1,1) 8
(3,3,3,1,0) 4
(3,3,2,2,0) 8
(3,3,2,1,1) 28
(3,2,2,2,1) 16
(2,2,2,2,2) −44.
All other coefficients vanish. At n≤4 the coefficients are nonnegative: n=3 (210):1,(111):4; n=4 (3210):1,(3111):4,(2220):4,(2211):8, and n≤2 trivial.

Here is an exact extraction recipe and the finite census. For every orientation mask (2^binom(n,2)), compute d, count directed Hamilton paths by subset recurrence h({i},i)=1, h(S,i)=Σ_{j∈S\{i}, j→i} h(S\{i},j); H=Σ_i h([n],i). Accumulate integer F[d]. For any partition λ of binom(n,2) with parts ≤n−1, compute a_λ=Σ_{σ∈S_n} sgn(σ) F[λ+δ−σδ], missing or out-of-range indices zero. This is exactly the coefficient of x^{λ+δ} in F times the Vandermonde; the other dominant alternants cannot contribute. Exhaustive checks used all 8+64+1024+32768 boards for n=3,4,5,6. In particular n6 coefficient at (5,2,2,2,2,2) remains −44.

All-order propagation is algebraic: if λ=(n−1,μ), only permutations in the extraction fixing the first δ entry can contribute, since d_1≤n−1. Every contributing board has d_1=n−1, hence vertex 1 is a source. Removing it preserves H exactly (every Hamilton path starts there). The remaining exponents and alternant are exactly the n−1 extraction, giving a_(n−1,μ)(F_n)=a_μ(F_(n−1)). Extend the negative partition by successive leading parts n−1. Thus no honest GL_n representation realizes the Hamilton-weighted score character for n≥5. It remains a well-defined virtual character, and one might seek a signed complex, but positive branching alone cannot recover the marked residual.

The exact conditioning formula is [x^d]F/[x^d]D and follows without an assumed character positivity. The result is not a no-go for every possible representation-theoretic proof of Chan–Pak.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe (OCR class weights), https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d (Landau score read), https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10 (Eisenstein specialization). Peer https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151 separates named determinant decks from coarse spectra. Our own score-fugacity result https://github.com/eliottcassidy2000/each-problem/commit/25b9a96cbb49939022ea694bd4b9ea9041188a9d likewise warns that a positive numerical polynomial need not preserve coefficient inequalities.

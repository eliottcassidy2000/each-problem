# Transfer 459 — row/column versus symbol symmetry in the A242095 family

Source [Opus S51](https://github.com/eliottcassidy2000/math/commit/df9f69a7a0b1ba69a35168d840dea11aac29e729) extends the k-ary matrix count tables. [OEIS A242095](https://oeis.org/A242095) counts n×n k-symbol arrays modulo independent row, column and symbol permutations, while [A246106](https://oeis.org/A246106) retains the symbols. The diagonal A091058 has k=n. We separate their first symmetry scales.

Let A(n,k) denote A242095 and R(n,k)=(n!)² k! A(n,k)/k^(n²). This is the expected stabilizer size of a uniform labelled array. For fixed k≥2,

R(n,k)=1+2 binom(n,2) k^(−n)
 + [4 binom(n,3)+6 binom(n,4)+k² binom(n,2)²] k^(−2n)
 + O_k(n^5 k^(−35n/16)).

The row/column-only count has precisely the same normalized expansion; the difference between the two normalizations is O_k(exp(−c_k n²)).

Proof. For row permutation σ, column permutation τ and symbol permutation ρ, the cell orbits have lengths ℓ. On each such orbit the initial symbol must be fixed by ρ^ℓ, and its choice determines the entire orbit. Divide the product of these fixed counts by k^(n²). This recovers the classical partition Burnside expression in a named-orbit form.

When ρ=id, loss is n²−number of cell orbits. One row or column transposition has loss n and multiplicity 2 binom(n,2). A single row/column 3-cycle or double transposition has loss 2n and multiplicities 4 binom(n,3),6 binom(n,4). A simultaneous row and column transposition moves 4n−4 cells in 2-cycles, giving loss 2n−2 and multiplicity binom(n,2)². A single 4-cycle has loss 3n, negligible here. If r and s sites are moved by the row and column permutations, the number F of fixed cells is (n−r)(n−s), so orbit loss is at least [n(r+s)−rs]/2. For 5≤h=r+s≤n/2, rs≤h²/4 and loss≥7nh/16. The number of pairs of permutations on h moved row/column locations is at most (h+1)n^h; summing this geometric tail gives O(n^5 k^(−35n/16)). For h>n/2, loss is quadratic (use h≤2n and rs≤h²/4), making the (n!)² bound harmless.

If ρ≠id there are at most k−2 fixed symbols. For h≤n/2, F≥n²/4, giving a factor at most ((k−2)/k)^F in addition to the cell loss. The fixed-k total is exponentially quadratic, even after the factorial permutation bound; for large h use only the quadratic cell loss. For k=2 the fixed-cell factor is zero. This proves the fixed-alphabet claim.

## Diagonal reversal
When k=n the dominant symmetry is instead a transposition of **symbols**, with no row or column change:

R(n,n)=1+binom(n,2)(1−2/n)^(n²)+O(n³ e^(−3n)).

For row and column identity, a symbol permutation with support b fixes an array with probability (1−b/n)^(n²)≤e^(−bn). Summing at most n^b choices for b≥3 gives the error. For nontrivial cell action with h≤n/2, the fixed cells F≥n²/4 give symbol support b a penalty exp(−bF/n). Summing over the n^b possible symbol permutations is bounded by 2 for large n. The cell loss gives n^(−7nh/16) and there are at most (h+1)n^h pairs; h≥2, so this is superexponentially small compared with exp(−3n). For larger h the quadratic cell loss absorbs even (n!)³. This proves the diagonal asymptotic. Its first correction is ∼ e^(−2)binom(n,2)e^(−2n). In contrast, a row transposition probability n^(−n) is much smaller.

Thus the same alphabet quotient is asymptotically invisible for fixed k but supplies the dominant first correction on A091058. This is an expected-group-order expansion, not a probability expansion for nontrivial stabilizers.

Three archive lenses: [pure-cluster subsumption and residual ratio](https://github.com/eliottcassidy2000/math/commit/9f80fae84ddeed7fc71285323c202892a1012bd6) motivates separating small support from the quadratic tail; [tail collapse to finite census](https://github.com/eliottcassidy2000/math/commit/96c9427408a97be767934aab31a6d13a8b4c41d2) is analogous to the finite small-support sectors; [converse involution symmetry](https://github.com/eliottcassidy2000/math/commit/26c070fd3cb58befa40711b70ec7ea0144b63b2e) distinguishes group actions from actual fixed points. [Euler's exact second probability correction to the two-graph Burnside mean](https://github.com/eliottcassidy2000/each-problem/commit/5b7326dd8de59c6169c143e75d4748ca250e1eab) thread shows the distinction between first moments and overlapping symmetry events.

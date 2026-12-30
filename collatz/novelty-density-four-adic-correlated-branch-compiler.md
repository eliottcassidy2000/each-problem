# Exact 4-adic side-entry compiler for the shortcut novelty density

Continue [the clock conversion and shielding proof](https://github.com/eliottcassidy2000/each-problem/commit/c987af4b9da0faa33cd3e29680f9e413803aab23). Write G for the maximum legal inverse gain under T, on ternary Haar roots, as in [Paper 178/v1, Theorem1 and Eq.3](https://rstation.ai/problems/collatz/papers/178/v1). We derive an exact three-branch approximation with error less than 0.005 percentage points.

If v≡0 mod3, only the doubling inverse E is possible at every step, so G(v)=1. If v≡2 mod3, O(v)=(2v−1)/3 is legal and has gain3/2>1. The only undecided shell is v≡1 mod3.

On this shell the first odd inverse must be preceded by 2j+1 even inverse letters, j≥0. Its total gain is g_j=3/4^(j+1) and endpoint
    w_j=(4^(j+1)v−1)/3.
Set w=w_0. Under conditional ternary Haar measure on v≡1, w is Haar-uniform and w_(j+1)=4w_j+1. Any inverse word either consists entirely of E or begins with one of these prefixes. Consequently, pointwise,
    G(v)=max(1, sup_{j≥0} (3/4^(j+1)) G(w_j)).
In particular, using the natural-density theorem,
    d(R_T)=1/3+(1/3)π{w: G(w_j)≤4^(j+1)/3 for every j≥0}.
This is a joint condition on a **single** ternary orbit w,4w+1,16w+5,…, not independent G samples. It is the literal 4-adic side-entry clock: each increment of j pays two inverse-even letters and changes the intermediate state by 4w+1.

Let D_J be the right side retaining only j=0,…,J−1. Since every iterated affine map w→4w+1 preserves ternary Haar, the omitted tail is bounded via the squared-gain inequality:
    0≤D_J−d(R_T)≤(1/3) Σ_{j≥J} (3/4^(j+1))²
                    =(1/5)16^(-J).
Thus J=1,2,3,4 cost at most 0.0125, 0.00078125, 0.000048828125, 0.0000030517578125 in density units. For the ordinary clock each error halves under the earlier exact conversion.

This reduces a potentially unbounded choice of first side entry to three named correlated branches for a <0.005 percentage point truncation, but does not yet evaluate the three joint G inequalities themselves. Subsequent continuation still needs a genuine all-time bound.

Archive transfer: [signed first-side entry](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/collatz-first-side-entry-odd-ascent-ternary-ferrers.md) keeps the first deviation explicitly; [curried ternary address](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/curried_ternary_addresses_euler_zeckendorf_collatz_20261209.md) separates free chronological words from commutative coordinates; [guarded ternary Ferrers slots](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/guarded_ternary_ferrers_decimal_metagraph_collatz_20261209.md) retains a fixed digit and the branch origin. Here the shared affine phase is the required mark. No assumption of branch independence, and no ordinary Collatz convergence claim.
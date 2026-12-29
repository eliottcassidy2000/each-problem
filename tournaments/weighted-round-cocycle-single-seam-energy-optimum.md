# Every weighted strong round quotient has a single optimal integral seam
2026-12-29. Extends [carousel winding energies](https://github.com/eliottcassidy2000/each-problem/commit/ffa71ad11e83eff439746e95979edf55ba87881c) and [Euler's weighted-module reduction and three-module law](https://github.com/eliottcassidy2000/each-problem/commit/ef484bb2eba5685575a1df108fd322092b3c6150). This solves the weighted integral Lp-energy question for every strong round quotient; the weighted support-only (p=0) problem is distinct.

**Theorem.** Let Q be a strongly connected round tournament with cyclic order i mod n and positive vertex weights w_i (in particular sizes of substitution modules). Give arc i→j weight w_i w_j. Among all integral cocycles normalized to winding +1, every minimizer of weighted L1 energy is a single 0/1 seam cut. The minimum is the lightest seam, and exactly the same seams minimize weighted p-energy Σ w_i w_j |ω(e)|^p for every p≥1. The real L1 minimum equals the integral minimum. The weighted support-only minimum is not claimed here.

## Lift and neighbor windows
Use the circular lift to Z. Every vertex i has consecutive outneighbors i+1,...,f_i, where f_i=i+d⁺(i), and all remaining inneighbors occupy the preceding interval f_i−n+1,...,i−1. In a strong round order, i→i+1 always. Furthermore f_i is nondecreasing: if f_i>f_(i+1), the vertex k=f_i would be beaten by i but beat i+1, and consecutive outneighbors of k around the circle would force k→i before k→i+1, contradiction. We have f_(i+n)=f_i+n.

The canonical seam cocycle is 1 if an arc wraps around its chosen cut and 0 otherwise. It is a normalized primitive cocycle: every legal transitive two-path has increasing lifted vertices before a full turn (the second vertex cannot point across the first, by the round interval), and two paths with same forbidden endpoint have the same lifted endpoint. Thus the seam has the required additive relations and evaluates one on the unit-step directed cycle. By H1=Z for the strong round quotient, any integral normalized cocycle is this seam plus an integral gradient. Equivalently choose integer heights H_i with H_(i+n)=H_i+1; its coefficient on a lifted forward arc i→j is H_j−H_i. Every such lift represents a normalized cocycle.

The physical incident neighbor set of any i is a full window of n consecutive lifted sites W_i=[f_i−n+1,f_i], omitting i. Its weights are periodic, w_(i+n)=w_i.

## Local monotonicity improvement
For an integer level ℓ put σ_u(ℓ)=+1 if H_u>ℓ, and −1 otherwise. Define
```
D_i(ℓ)=Σ_(u in W_i, u≠i) w_u σ_u(ℓ).
```
The full-window sum including i is nondecreasing from W_i to W_(i+1) at fixed ℓ: because f_(i+1)≥f_i, every removed left site is replaced by its translate +n of equal weight whose height is one higher. If H_i>ℓ≥H_(i+1), omitting the two own sites therefore gives
```
D_(i+1)(ℓ) − D_i(ℓ) ≥ w_i+w_(i+1) > 0.
```
This comparison is exactly where the product form of arc weights matters.

Suppose the lift has an adjacent descent H_i>H_j, j=i+1. Consider lowering H_i along its entire residue class by one, or raising H_j along its entire residue class by one. The changes in weighted L1 energy are respectively
```
w_i D_i(H_i−1),     −w_j D_j(H_j).
```
Indeed changing a height by one only changes the threshold crossing at that level on each incident arc. The formulas hold whether that arc points in or out, since absolute differences are symmetric. Because H_i−1≥H_j, the function D_i is nonincreasing in its level, so D_i(H_i−1)≤D_i(H_j). The window inequality at ℓ=H_j now implies D_j(H_j)>D_i(H_i−1). It is impossible for both displayed energy changes to be nonnegative. Thus every adjacent descent admits a strict one-site L1 improvement.

An integral minimizer exists (up to additive shifts of all heights), since a connected finite graph with positive weights bounds every potential difference on an energy sublevel. At a minimum there can be no adjacent descent. A nondecreasing integer lift with H_(i+n)=H_i+1 has exactly one step of +1 per period and all other increments zero. It is exactly a seam. This proves all integral L1 minimizers are lightest seams. Conversely any lightest seam achieves the minimum. For integral p≥1, |k|^p≥|k| for integer k and every seam has coefficients 0/1, so the whole p-energy statement follows, including equality characterization.

Finally for any real height lift, round via H_i^θ=floor(H_i+θ) with θ uniform on [0,1). It preserves H_(i+n)^θ=H_i^θ+1 and for each pair E_θ|H_j^θ−H_i^θ|=|H_j−H_i|, because rounding is order-preserving and the expected signed difference equals the original signed difference. Thus some integer rounding has L1 energy no greater, proving equality of real and integral L1 minima. Higher real p-energies need not share integral minima, as the unequal three-module example demonstrates.

By Euler's exact representative-copy reduction this proves physical integral Lp optimality for arbitrary module substitutions of a strong round quotient as well: select uniform representatives (expected cross energy equal, internal cost dropped) and lift back a quotient minimizer. It does not assert every physical minimizer is module-constant. Weighted p=0 support is a separate nonconvex question: |k|^0 for nonzero integer k does not bound |k|, and this descent comparison was for L1. No universal H2, Hardy, or Chan–Pak proof follows.

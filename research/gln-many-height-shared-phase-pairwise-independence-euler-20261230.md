# Shared-phase rounding approaches one half for long distinct integer tapes

Let A be any set of m≥2 distinct integers. Let G_A(t) be the largest cyclic gap in {at mod 1:a∈A}, and g(A)=min_t G_A(t). The worst shared-phase rounding tolerance, allowing a common scalar shift and separate integer lifts, equals (1−g(A))/2.

**Theorem.** For every such A,
g(A) ≤ 2/(√m+1), hence the rounding tolerance is ≥1/2−1/(√m+1).
The bound is uniform in the heights and does not require a finite enumeration or assumptions about their greatest common divisor.

Proof. Choose independent uniform t,s in the torus R/Z. Fix a window length 0<l<1, and let X count the points at+s mod 1 in [0,l). Each has probability l; for distinct a,b the pair (at+s,bt+s) is uniform on the two-torus since the integral linear map has nonzero determinant a−b and is surjective. Therefore
E X=ml, E X²=ml+m(m−1)l².
Cauchy–Schwarz applied to X= X 1[X>0] gives
Pr[X=0] ≤ (1−l)/(1+(m−1)l).
For fixed t let e_l(t) be the measure in s of empty windows. If the cyclic gaps are g_i, then e_l(t)=Σ_i (g_i−l)_+ (duplicate points contribute zero gaps). In particular G_A(t)≤l+e_l(t). By integration there exists t with e_l(t)≤(1−l)/(1+(m−1)l); equivalently the infimum of G is at most l plus this fraction. Choose l=1/(√m+1): the fraction is exactly l, proving the claim. The largest gap is continuous in the underlying phase (including coincidences), so its minimum is attained. QED.

For m≥23 this improves the earlier four-height 9/28 and five-height >11/34 universal lower bounds (check m=23: 1/2−1/(√23+1)>11/34). For a target tolerance 1/2−η, m≥(1/η−1)^2 suffices. This concerns the mathematical shared-phase model only, not arbitrary GLn Rounds or nearSpan.

The proof directly instantiates the user's pigeonhole/information-budget idea: two physical heights have independent uniform shifted phases even though the entire tape is governed by only two real variables. Counting empty windows converts a second moment into a bound on a named maximum gap. It differs from replacing the shared phase by m independent phases. It also complements Hadamard's exact small-height reduction, and the earlier five-height proof at https://github.com/eliottcassidy2000/each-problem/commit/5aede1f8dc7eac2a5e9459b7943f1bc0e16c0a29.

Archive lenses: anchored spread residual (https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4), corrected second-moment ledger (https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15), degree-dependent moment detection (https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). These motivate retaining the common shift and physical empty interval before using a moment bound.

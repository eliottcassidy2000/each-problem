# Transfer 330 — exact rooted Claim B, including an arbitrary reciprocal-arc defect invoice

[Opus S4c](https://github.com/eliottcassidy2000/math/commit/3f8c8e676e3d224ffa1ee0d57ddd4c79db0b1122) isolated Claim B as a standalone alternating Hamilton-path identity. The [S4 transfer](https://github.com/eliottcassidy2000/each-problem/commit/a900d3c3003c4515f296caee8be738f8b3e24904) and [S4b marked tensor](https://github.com/eliottcassidy2000/each-problem/commit/4341b45d004d191ef7cdc56ccbe245a4b28f94db) have shown rooted reciprocity for opposite weights summing to c. We now give a literal error certificate for any directed weighted board, even with absent or double arcs.

Let A be arbitrary zero-diagonal weights over a commutative ring, U=A+A^T−c(J−I), squarefree support variables D=diag(x_i), r=(I−AD)^−1 1, l=(I+A^TD)^−1 1, F=1+cP with P the total nonempty path series. Define B_v=x_v r_v, E_v(−x)=−x_v l_v, as before.

**Identity.** For all marked v,
```
F(−x) B_v(x)+E_v(−x)
  = x_v [(I−AD)^−1 U D (I+A^TD)^−1 1]_v.
```
At U=0 and c=1, extracting support W gives precisely S4c Claim B:
```
Σ_(S⊆W−v) (−1)^|S| H(S) h_start(W−S,v)
 = (−1)^(|W|+1) h_end(W,v),
```
including H(empty)=1. At arbitrary c its only change is the coefficient c on each nonempty S. The full equation holds in every characteristic; it does not require division by c or logarithms.

## Proof

Put M_0=I−AD−cD+c JD, M=M_0+UD=I+A^TD. The squarefree identity (I−AD−cD)(I+cD)=I−AD yields M_0^−1 1=(I+cD)r/F even when A is not reciprocal. Hence
```
F l=(I+cD)r−M^−1 U D(I+cD)r.
```
Multiplying component v by x_v eliminates the cD terms. This proves F(x)E_v(−x)+B_v(x)=x_v [M^−1 U D r]_v. Apply it to the transpose matrix (P is unchanged since reversing paths exchanges starts and ends), then replace x by −x. The displayed claim follows.

## Physical meaning of the invoice

For any marked support, expand the right as a sum of two disjoint simple paths joined by one named bridge. First path starts at v, ends at a; second path ends at b and is read backwards, with sign (−1)^(its length in vertices−1). Charge the bridge U_ab exactly once. Only pairs with reciprocal defect contribute. In a simple tournament U=0; for a complete 0/1 directed board with both arrows permitted, a missing pair charges −1 and a double pair +1 at c=1. The arbitrary remaining graph is kept whole in the two path registers: this is not a linear perturbation approximation even when there are many bad pairs.

Degree two on support {v,w} already reads the entire U_vw, so the literal family of all marked Claim B residuals vanishes iff every reciprocal sum equals c. This is a stronger diagnostic than a cancellation on just the full support. The signed terms may cancel at larger size; one missing arc cannot in general be inferred from an unmarked sum.

Where Chan–Pak positive count constructions use a complete reciprocal carrier, the identity proves that their path-start/end boundary conversions have no omitted defects. It does not supply an all-odd realization or imply square-sum graph existence.

## Exact replay

76800 coefficient checks: n=2,...,7; 100 arbitrary independent signed matrices per size; c=1,...,4, weights from seed 91063, update seed=(1664525 seed+1013904223) mod2^32 and weight seed mod7−3. Independent endpoint DP counts B_v,E_v on every subset and paths with prescribed start v and end a. For each support and start v, compare direct alternating subset sum plus E_v(−x) with the two-leg signed defect invoice using all disjoint partitions t,r and actual bridge U_ab.

Archive lenses:
- [S452 circular-neighbor lift](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59375-L59385) retains two named adjacent gaps, not just point count; here one named bridge is the elementary missing reading.
- [Six-rung peel-ladder saturation](https://github.com/eliottcassidy2000/math/commit/1ce03ffa8295e31aa55e3e52f6d2c76e91cf8836) isolates the exact integer bump instead of extrapolating strictness.
- [Reflection-even cubic register](https://github.com/eliottcassidy2000/math/commit/03ffc1c68aaa4e9439ffaa906aaab3587bc853ed) separates a fixed locus from cancellation outside it; reciprocity gives the fixed locus here.
- [Peer seven-path residual](https://github.com/eliottcassidy2000/each-problem/commit/cba17818f73431c70b381b155f98a6ae779daa71) shows a distinct missing support mark from fiber returns. The direct bridge detects absent reciprocity, not noninjective counting. Both require a literal named seam rather than a scalar spectral read.

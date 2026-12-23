# S100 continuation: every positive larger-multiplier periodic basin is excluded

Source [S100 selective valuation conjugacy](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session100_selective_collatz_targets_20261029), especially the [integer sidecar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session100_selective_collatz_targets_20261029/bijections/VALUATION_CONJUGACY_AND_INTEGER_SIDECAR.md). The source excluded all prehistories of the specific positive 5x+1 orbit 13→33→83→13 because its 3-decoding has denominator101. The following excludes every positive larger-multiplier periodic basin, without enumerating cycles.

## 1. All-word two-chart theorem

Let b,c be odd positive integers with c>b+1. For a positive odd integral b-source n₀, let n_j be its genuine accelerated orbit with valuations a_j≥1, S_j=Σ_{i<j}a_i. Define a second real chart on exactly the same named word by the affine recursion y_{j+1}=(cy_j+1)/2^{a_j}; do not claim that an arbitrary real y has these valuations.

For every j,

    2^{S_j} n_j = n₀ ∏_{i<j}(b+1/n_i),
    2^{S_j} ≤ n₀(b+1)^j.

Thus the real series

    z₀=−Σ_{j≥0} 2^{S_j}/c^{j+1}

converges absolutely, is negative, and has a geometric truncation error ≤n₀/c · ((b+1)/c)^J/(1−(b+1)/c). For every tail of the word define z_j by the same formula starting at j. This is a coherent negative real chart: z_{j+1}=(cz_j+1)/2^{a_j} and

    y_j = (c^j/2^{S_j})( y₀−z₀ ) + z_j.

The error term after dividing by c^j/2^{S_j} is the vanishing omitted tail of the original convergent series. Consequently the **exact asymptotic coefficient** is

    lim_{j→∞} 2^{S_j}y_j/c^j = y₀−z₀.

For any y₀>0 all y_j are positive and y_j≥(y₀/n₀)(c/(b+1))^j, directly from the positive affine recurrence. Thus if the same valuation ray decodes to a positive integral c-source, its native c-orbit tends to infinity at least exponentially. In particular no positive c-source having a bounded subsequence, including any eventually periodic positive c-source, can be in the conjugate Φ_c(W_b^+) defined by S100.

For b=3,c=5, any simultaneous positive integral source on both rails must avoid 1 on the 3-rail: after reaching 1 its tail is the constant 2 word, whose 5-decoding is the negative rational fixed point −1. Thus n_i≥3 throughout and the rate strengthens to (c/(b+1/3))^j=(3/2)^j. Conversely this is not a guarantee that any divergent 3-source has rational or integral positive 5-image.

The charts must remain distinguished: z₀ is a convergent real series, while Φ_c is its 2-adic series. For a nonperiodic word the two need not represent the same rational number; no irrationality or arithmetic equality is assumed.

## 2. Uniform denominator fence for all positive larger-multiplier cycles

Let a periodic valuation word of length J and total D be the genuine word of a positive c-cycle. Then 2^{D/J}>c by multiplying (c+1/y_i) around the cycle. Its b-decoding is a positive rational b-cycle, since the period carry C_b>0 and 2^D>b^J:

    x₀ = C_b/(2^D−b^J).

Every rotated rational b-source has the same reduced odd denominator q: the period denominator is coprime to b, and a forward affine branch preserves that denominator because reduction modulo q sends the numerator u to b u (division by 2 is invertible mod q). On the rational cycle also

    2^{D/J} = geommean_i (b+1/x_i) ≤ b+q,

since each x_i≥1/q. Hence **q≥2^{D/J}−b>c−b**. In particular q>2 when b=3,c=5; odd q coprime to 3 forces q≥5. This does not assert the sharp attainable minimum q=5. The named 101 denominator is merely one member of the excluded family.

Any finite legal inverse b-prehistory of a rational source u/q with q odd and gcd(u,q)=1 has numerator 2^a u−q over bq. That numerator is coprime to q, so its reduced denominator is a multiple of q; primes of q cannot cancel. Thus *every* prehistory of *every* positive c-cycle has nonintegral b-decoding. This is an exact arithmetic exclusion independent of the Collatz conjecture and independent of any enumeration of c-cycles.

## 3. Archive joins and boundary

* [Affine three-row fingerprint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session100_selective_collatz_targets_20261029/atlas/AFFINE_ATLAS_FINGERPRINT.md) recovers the multiplier from carry contrasts; our coherent real/2-adic distinction explains why changing the multiplier cannot be a harmless rational coordinate change.
* [Finite controller trap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session100_selective_collatz_targets_20261029/controllers/RETURN_CONTROLLER_TRAP.md) isolates 83 in the larger multiplier. The denominator fence excludes all larger positive cycle entrances at once, not just that named center.
* [Drift target](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session100_selective_collatz_targets_20261029/drift/DRIFT_TARGET.md) keeps source and endpoint separate; here an entire competing periodic basin is forbidden through a precise source-size-dependent real expansion, not through random genericity.
* S99's real intercept threshold describes Haar-distributed complete auxiliary trees. It cannot turn this exact two-chart exclusion into an every-integer descent statement.

Next: a positive b-integer divergent orbit could have valuation rays whose c-image is irrational or positive divergent. Excluding eventually periodic positive larger-multiplier words removes a whole class of hostile candidates but does not decide the remaining aperiodic integer-source predicate.

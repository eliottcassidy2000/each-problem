# The second mod-seven branch does not evade the one-apex signature barrier

Use the [two-port formula](https://github.com/eliottcassidy2000/math/commit/74e54442677568535b668b747c134597bcfb58c0) on nonempty modules A,B, with h=H and f=F₂:
`H_out=48 f_A f_B−2 f_A h_B+32 h_A f_B+h_A h_B.`
The rank-one reduction mod 7 gives a new way to satisfy the divisibility condition, but the real formula still satisfies H_out ≥47 f_A f_B since 0<h/f≤1/2 (the empty/full partitions contribute 2h to f). Consequently the condition H_out=7p≤7X forces f_Af_B≤7X/47, regardless of which port supplies the mod-7 zero.

Let α=log_3 2. The [one-apex block count](https://github.com/eliottcassidy2000/each-problem/commit/836f1034a6090a600a031b19ed023588f8ff31f1) gives O(Y^α) possible pairs (h,f) with f≤Y for a single block. If both ports are arbitrary ordinal joins of such blocks, regard their signatures as **two ordered multisets** of single-block signatures. For u>α their total Dirichlet weight at product f_A f_B is bounded by the square of E(u)=Π_(signatures)(1−f^(−u))^(−1). All f≥2 and the counting bound gives log E(α+δ)=O(1/δ) for 0<δ≤1 by summation by parts of Σf^(−u). Thus the number of distinct p≤X, even before any primality filter, is at most
`O(X^α exp(O(sqrt(log X))))`,
by taking δ=1/sqrt(log X). If each port has just a single block, summation over dyadic size buckets instead gives O(X^α log X). These are upper bounds on distinct outputs, not bounds on the number of labeled module constructions.

A second zero mod 7 selects more of this sparse real-height bank. It cannot enlarge its entropy exponent. Richer modules outside the one-apex join grammar are exempt from the argument.

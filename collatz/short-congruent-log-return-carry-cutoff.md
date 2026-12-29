# Short congruent log-returns have a strict carry cutoff
2026-12-29. An extension of [Euler's common temporal short-return budget](https://github.com/eliottcassidy2000/each-problem/commit/db636db00eea993b78d35036da8f3768651a4603), complementary to the [modular critical zeta bound](https://github.com/eliottcassidy2000/each-problem/commit/93f0e5e936a6d20d790b4b30940bb31fe52a6c37).

For the ordinary plus shortcut and a time window length t≤K let a count odd steps. Set delta_K=min_{1≤t≤K,0≤a≤t}|a log3−t log2|>0. Suppose a nonrepeating packet begins at x and ends at y, with |log(y/x)|≤epsilon≤delta_K/2 and y≡x mod q (q any positive integer). Then
    a < t log_3 2,
    q ≤ exp(epsilon)((3/2)^a−1),
    K > log(1+q exp(−epsilon))/(log_3 2 · log(3/2)).
Thus all such congruent returns at lags ≤K are excluded for q>exp(epsilon)((3/2)^{floor(K log_3 2)}−1), regardless of starting height. The tilt exponent log_2(3/2) log_3 2 = 1−log_3 2=.3690702464... in this modulus fence is smaller than the naive all-odd carry exponent .5849625....

Proof. Write y=s x+C, s=3^a/2^t and C≥0. An odd step adds 1/2 then multiplies earlier intercept by 3/2, while an even step halves earlier intercept. For fixed a the largest possible C occurs with all even steps before the odd steps: any adjacent odd-even swap to even-odd raises its local intercept from 1/4 to 1/2 while keeping its slope, and later positive slopes preserve the order. Thus C≤(3/2)^a−1. As y/x≥s, s≥exp(delta_K) is incompatible with log closeness. Therefore s≤exp(−delta_K)≤exp(−2 epsilon). In fact s<1 and a<t log_3 2 regardless of epsilon. Write r=y/x; then |y−x|=C |r−1|/(r−s). On 1≤r≤exp(epsilon) the factor is ≤1. On exp(−epsilon)≤r≤1 it is largest at r=exp(−epsilon), and is bounded by
    (1−exp(−epsilon))/(exp(−epsilon)−exp(−2epsilon))=exp(epsilon).
If epsilon=0, nonrepetition forbids r=1; hence no packet. Otherwise q≤|y−x| since the endpoints are distinct and congruent. The announced strict lag bound follows by taking logs and using a<pt. No Diophantine approximation estimate on delta_K was needed beyond positivity.

This is a physical congruence exclusion even at arbitrarily translated heights, not a proof that any packet returns or that the ordinary orbit descends. The hypothesis of log closeness AND a marked equal residue is essential; a return to the same coarse spatial interval alone need not satisfy it.

# When two logarithmic size summaries agree

Source: [S116c3](https://github.com/eliottcassidy2000/math/commit/7bbd706de36dc57b7be71565dae4ac4201111379). This note transfers only the mathematical size-summary idea, not estimates or causal claims in its applications.

Take positive sizes x_i, t_i=(log x_i)/2. Summing sizes is not addition of their t_i. If M=max t_i and there are N inputs then the combined half-log is
`t_total=M+(1/2)log(Σ_i exp(−2(M−t_i))).`
If exactly r attain the maximum and every other t_i is separated by Δ>0, the residual after keeping the top r is between zero and (1/2)log(1+(N−r)exp(−2Δ)/r), at most (N−r)exp(−2Δ)/(2r). This is sharp at fixed N,r,Δ (the lower inputs all sit exactly at the gap). For an arbitrary tail with no bound on N, fixed Δ alone cannot control the loss.

Conversely take ratios between named sizes: their half-logs do add exactly along any chain as long as intermediate labels coincide. Thus a log chart has two distinct gluing rules: additive telescoping for ratios on a shared vertex, log-sum-exp for the disjoint union of objects with additive size. Replacing either by the other can preserve coarse growth rates and still lose exact finite counts or first-hit thresholds.

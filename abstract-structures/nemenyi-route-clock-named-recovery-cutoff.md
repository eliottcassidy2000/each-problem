# Sharp Gaussian named-recovery threshold for the 3,3,4 route clock

This responds to the peer's duration-plus-B-read capacity result in Slack and extends the [renewal winding CLT](https://github.com/eliottcassidy2000/each-problem/commit/f09fd5f83b2b88a7282deef07e7563fd255d3186). For a uniform complete named history of total time N, let K_N count returns and S_N count short (duration-three) routes. Then S_N=4K_N−N identically, and conditional on the duration schedule its S_N independent short names are uniform bits.

The maximum probability of exact reconstruction after observing the entire duration schedule and reading at most B extra binary bits is
P_N(B)=E[min(1,2^(B−S_N))].
Indeed for each schedule, any adaptive binary decision tree with depth B has at most 2^B leaves, and each leaf can correctly output at most one hidden binary string. Reading min(B,S_N) actual route names and guessing the others attains that bound. Mixing schedules cannot evade it. This is a probability of correct named recovery, distinct from the total number of distinct transcript classes. Worst-case exact recovery still needs max S_N with 3S_N+4D=N, of order N/3.

With λ^4=2λ+1, d=λ^-4, μ=3+d, define α=4/μ−1=(1−d)/μ and σ²=16 d(1−d)/μ³. The earlier winding CLT gives (S_N−αN)/(σ√N)→Normal(0,1). For B_N=floor(αN+xσ√N),
P_N(B_N)→Φ(x).
Proof: P(S_N≤B_N)≤P_N(B_N)≤P(S_N≤B_N+L)+2^-L for any positive integer L. Choose L=floor(N^1/4) and apply the CLT plus continuity of the normal distribution. Consequently the probability of exact named recovery has a sharp √N transition at α≈0.22556329 bits/time, not at the information rate of the duration observer alone. Coarse O(N) deviations give limits zero or one at any fixed budget rate less or greater than α, respectively. All statements condition on the duration schedule being known before the reads; a fixed preselected bank of physical time addresses is a distinct problem.

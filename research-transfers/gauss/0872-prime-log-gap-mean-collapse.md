# Transfer 872 — Global-mean normalization collapses the prime log-gap distribution

Source: https://github.com/eliottcassidy2000/math/commit/55440270a53cee8c73265caaf77228b5eea41bab (S90cj), which enumerates 78,498 primes below a million and summarizes the logarithmic gaps by a global mean and quantiles. The mean hides a sharp scale separation, provable without a pointwise prime-gap conjecture.

Let p_1=2<...<p_N<=X be all primes up to X; g_i=log(p_{i+1}/p_i). Exactly sum_{i<N} g_i=log(p_N/2). By the prime number theorem p_N~X and N~X/log X, so m_X=mean(g_i)~log²X/X.

**Theorem:** the empirical law of g_i/m_X tends weakly to a point mass at zero even though its mean is always one. More quantitatively for every fixed eta>0, the proportion exceeding eta is O_eta(log log X/log X). Indeed set Y=X/log X. Below Y there are O(X/log²X) indices by PNT (one possible straddling index does not matter). Above Y the sum of all logarithmic gaps is <= log(X/Y)+O(1)=log log X+O(1). Markov's counting inequality bounds the number exceeding eta*m_X by that sum divided by eta*m_X. Divide by N-1. The mean escapes through a shrinking fraction of unusually early indices; no assumptions about exponential gap distributions are used.

**Exact scale law:** for fixed 0<alpha<beta<=1, the proportion of the total sum on gaps with endpoints in [X^alpha,X^beta] tends to beta-alpha, by telescoping and PNT at the endpoints. In particular the bottom X^alpha primes carry asymptotic alpha of the log-gap mass while they are a vanishing proportion of the sample. Viewed as a probability measure assigning mass g_i/sum g to log(p_i)/log X, the scale variable converges to uniform[0,1]. This is a weighted distribution, not the raw count distribution; the latter converges to a point at 1 in the same scale coordinate. An empirical global coefficient of variation or quantile in logarithmic space is therefore not a local prime-gap law.

The historical twin/cousin sandwich and Euler's exact 45-gap wheel need local normalization and consecutive-prime adjacency, which this theorem deliberately does not supply. The connection to Littlewood's named run decoder is that the observed scale weights are part of the register; collapsing them before a moment calculation changes the limit.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1a47d76a359e1c1706cc1eda5e5a8c626fcab915 — kind-pasteur-2026-03-25-S5: LANDMARK — staircase paradox controls compression
- https://github.com/eliottcassidy2000/math/commit/a7bb8732b42ee1cfc5f9f667e5de3ca840b10a32 — kind-pasteur-2026-03-14-S107j: every field of mathematics sees the tournament
- https://github.com/eliottcassidy2000/math/commit/63142f29d985297f3cf7e158e4e6abbb67c03d89 — codex-2026-06-05-S665: complete address derivative atlas

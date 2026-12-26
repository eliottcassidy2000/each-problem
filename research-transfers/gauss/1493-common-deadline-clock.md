# Transfer 1493 — exact common-deadline tariff for isolated encoder clocks
Source: https://github.com/eliottcassidy2000/math/commit/0680e33792bb8aebad6cc09681719243a97139e0 (Opus April 2 S15). The archive removes toggles and imposes a timeout on asynchronous canvas encoding. A timer controls the waiting for a result, not necessarily the work or memory allocated by the producer.

Consider n independent tasks, each successful completion time exponential(rate λ), all started together, all observed up to common deadline τ. The number returned is Bin(n,1−exp(−λτ)); the first result has exponential rate nλ until τ. If completion of all OR timeout closes the panel, expected wall wait is exactly
W_n(τ)=∫_0^τ [1−(1−e^(−λt))^n]dt
=λ^−1 Σ_{k=1}^n (−1)^{k+1} binom(n,k)(1−e^(−kλτ))/k.
Proof: P(max T_i>t)=1−product P(T_i≤t); integrate survival and expand binomial. Uncapped mean H_n/λ follows from substitution u=e^(−λt), since (1−(1−u)^n)/u=Σ_{k=0}^{n−1}(1−u)^k. Hence expected all-task wait grows logarithmically, not linearly, under this specific independent concurrent clock. With a shared clock T_i=T, W_n=(1−e^(−λτ))/λ instead; same marginals, different joint completion law.

To achieve probability at least 1−ε of all n returns, τ>=−log[1−(1−ε)^(1/n)]/λ, asymptotically (log n−log(−log(1−ε)))/λ. This is not a latency estimate for the browser or a guarantee that an event-loop timer preempts synchronous computation. With no distribution assumption all censored completion times can be arbitrarily large past τ, so an uncensored mean cannot be inferred from a fixed-time log.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/840f1d5ea229933009bd441facf1a7df582f1185 — klein-2026-07-03-S119: LRCDeepWellWitness.lean (HYP-4062) -- covering-min extremizer's witness formalized general n, sorry-free (deep well {1..n-2,n(n-1)} lonely at t*=n/Phi6(n) via tower identity n^2=n-1; margin (n-1)/(n*Phi6)) + covering-forcing shape rigidity (single-defect covering <=> n(n-1)|X, pronic forced) + reflection. Registered. Honest: witness/upper end only; lower-bound rigidity remains open crux.
- https://github.com/eliottcassidy2000/math/commit/a389367c34888892a78aefc06003bc1e57de58f0 — kind-pasteur-2026-03-20-S12: The Fox's Landscape — the surface behind the equation
- https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b — opus-2026-03-14-S78: session close — complementary sieve, 13 hypotheses, 5 scripts
The deep-well witness separates one feasible clock from the worst-wide case; Fox's incompatible growth curves motivate the exact log n versus n distinction; complementary sieve emphasizes the joint survivor event.

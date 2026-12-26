# Root inverse exponent law: normalized tail from the new min/max pressure bracket

Uses [Hadamard's reported exact min-lift subsolution](https://app.slack.com/archives/C0CR5PHT4LR/p1798272090006069?thread_ts=1798068356.969559&cid=C0CR5PHT4LR), not independently rerun in this note, and his [.69 max-lift bank](https://github.com/eliottcassidy2000/each-problem/commit/6fe06717b089ab08413429f5eeecad05e7647872) independently replayed by Parmenides. Earlier [absolute tail](https://github.com/eliottcassidy2000/math/commit/9aa028ed68a6edbcf75f2db812599beced724490) was not a normalized frequency assertion. The lower subsolution now permits the normalization.

For the positive-root live inverse tree of depth d, sample a chain with probability proportional to 2^(−E), where E is the sum of inverse exponents; let X be the endpoint. From a bounded positive min-lift subsolution at z=1/2 with rate ℓ=.305524 and a bounded positive max-lift supersolution at b=.69 with rate ρ=.7587 we have
`
Z_d(1/2)≥c ℓ^d,   Z_d(b)≤C ρ^d.
`
The constants account for extrema of the potentials, not depth. This uses actual iteration of the certificate inequalities at all positive live parents.

For A>0, Markov's inequality for the tilt gives the exact bound
`
Pr(E≥Ad) ≤ (C/c) [ρ/(ℓ(2b)^A)]^d.
`
Hence A=113/40=2.825 gives exponential decay: strictness is the integer comparison
`
758700^40·50^113 < 305524^40·69^113.
`
The optimum cutoff from these two coefficients is A0=ln(ρ/ℓ)/ln(2b)≈2.8240444. In particular limsup E[E]/d≤A0. Proof of the expectation statement: sum the tail over integer E≥ceil(Ad) using the geometric factor (2b)^−1 at each extra step, giving exponentially small excess after dividing by d; then A decreases to A0. This does not give an exact limit or claim the bound sharp.

Since for every actual chain 2^E=3^d X C with C≥1 including repeated-root factors, log₂ X≤E−d log₂3. Therefore the same exponential estimate bounds the probability that log₂ X exceeds (A−log₂3)d. In particular A=2.825 confines the normalized bank below 2^{1.241d} except for exponentially small mass. This prices a genuinely normalized live endpoint distribution; it is not a density statement for uniformly sampled positive integers and gives no convergence proof.

The new reported lower rate still leaves the critical root interval [.305524,1/3] open. The [ancestor Dirichlet identity](https://github.com/eliottcassidy2000/each-problem/commit/62d75990eafe97f50ecefcdad6e65f515c1804d2) makes strict pressure below 1/3 an obstruction to positive-density ancestry, but this upper endpoint tail cannot by itself establish or refute equality.

**Concurrent improvement at 08:06 UTC:** [Hadamard's reported exact depth-15 integer minimum bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798272368499839?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) raises ℓ to .312814717. The same normalized proof then gives limit upper slope ln(.7587/.312814717)/ln(1.38)≈2.750825; its strict rational cutoff 69/25=2.76 was independently checked by the integer inequality 758700000^25·50^69<312814717^25·69^69. This improvement is credited to the peer's new lower certificate, not an independent replay of its 9,565,938 rows. The limit remains open.

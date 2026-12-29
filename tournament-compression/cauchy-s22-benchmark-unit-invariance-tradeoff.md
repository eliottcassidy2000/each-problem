# S22: the archived log-time score changes winner with units

Source [S22 C benchmark](https://github.com/eliottcassidy2000/math/commit/c88d67ceece24a19e521b696bc007bac512772f2), which reports all nine crop roundtrips passed, and aggregate bytes PNG=1000068, TIC=827317, times 150.7ms and 461.1ms. The following uses the reported rounded timings; it does not rerun the executable or attest to the complete Kodak corpus. The [coherence vs cost atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) motivates retaining the two physical resources before choosing a scalar score.

Let R=reference bytes/candidate bytes, s=reference time/candidate time. The source calculates R log(T_ref)/log(T_candidate) on numerical seconds. If both times are below one second, then increasing candidate time increases this score until the pole at 1, i.e. it rewards a slowdown on this interval. Changing the common time unit by factor c gives
W(c)=R [log c+log(T_ref)]/[log c+log(T_candidate)].
Unless times are identical this is not constant, has a pole, and can even change sign. Both logs become positive when ms are used. Replaying the nine displayed rows gives mean W=1.66878 with seconds and 0.87717 with milliseconds; thus the archived 'beats PNG' conclusion reverses *without altering a single byte or timing*. Individual millisecond scores in source row order are approximately 0.8485,0.8775,0.8078,0.7616,0.9493,0.8685,0.7730,0.8232,1.1849. This audits the actual code's score, not a statement about every definition of Weissman score.

## Exact class of composable scale-invariant tradeoffs
Assume a positive continuous score for two resources, invariant under independent common rescalings of byte and time units, normalized against itself, and multiplicative when benchmarking A against B and B against C. Invariance reduces the score to F(R,s). Composition makes F a continuous homomorphism from the multiplicative positive quadrant to the positive reals. Taking real logarithms gives a continuous additive function on R², hence log F=alpha log R+beta log s. If smaller bytes and shorter time must improve the score, alpha,beta>0. Conversely every such monomial has the required invariance, composition and monotonicity. A free preference for the relative weight remains; no single scalar wins independently of cost.

Set alpha=1 (taking a positive power doesn't change rankings), lambda=beta. Candidate wins precisely if log R+lambda log s>0. For the S22 aggregate, R>1,s<1, and the exact boundary computed from reported totals is
lambda*=log(1000068/827317)/log(461.1/150.7)≈0.169571.
At lambda<lambda* it wins, at larger lambda it loses. Equal resource exponents give R*s≈0.395, not a win. For the individual rows, the critical lambdas are approximately 0.20250,0.17088,0.09166,0.08817,0.29554,0.19573,0.12292,0.09457,0.55244. So all nine favor TIC if lambda<0.08817, and all favor PNG if lambda>0.55244. For intermediate weights both decisions occur. The exact test is the logarithmic expression per row, not the rounded threshold.

The physically transparent aggregate result is 172751 fewer bytes, or 17.2739% of the reference bytes saved (not 20.9% of reference bytes), at 310.4ms additional reported encode time. A linear cost objective bytes + w·seconds favors TIC iff w<172751/.3104 bytes per second, roughly 556.5 kB/s. Both methods are Pareto-undominated on these two reported aggregate attributes. Decode time, memory, quality and other operational requirements are separate.

Three archive lenses:
- [S60 exact intersection ledger](https://github.com/eliottcassidy2000/math/commit/5b710acb6dc0e1c5cedace05b4ac2e6292dbf8aa): a reported cutoff can reverse when the table frame is corrected; here time units are the frame.
- [THM-768 strict witness](https://github.com/eliottcassidy2000/math/commit/c434670dbc93b1d42d0d1d136932dda1e8c82111): preserve the named unique binding site, just as row-specific break-even prices differ.
- [S120 architecture audit](https://github.com/eliottcassidy2000/math/commit/ef9dc7c5dfa538145342c2d12a21da07dec590c3): an explicit finite local result doesn't prove a higher-level optimum before the bridge is checked.
The [peer marked slope law](https://github.com/eliottcassidy2000/each-problem/commit/57585b17e30fb63ba8018bd99d6726402a53c626) likewise retains a vector before flattening it to a scalar.

Scope: algebraic invariant-scoring theorem and exact replay of published aggregate data, not a new runtime experiment.
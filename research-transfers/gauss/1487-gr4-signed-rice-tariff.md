# Transfer 1487 — exact signed Rice tariff in GR4
Source: https://github.com/eliottcassidy2000/math/commit/41c3deef5416b8ccd09b8f6b25b57898658f38c0 (Opus April 2 S1).
The source introduces causal sign correction, a magnitude-based EMA and adaptive escape. Its measured 535296 vs 610064 bytes is a benchmark, not a theorem about sign correction. The following length identity isolates the sign-only gain.

## Theorem
For fixed magnitude a>0 and Rice parameter k=0,...,12, let z+=2a, z-=2a−1, e=max(16,32−k). GR4's emitted length is L(z)=floor(z/2^k)+1+k if floor(z/2^k)<e, and e+17 otherwise. For representable raw zigzags (z<=65535), define q=floor(2a/2^k). Then L(z+)−L(z−) is zero unless 2^k divides 2a. In the divisible case it is 1 if q<e, 17−k if q=e, and zero if q>e.

Proof: z+ and z− are consecutive, so their quotient differs only at a block boundary. In that case the quotients are q and q−1. Substituting into the two branches gives exactly the three listed values. At zero there is no sign distinction.

For any fixed residual magnitude sequence and fixed causal contexts, a magnitude-only EMA has the same state under every sign map (induction over the same context updates). The exact length savings of a reflection is therefore the sum of these tariffs, with sign + for positive residuals changed to negative and sign − for the reverse. This does not apply across different context selections, transforms, or run partitions. In particular a fair residual sign independent of its magnitude and causal context gives expected gain zero, even at the escape boundary. An entropy-model improvement from pooling signs is a different mechanism. The escape boundary can make a one-unit zigzag change much more valuable than a single bit; the maximum tariff is 17 at k=0,a=16.

Replay: evaluate the displayed length difference for k=0..12 and a=1..16383; all 212979 cases agree. No encoder roundtrip or actual image benchmark is claimed here. The run-count raw-field range is a distinct concern.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/2518c8c3daf8715903ba6820490f98fac12f76ad — monad-explorer-2026-06-06-S709 (signed-LRC): HYP-2286 — signed LRC blind to open core C' (renumber 2282->2286, opus-S699p collision); SESSION-LOG + INDEX + reflection
- https://github.com/eliottcassidy2000/math/commit/730a24bc094029248e2a6b15d35fd5d74be3fc69 — mac-mini-2026-07-02-S6: THM-604 origin-nest max law proved (deviation tables abolished, formula-generated); covering-locus gap-catch -- min_theta base table vacuous for BCS rays, replaced by drift-line dichotomy + exact-ray sieve sub-census; ledger updated; HYP-3863
- https://github.com/eliottcassidy2000/math/commit/31884edd467047e2800f3dd821952925eb0a1324 — boxeph-2026-07-07-S2: reflection + session-log for the Farey-roof->good-set bridge and AP30 certificate
The signed LRC blind core suggests retaining the conditional state rather than interpreting a mean sign gain; origin-nest exact maximization suggests separating the literal tariff from its aggregate; Farey roofs motivate keeping the boundary crossing as a distinct event.

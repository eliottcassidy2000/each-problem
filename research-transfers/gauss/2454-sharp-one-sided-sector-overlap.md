# Transfer 2454 — one-sided sector overlap, a different sharp pair law

Source: https://github.com/eliottcassidy2000/math/commit/a76f1bc74ab6369ed27ed4254a68c2f8b93018a4 (KPS S31b, marginal-uniformity not sufficient for cover cap). The centered bad-band overlap differs from the one-sided anchor sector [0,1/q). Compute it exactly.

For reduced positive integers a,b, let r={a/q},s={b/q}. Write I_0(a,b)=μ{ {at},{bt}∈[0,1/q)}. Then
```
I_0=1/q² + min(r,s)(1−max(r,s))/(ab).
```
Proof: interval indicator coefficient c_n=(1−exp(−2πin/q))/(2πin), n≠0; c_0=1/q. Match Fourier frequencies using gcd(a,b)=1, summing positive and negative n. The correction is [B2(0)−B2(r)−B2(s)+B2({r−s})]/(2ab), with B2 periodic Bernoulli quadratic. Direct expansion on r≤s gives 2r(1−s) in numerator (symmetrically for s≤r).

For q≥3 and distinct speeds, **1/q²≤I_0≤1/(2q)**, sharp at reduced ratio 1:2 for the upper and at ratio 1:q for the lower. Proof for upper: take a<b. If b<q, I_0=1/(qb)≤1/(2q). If b≥q and either residue zero, correction zero. Otherwise min(r,s)≤a/q and 1−max≤(q−1)/q, so I_0≤1/q²+(q−1)/(q²b). For q≥4,b≥q this is ≤(2q−1)/q³≤1/(2q). If q=3,b≥4 it is ≤1/6; b=3 has zero residue. This argument applies after gcd reduction; common dilation preserves the measure.

The lower bound shows anchor-sector visits are always nonnegatively correlated in pairs, unlike the centered distance bands. Pair independence may still fail in either direction for other physical sectors or higher events. In a full anchored k=q positive speed set the q−1 nonzero speeds must avoid the anchor sector for C to occur. Any two of them hit anchor jointly with probability ≤1/(2q), so union ≥3/(2q), proving p0≤1−3/(2q). This is only a small-k coarse bound, not a wide cap.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/fc3f3ae32ab186df8e218a1b3e83f0627efd6396 — opus-2026-07-09-S173: NEW DIRECTION -- singular-series Riesz-product route to inf L>0 (positive-definite, sidesteps covering-W Mertens wall opus-S172); W/L
- https://github.com/eliottcassidy2000/math/commit/e6475101ac24e7f8530ec310e4e89b1645647fa1 — kind-pasteur-2026-07-18-S128c68: THM-1140 four-comb reconnaissance + HYP-7550 + session log
- https://github.com/eliottcassidy2000/math/commit/34ea839764d22d10961cc29a5bc2c9eb68baebb0 — mac-mini-2026-07-03-S25: close-out - STEP 1 fully in Lean (base_goodRegion_floor/exists_strict_good_rat, kernel-pure) + step-5 characterization + SESSION-L
Peer link: Euler and Hadamard's centered-pair tree bounds use a *lower* pair overlap for safe mass; here the one-sided pair *upper* controls full cover by exclusion. Do not swap those two currencies.

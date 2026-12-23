# Exact optimal anisotropic comb ladder at composite danger denominator

**PROVED phase-overlap observer theorem; no LRC(14) closure.** Explicit session S36, pass 4 (index 50). Source: [runner-comb blind ladder and sharp interval sidecar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session36_information_curl_contexts_20261023/runner/PROOF.md). It proves the equal-depth ladder b^J and the prime-base valuation extension. We characterize the full unequal-depth composite-base register.

Fix b=∏_{p|b}p^{e_p}≥2. A positive-integer speed n detects exactly the nonzero Fourier frequencies k with n|k but bn∤k; it always detects the mean. We ask for a finite nonempty bank of complete phase probes whose common kernel is exactly zero-mean 1/q-periodic functions.

**Theorem.** Such a bank exists iff q=∏_{p|b}p^{A_p} with every A_p≥e_p. Its minimum number of speeds is exactly max_p ceil(A_p/e_p). A speed n can be added without reducing the prescribed kernel iff v_p(n)≤A_p−e_p for every p|b (other prime factors are unrestricted).

Proof: the probe n must kill all k divisible by q, equivalently b divides lcm(q,n)/n. This is precisely the stated coordinatewise condition, requiring A_p≥e_p. If q contained any prime not dividing b, delete those prime factors to form q'. Every probe admissible for q kills every q'-multiple, contradicting the exact kernel. This proves necessity.

Set J=max_p ceil(A_p/e_p), and for j=0,...,J−1 define

    n_j=∏_{p|b} p^{min(j e_p,A_p−e_p)}.

These are admissible and start at 1. For k not divisible by q, take the largest j with n_j|k. If j<J−1 some p has v_p(k)<v_p(n_{j+1})≤v_p(n_j)+e_p, so bn_j∤k. If j=J−1, bn_j=q and again bn_j∤k. Thus every non-q-multiple is detected, and no q-multiple is; Fourier uniqueness gives the required kernel.

For the lower bound fix p. For each integer x∈[0,A_p−1] choose a k with v_p(k)=x, all other b-prime valuations at least A_l and sufficiently high valuations of all other primes appearing in the finite proposed bank. The frequency k must be detected by some probe n. No other b-prime can provide bn∤k, by admissibility, so necessarily v_p(n)≤x<v_p(n)+e_p. Each probe covers at most e_p of these A_p levels. At least ceil(A_p/e_p) probes are necessary for each p, yielding the maximum. No choice of composite speed improves it.

The source's sharp component criterion therefore extends unchanged to every admissible anisotropic q: fewer than q connected interval components suffice to reconstruct the regular-closed carrier (even among [0,1]-valued functions); q disjoint quarter-interval copies versus their half-phase shift are a hostile at equality. The optimal probe budget is a maximum, not a sum of prime coordinate costs. Full phase functions, mean and isolated-point sidecar have the same roles as before.

## Links and next test
For b=12 and q=2^7·3^2, J=4; the optimal speeds are 1,12,48,96 (successive clipped powers), with 96·12=1152=q. This concrete schedule uses the old divisibility-clock ladder, adaptive owner-clock completeness and full phase origin. It also echoes the named-coordinate CRT versus single scalar clock distinction, but only in this Fourier observer model. Next: determine minimal noisy phase-sample schedules with a physical minimum arc-length sidecar, which the current full-function theorem does not supply.

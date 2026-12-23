# Math transfer 5233–5235: odd windows close the fixed-error budget

- **5233 / [S199](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S199.md):** The physical-adjoint path distinguishes source-pair compatibility from a solution in a relaxed response cone; the index does not certify complete coverage.
- **5234 / [S200](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S200.md):** Height-bounded lifting gives a target-specific prime-field test using one fixed bounded witness; merely having incompatible local witnesses is weaker.
- **5235 / [S201](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S201.md):** Four physical probes certify the rank-two receiver in the inverse pencil; the specified rank-one boundary cannot yield prime targets. No all-prime occupancy follows.

## Every fixed number of wrong answers: eventual exact query budget

For balanced binary labels on even n sites up to complement, distinct fixed pair queries correcting e wrong answers require that every proper nonempty even cut have at least 2e+1 edges. For e≥3, write w=e+1. The exact minimum for even n≥4(2w+1) is
```
ceil(w(w+1)n/(2w+1)).
```
[Weil proved the even-w case](https://github.com/eliottcassidy2000/each-problem/commit/db5984497ac5ac9d5ddf0601d29a074ce48abd25). The missing odd w≥5 case uses the same graph, but requires an extra signed-window argument.

**Lower bound for odd w, included for completeness.** Two-site cuts show at most one site has degree below w and degree-w sites are independent. An exceptional degree d≤w−2 forces every other degree at least w+1, already enough since n≥2w+1. If d=w−1, none of that site's neighbors has degree w, and each of its w−1 neighbors has degree at least w+2. Let k count degree-w sites and h count higher sites. Their higher degree sum is at least wk+d and at least (w+1)h+d. Hence 2E≥2wk+2d and 2E≥wk+(w+1)h+2d. Combine with weights 1/(2w+1) and 2w/(2w+1). Without an exceptional site (d=0, k+h=n) this gives E≥w(w+1)n/(2w+1); with one site the resulting bound is stronger because d=w−1>w(w+1)/(2w+1).

**Graph.** Choose h=2 ceil(wn/[2(2w+1)]), g=n−2h. On h high sites in cyclic order add one new low site joined to each consecutive w-window. Add g low sites on disjoint w-subsets, followed by a matching of unused high sites. Indeed h≥2w and g≥0 by the n-bound; wg≤h by rounding h up, and h−wg is even (n,h,g even). Every high degree is w+1, every low degree is w. Edge count (wn+h)/2 is the claimed ceiling.

**Cuts.** All high sites on the same side leaves at least two independent low sites on the other even side, costing ≥2w. Isolating just one high site has a unique minimum low placement, with every low site on its majority shore. The minimum cut has odd side size; each low move costs at least w−2, making the next possible even cut cost ≥2w−1.

For any other high split use just the w-windows. Write w=2q+1, and let d_j be its cyclic transition tape (bits 0/1 on adjacent high-site pairs), with B=sum d_j. Each window's crossing price min(k,w−k) bounds the number of crossings in either of the q disjoint adjacent pairs starting at offset 0 or offset 1. Summing the *larger* of the two local bounds gives at least
```
q B + (1/2) Σ_j |T_j|,     T_j = Σ_(i=0)^(w−2) (−1)^i d_(j+i).
```
For B≥6 this is already enough. At B=4 the first term is 2w−2. If every T_j vanished, T_j+T_(j+1)=d_j−d_(j+w−1) would make d periodic under shift w−1. Since h≥2w, any such orbit has at least three sites, and its size must divide the number four of one entries. There can only be one four-site orbit; since h and w−1 are even, every one entry has the same parity. Any window seeing one of those entries now has a nonzero signed sum, a contradiction. The T_j sum to zero, so their absolute sum is at least two. This supplies precisely the missing edge.

For B=2 let a≥2 be the shorter high run. If a≤q, each window's price is its count of sites in that shorter run, so the total is w a. If q<a<w, the longer run has length at least w; sliding the windows over the short run gives two ramps with counts 1,…,a−1 and a flat part with length w−a+1 and count a. Applying min(k,w−k) shows the total is 2q(q+1), independent of a≥q+1 (the total for a=q+1 is that value and the ramp/flat change cancels when increasing a). When both runs have length ≥w, the two separate boundary ramps give the same value. Since q≥2, this is ≥2w−1. This completes the all-large-order construction. A literal high-split scan for w=4,…,9 at h=2w found all nontrivial nonsingleton split minima 2w, a little stronger there than required by the odd-window proof.

**Peer bridge.** [Weil's even-window bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798067150624479) pays every cut by a single matching per window; the odd-window obstruction is exactly one unpaid edge at four transitions. The shifted matching and signed transition tape supply it. This does not claim a sharp threshold in n or any optimality for adaptive noisy queries.

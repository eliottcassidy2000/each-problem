# Colored birthday limit for nonuniform terminal erasures

This extends the [two-tier birthday window](https://github.com/eliottcassidy2000/math/blob/c282e0e946b8b2989c4189e6f6478f5954fb2a9e/research/gilbreath-two-tier-birthday-erasure-window.md) and Euler’s [one-digit seam](https://app.slack.com/archives/C0CR5PHT4LR/p1797360748688539) to unequal physical loss probabilities. In particular it gives examples with the same two aggregate loss rates and different limiting recovery.

Use a known binary incoming trace and a full raw terminal bank of length M=2^m. Set width L=3M/4−r with r fixed ≥1, and P the least power of two at least r. Let the independent loss probabilities at positions i, i+M/4, i+M/2, i+3M/4 be (a_i,b_i,c_i,d_i), i<M/4. Put
```
λ_M = Σ_i (a_i c_i + b_i d_i)
μ_(j,M) = Σ_{i≡j mod P}(a_i+c_i−a_i c_i)(b_i+d_i−b_i d_i).
```
Assume the largest individual probability tends to zero and these quantities converge to finite λ and μ_j. Let v_j=(binom(j,0),…,binom(j,r−1)) mod 2.

**Limit law.** Let X be Poisson(λ) and let Y_j be independent Poisson(μ_j), independent also of X. The hidden dimension converges in law to
```
X + Σ_j Y_j − rank_F2 {v_j : Y_j>0}.
```
In particular the limiting recovery probability is
```
exp(−λ−Σ μ_j) · Σ_{S : {v_j:j∈S} independent} ∏_{j∈S} μ_j.
```
The colors are the named age residues, not interchangeable once the short parity check is retained.

**Proof.** First split at M/2. Every fully erased opposite pair contributes one free coordinate. The remaining ambiguity projects to the opposite-pair parity, whose code has length M/2 and generator (1+w)^(M/4+r). It repeats a length-M/4 word across the two halves; the repeated coordinate at i is available iff each of its two opposite pairs suffers at least one loss. On the shorter word the check is divisibility by (1+w)^r. Its allowed column at age i is v_(i mod P) by Lucas. Rank-nullity gives the displayed hidden dimension exactly before passage to the limit, with X and Y the actual counts. In each four-site group, being counted in two event types or producing two within-pair failures requires ≥3 losses. Summed probability of ≥3 losses tends to zero: factor out the largest individual loss probability, then use bounded λ_M+Σμ_(j,M) to pay for all six possible pairs (the four cross pairs are bounded by a fixed multiple of the cross-event probability for small rates). Independent rare labeled events on disjoint four-site groups now converge to independent Poisson counts, for example by expanding the product of the finite probability generating polynomials. Recovery is zero hidden dimension, equivalent to no X event and at most one occurrence in each selected independent color.

**Same aggregate rates, different recovery.** For r=2, the two columns are (1,0) and (1,1), so the factor after the exponential is (1+μ_0)(1+μ_1). Taking uniform c/√M on all positions gives λ=c²/2, μ_0=μ_1=c²/2. Taking √2c/√M at all four sites of even i only gives the same λ and total μ, but μ_0=c², μ_1=0. The factors are (1+c²/2)² and 1+c², respectively. This is a raw read-loss model with a specified carry, not independent erasures in actual prime dynamics.

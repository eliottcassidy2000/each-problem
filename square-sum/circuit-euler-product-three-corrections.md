# Three distinct leading corrections to the square-sum circuit Euler product

For the [Euler product R_r and rate A](https://github.com/eliottcassidy2000/each-problem/commit/489422c04687232db7b0b471059d511870d6435f), let u_p=γ_p/α_p be the magnitude of the normalized negative three-state primitive root. The [first correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798568302921139) extends to

    R_r/A^r = 1 + (−u_3)^r − [1+(−1)^r]·3^(−r/2) + (−u_5)^r + O(.54^r).

In particular the second correction for even r is the raw normalization at 3, while on odd r the raw term is identically absent and the second correction comes from the primitive spectrum at 5. This is about formal Euler factors, not counts of integer cycles.

**Bounds.** For p=3 the cubic roots α,δ,−γ lie respectively in (.920,.921), (.454,.455), (−.709,−.708), while for p=5 they lie in (.966,.967), (.369,.371), (−.537,−.536). Each bracket follows by substituting its rational endpoints in the cubic; disjoint sign-change intervals exhaust the three roots. Consequently u_3 is between .76 and .78, u_5 between .55 and .56, and the positive normalized non-Perron root at 3 is <.50. The independent correction modes at both primes are <.38 by the quadratic (or the bound t/(1−t²)). Raw modes at 5 have magnitude sqrt(1/5), and the additional primitive modes there have magnitude sqrt(1/5)/α_5<.47. For p≥7 all normalized nonprincipal roots in the three operators are bounded by (sqrt(t)+t)/(1−t²)<.54, t=1/p, with O(p^(-1/2)) decay.

**Expansion.** The raw trace at 3 is exactly 1+2·1_[r even]·3^(-r/2); its reciprocal contributes −2·1_[r even]·3^(-r/2) with squared error O(3^(−r)). The primitive trace at each named prime contributes the corresponding (−u_p)^r plus the above smaller modes. Products of any two retained corrections have bases at most .78/sqrt(3)<.46 or .78·.56<.44 (the p=3 primitive factor appears just once). All other local modes sum to O(.54^r) by the six-power summation in the base proof. This proves the displayed expansion.

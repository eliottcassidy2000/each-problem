# Terminal 7/4 seeds: the needed reciprocal exposure has to occur after the bit-length clock

This translates the normalized-debt terminal target discussed after the [Discharge and 7/4 bridge](https://github.com/eliottcassidy2000/each-problem/commit/88e05b11f2150b6a9d4716facec95defcd256cf0). It supplies a deterministic obstruction to paying that target from the same finite prefix that defines a terminal exception.

Let x_i be the positive odd accelerated orbit of x=x_0, K_i the cumulative halvings, S_i=7i−4K_i, and λ=2^(7/4)/3>1. A terminal exception at the bit-length clock has S_i>0 for all 1≤i≤m where m≤(4/7)log₂ x (take the usual floor with a fixed offset). Then x_i≥x 3^i/2^(K_i)≥x λ^(−i), by multiplying the literal growth factors and omitting only the positive additive carry. Thus

    Σ_(0≤i≤m) 1/x_i ≤ (λ^(m+1)−1)/(x(λ−1))
                      = O(x^(−4 log₂(3)/7)).

This is a **uniform pointwise upper bound** for the normalized reciprocal exposure in the visible terminal prefix, not a statistical bound. In particular that prefix's exposure is o(1/log x), even if every later exception is assigned to a named terminal.

For the positive finite eventual score R(x)=lim_j x_j 2^(K_j)/3^j, put W=x/(R−x). Multiplying the literal ratios gives the exact identity

    log(1+1/W)=Σ_(i≥0) log(1+1/(3x_i)).

Equivalently the sum of ordinary reciprocal exposures is between 3 log(1+1/W) and (3+1/M) log(1+1/W) if all x_i≥M, by z/(1+z)≤log(1+z)≤z. The formula holds with a finite prefix and its finite scaled score even without assuming the limiting score exists. For a finite eventual score the target W=o(log x) is exactly equivalent to log x times the whole reciprocal exposure tending to infinity (equivalence holds also along sequences where W stays bounded). By the first bound, the needed exposure is entirely **after** the bit-length cutoff, uniformly on the terminal bank. In normalized recurrence language, 3d_i=2^k_i d_(i+1)+1 and R_i=x_i+d_i also give d_i/R_i−d_(i+1)/R_(i+1)=1/(3R_i); this finite telescoping statement is valid without assuming a zero limit for the normalized defect.

A sufficient future input would be a lower bound ω(1/log x) on post-cutoff reciprocal exposure for each terminal family in an escaping component, or an averaged version strong enough for the actual reciprocal-price lower bound. Nothing in this translation establishes those post-cutoff visits. Nor does it rule out a different route which transfers physical charges without using forward reciprocal exposure.

# The finite log-two residue depends on matching the two cutoff scales

Source: [S90i](https://github.com/eliottcassidy2000/math/commit/5e3e71e238361733c0bf2aebd12a432631801676). The correct identity is log(1+x)=atanh(x)+(1/2)log(1−x²) for −1<x<1. The second term is negative, so the two diverging terms cancel as x→1. Keeping deliberately different cutoff scales yields an exact answer: if x,y→1 and (1−y)/(1−x)→c>0, then
`atanh(x)+(1/2)log(1−y²) → log 2 +(1/2)log c.`
This follows by combining both positive factors inside one logarithm. If the normalized cutoff ratio tends to zero or infinity the combined value diverges; if it oscillates, its subsequential limits dictate the residual. Thus log 2 is tied to matching the two cutoffs, not just subtracting two infinities.

The discrete harmonic analogue uses exactly the same principle. The odd partial sum through 2n−1 equals H_(2n)−(1/2)H_n. Subtracting (1/2)H_m instead gives H_(2n)−(1/2)(H_n+H_m), so when m/n→c>0 it tends to log2−(1/2)log c. The opposite sign here is because increasing harmonic index means decreasing physical cutoff; m/n models the reciprocal ratio. The identity follows from the elementary fact H_n−log n converges, or from a Riemann sum of 1/x over a fixed ratio interval.

These are matched-sign and matched-scale cancellation laws. They do not identify a spectral phase with log 2, nor require assigning any finite value to an uncanceled divergence.

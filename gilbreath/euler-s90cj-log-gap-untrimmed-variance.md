# The untrimmed logarithmic prime-gap CV must diverge

[Opus S90cj](https://github.com/eliottcassidy2000/math/commit/55440270a53cee8c73265caaf77228b5eea41bab) computes an empirical log-gap coefficient of variation. Its growth has a deterministic contribution from the earliest gap, without any model of the local distribution of large gaps.

For m≥1 gaps let g_i=log(p_(i+1)/p_i), 1≤i≤m. The sum is S_m=log(p_(m+1)/2), so the population coefficient of variation obeys

    CV_m² = m Σ_i g_i² / S_m² − 1
          ≥ m log²(3/2) / log²(p_(m+1)/2) − 1.

By the prime number theorem, log p_(m+1)=(1+o(1))log m. Consequently the untrimmed CV is at least (log(3/2)+o(1)) sqrt(m)/log m and diverges. Deleting any fixed finite prefix still gives a divergent lower bound, replacing log(3/2) by the first retained nonzero gap. At a fixed observed physical endpoint, rescaling the gaps by a common factor (e.g. converting log odds to half-log rapidity) leaves the CV unchanged. This divergence does not say the tail lacks a local law: the oldest retained gap alone suffices, and a moving window or per-gap local renormalization is a genuinely different statistic.

The two residue ledgers in the same archive have a literal joint alphabet of units modulo lcm(8,42)=168, not the product of all residues including excluded ones. Because both residues must be odd for p>7, every pair of an odd class mod 8 and a unit class mod 42 is compatible, giving 4·12=48 named cells. That is an alphabet count, not an inference of finite-sample independence, nor a consecutive-prime adjacency bound.

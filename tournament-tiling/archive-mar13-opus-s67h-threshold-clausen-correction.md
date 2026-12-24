# Exact threshold and logarithmic boundary term for the carousel’s spectral product

[Opus March 13 S67h](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) asks for the leading finite correction to the Clausen ratio. Define the statistic explicitly to avoid a parity ambiguity: for n odd, choose one member of each conjugate pair, with Q_j=1/[4 sin²((2j−1)π/(2n))], and set

    S_n = Σ_(Q_j>1) log Q_j,     κ_n = S_n/log F_n.

Then for every odd n→∞,

    S_n = n Cl₂(π/3)/π − log 2 + O(1/n),
    κ_n = Cl₂(π/3)/(π log φ)
          + [Cl₂(π/3) log√5/(π(log φ)²) − log 2/log φ]/n
          + O(n⁻²).

In particular in this precise threshold-product chart there is **no** log(n)/n correction. The first finite correction is a constant divided by n. In the named full frequency bank the conjugate even labels must also be counted: the above-threshold conditions are odd k<n/3 or even k>2n/3. In the conjugate-pair chart the count is exactly floor((n+2)/6). Strict inequality at n/3 excludes the tied radius when n≡3 mod6.

## Proof by isolating the singular endpoint

Let N=floor((n+2)/6); write y_j=(j−1/2)/n and b=N/n. The included radii satisfy y_j<1/6. Put f(y)=−2log(2sin πy) and split

    f(y) = −2log y + g(y),  g(y)=−2log(2sin(πy)/y).

The function g extends smoothly to zero. The centered midpoint sum of g over the first N intervals is n∫_0^b g(y)dy+O(1/n). For the singular term use the exact product of half-integers,

    Σ_(j=1)^N −2log((j−1/2)/n)
      = 2N log n −2log Γ(N+1/2)+2log Γ(1/2).

Stirling at the centered argument gives log Γ(N+1/2)=N log N−N+(1/2)log(2π)+O(1/N). After subtracting n∫_0^b −2log y dy the sole constant is −log 2. The endpoint b is O(1/n) from 1/6; f(1/6)=0, so moving the integral endpoint costs only O(1/n), not an O(1) phase. Finally ∫_0^(1/6) f(y)dy=Cl₂(π/3)/π by the defining sine-integral formula for Cl₂. Binet gives log F_n=n log φ−log√5+O(φ^(−2n)), yielding the ratio.

The cancellation of the logarithmic term uses **midpoint** sampling dictated by the mixed path boundary. Integer-grid sampling of the same singular function would give a different boundary constant and can introduce a logarithm. Three archive roots: S59c's fixed/free path boundary, S66's half-odd harmonic bank, and the golden Fibonacci transfer. No Hamiltonian count asymptotic follows from this spectral statistic.
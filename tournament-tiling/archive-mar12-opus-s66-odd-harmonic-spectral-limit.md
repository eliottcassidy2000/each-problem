# The carousel has an exact odd-harmonic spectral limit, not a two-mode limit

[Opus March 12 S66](https://github.com/eliottcassidy2000/math/commit/48e850df2e4ddb0a397332bde30510b2e6e646fa) uses the top conjugate pair to approximate fixed-order spectral moments and consequently predicts a second-moment deficit, despite the finite data giving equality. Keeping the full odd-harmonic bank repairs the argument. Here n=2m+1 and eigenvalues are those of carousel adjacency, excluding the trivial eigenvalue m.

Write Q_j=1/[4sin²((2j−1)π/(2n))], j=1,…,m, for the squared radii counted once per pair; see [the mixed-boundary path chart](archive-mar12-kind-pasteur-s59c-fibonacci-mixed-path.md). Since ΣQ_j=m(m+1)/2=(n²−1)/8, define the mass of pair j by

    w_(n,j) = 8Q_j/(n²−1).

For fixed j, w_(n,j)→8/[π²(2j−1)²]. Extend by zero outside j≤m. The convergence is in ℓ¹ by dominated convergence, using sin x≥2x/π on [0,π/2], so w_(n,j)≤2n²/[(n²−1)(2j−1)²]. Thus the largest pair carries asymptotic energy fraction 8/π², but the remaining fraction 1−8/π² does **not** vanish. The fixed-order moment constants must keep it.

## Exact moments and collision entropy

Let μ_(2r)(n)=m^(−1)ΣQ_j^r for a fixed integer r≥1. The same bound gives

    μ_(2r)(n) / n^(2r−1) → 2(1−2^(−2r)) ζ(2r)/π^(2r).

This follows by dominated convergence on Q_j/n² and then n/m→2. For r=1 the constant is exactly 1/4, and in fact μ₂(n)=(n+1)/4 for both carousel and Paley, at every Paley prime, by the trace of AᵀA. On that prime subsequence the higher moment ratio is asymptotic to

    [2·4^r(1−2^(−2r)) ζ(2r)/π^(2r)] n^(r−1).

At r=2 this is n/3. The integral polynomial even gives the exact ratio (n−1)/3 + 4/[3(n+1)]: Newton uses e₁=binom(m+1,2), e₂=binom(m+2,4), and the Paley radii are all (n+1)/4. This gives a separate algebraic check of the harmonic limit.

The asymptotic collision mass of **paired** energies is Σ_j w_j²=(64/π⁴)(1−2^(−4))ζ(4)=2/3. Thus Rényi-2 entropy tends to log₂(3/2) bits if pairs are bundled, or log₂3 bits if individual complex eigenvalues are read separately (each pair splits its mass exactly in half). The latter is the archive's numerical 1.58-bit limit. The discrepancy between these entropies is exactly one bit, not a change of spectrum.

This proves a spectral concentration law, not a claim about random matrices, a spectral estimate for simple Hamilton cycles, or an asymptotic for Hamiltonian paths. Archive roots: S56c’s phase wall, S59c’s Fibonacci matrix, and S62b’s exact Walsh energy warning. Taking only the top conjugate pair is useful at growing trace degree for fixed n; using it at fixed degree with n→∞ loses a nonvanishing part of the relevant register.
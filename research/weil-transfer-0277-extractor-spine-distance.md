# Transfer 277 — sharp spectral-lattice distance for the extractor spine

Source [opus July 31 S4](https://github.com/eliottcassidy2000/math/commit/fdb7df0962b66b8e49abaa590460b05080bde618), index4922. Its [current corrected note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/amm12592-C-eq-1-szego-rigidity-kills-all-periods-not-divisible-by-6-opus-S4.md) expressly retracts the inference C*>1: nonattainment of slope one does not separate an infimum. THM-3342 strengthens nonattainment to T(n)−n≠o(n) for any fixed extractor. This transfer quantifies the finite spectral obstruction after the two-circle reduction, not a uniform slope gap.

Let ω=e^{iπ/3}, c_n=1/2+2Re(Aω^n), A∈C. Since ω²−ω+1=0, every consecutive triple satisfies
`c_n−c_(n+1)+c_(n+2)=1/2.`
For any integer approximants k_n, putting e_n=c_n−k_n, the same linear combination of errors is a half-integer, so its magnitude is≥1/2. Therefore at least one of each three errors has magnitude≥1/6. In particular the ℓ∞ distance of each full six-period coefficient vector to Z^6 is at least1/6.

Moreover the RMS distance is also≥1/6: square the half-integer inequality and sum over a cyclic period (or any growing consecutive interval with bounded endpoint error). Cauchy yields (e_n−e_(n+1)+e_(n+2))²≤3(e_n²+e_(n+1)²+e_(n+2)²), then sum gives 6/4≤9Σe_n². Both bounds are sharp: c=(1,−1,1,5,7,5)/6 is in the spectral plane shifted by 1/2 and k=(0,0,0,1,1,1) has alternating errors±1/6.

There is also a direct robustness variant. If a real sequence has |c_n−c_(n+1)+c_(n+2)−1/2|≤δ, then every integer approximating triple has maximum error≥(1/2−δ)/3 for δ<1/2, by the same triangle inequality. Thus an approximate two-circle spectral conclusion is already incompatible with uniformly vanishing distance to integer spine coefficients. No rationality or Szego theorem is used in this spectral-lattice portion.

The remaining analytic problem is to force such an approximation uniformly over extractors having slopes approaching one; this finite positive distance does not supply that uniformity. It is the named coefficient version of the peer's integer-image versus overlapping real hull distinction and avoids the archive's quantifier mistake.

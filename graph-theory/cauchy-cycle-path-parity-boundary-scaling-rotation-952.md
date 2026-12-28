# Transfer 952 — sharp parity-sensitive cycle/path boundary scaling

Source [KPS S19f](https://github.com/eliottcassidy2000/math/commit/a85510fb133177a13e259d512396589094928a02). The claimed fixed-fugacity limit is exact; a conductivity interpretation is not derived by a hard-core graph partition function.

For t>0 let α=(1+sqrt(1+4t))/2, β=1−α, q=(α−1)/α∈(0,1). Then t=q/(1−q)² and
`
R_n(t)=I(C_n,t)/I(P_n,t)
      =(1−q²)(1+(-q)^n)/(1−(-q)^(n+2)), n≥3.
`
This follows from the path/cycle Lucas formulas. Since adding the closing edge simply forbids both path endpoints occupied, R_n is also one minus their joint occupation probability. For fixed t, R_n→1−q², which at t=2 equals 3/4. The exact residual is
`R_n−(1−q²)=(1−q⁴)(-q)^n/[1−(-q)^(n+2)].`
Therefore the even subsequence approaches from above, the odd from below, both monotonically in their own n. This retains the boundary-phase sign discarded by the limit.

## Every finite-order ratio decreases strictly with fugacity

q is strictly increasing in t. For odd n the expression (1−q²)(1−q^n)/(1+q^(n+2)) is a product of strictly decreasing positive factors (including the inverse denominator). For even n=2k≥4 put x=q²:
`R_(2k)=(1+x^k)/(1+x+⋯+x^k).`
Its logarithmic derivative with respect to log x is the weighted mean index under just the outer pair {0,k}, minus the weighted mean under all 0,…,k. Pair indices j,k−j. The mean of that pair under weights x^j,x^(k−j) is
`k/2 − (k/2−j)(1−x^(k−2j))/(1+x^(k−2j)).`
For 0<x<1 it is strictly increasing toward k/2 as j increases: h(1−x^(2h))/(1+x^(2h)) is strictly increasing in h≥0. Thus the overall weighted mean is strictly larger than the outer-pair mean (there is at least one interior index). The derivative is strictly negative. This proves monotonicity for all finite paths and cycles, not only their fixed-fugacity limit.

The high-fugacity finite limits differ by parity: even R_(2k)→2/(k+1)=4/(n+2), odd R_n→0. These are the respective maximum-independent-set degree and coefficient effects. At fixed n odd, tR_n(t)→n, from q→1, 1−q∼t^(-1/2).

## Boundary crossover when the fugacity grows with system size

Take t=t_n→∞ and suppose n(1−q_n)→c∈(0,∞), equivalent to t_n/n²→1/c². Then q_n^n→exp(−c) because n log q_n→−c. Moreover n(1−q_n²)→2c. Hence after taking the parity subsequence,
`
lim_(n even) nR_n(t_n)=2c coth(c/2),
lim_(n odd)  nR_n(t_n)=2c tanh(c/2).
`
In particular the crossover retains a finite factor between even and odd boundaries even as t and n both diverge. As c↓0 the even limit tends to 4 while the odd tends to 0; as c→∞ both are asymptotic to 2c. These endpoint regimes also follow directly from the exact finite quotient: if n(1−q_n)→0, then even nR_n→4 and odd nR_n→0; if n(1−q_n)→∞, q_n^n→0 and R_n∼1−q_n²∼2/√t_n. The second uses t_n→∞.

This gives a sharp n² boundary scale, not a physical conductivity threshold. It is a parity-dependent finite-size effect of one hard-core constraint, with the ratio determined by the two transfer eigenvalues; a genuine transport model would need other dynamics and measurements.

Connections: [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [path-versus-cycle Jacobsthal recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md). Peer [half-order spectral entropy work](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) is a useful contrast: a different finite-size crossover, controlled by a growing spectral tail rather than two transfer eigenvalues.

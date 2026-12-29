# Haar-phase boosts have an independent-sum coupling with convergent correction

Use the [coherent two-channel boost model](https://github.com/eliottcassidy2000/each-problem/commit/10a6a66c5a2459ddd7ca7d9661d4252a6e5ef9fa). For deterministic strengths \(0\le a_j\le B<\infty\), assume a strictly positive lower average of \(\mu_j=2\log\cosh a_j\). Write \(L_j=-\log T_j=2\log\cosh r_j\) for the accumulated log loss. Phases are independent Haar at every step.

The exact step law can be realized with independent Haar innovations \(U_j\) on the unit circle:
\[
 L_j-L_{j-1}=\mu_j+2\log|1+q_j\tanh(r_{j-1})U_j|,\qquad q_j=\tanh a_j.
\]
Indeed multiply the fresh original Haar phase by the inherited phase factor, or use any unit factor if the inherited off-diagonal entry is zero. The conditional law of \(U_j\) given all previous data is Haar, which proves independence for this sequence, though not for the original residual increments.

The centered increment has conditional mean zero by the Fourier series and is bounded by a constant depending only on \(B\). The martingale strong law (or Azuma and Borel–Cantelli) gives \(L_j-\sum_{i\le j}\mu_i=o(j)\) almost surely. In particular \(L_j\ge cj\) eventually almost surely for some deterministic \(c>0\). The function \(x\mapsto 2\log|1+xU|\) is uniformly Lipschitz on \([0,\tanh B]\), with derivative bounded by \(2/(1-\tanh B)\). Since \(1-\tanh r\le \operatorname{sech}^2r=e^{-L}\), replacing \(\tanh r_{j-1}\) by 1 has absolutely summable error on this very coupling. More explicitly,
\[
 L_n=\sum_{j=1}^n(\mu_j+Y_j)+E_n,\quad
 Y_j=2\log|1+q_j U_j|,\quad
 E_n\longrightarrow E_\infty\quad\text{almost surely}
\]
with an exponentially decaying tail after the random startup. The \(Y_j\) are independent, centered, and have variances \(2\mathrm{Li}_2(q_j^2)\), by orthogonality of Fourier modes. Their total variance is bounded below by a positive multiple of \(n\), since \(\mathrm{Li}_2(q^2)\ge q^2\) and \(q^2/[-\log(1-q^2)]\) is bounded below on the compact allowed range. The bounded-variable Lindeberg CLT therefore gives
\[
 \frac{L_n-\sum_{j\le n}\mu_j}{\sqrt{\sum_{j\le n}2\mathrm{Li}_2(q_j^2)}}\ \Longrightarrow\ N(0,1).
\]
In particular for constant strength \(a>0\) the variance rate is \(2\mathrm{Li}_2(\tanh^2 a)\). This is also the actual variance rate: the original martingale differences are orthogonal, and their bounded conditional variances converge to that number almost surely. The limiting shift \(E_\infty\) need not be independent of the innovations. Neither conditioned finite phase banks nor measured systems are covered.

Archive parallels: [continuum term vs grid residual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21442-L21451) separates the dominant drift from the correction; [Green-side conductance register](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41540-L41549) motivates preserving the channel before replacing it by a scalar; [Moser/fibbinary recognizers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70221-L70230) is a contrast where an exact same-address read is checked before asserting stability.

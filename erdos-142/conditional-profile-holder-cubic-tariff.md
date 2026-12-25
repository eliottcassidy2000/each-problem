# A quantitative cubic tariff for the conditional Erdős #142 phase

The [signed-power project](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) still needs a bound for the actual maxima. Work here **conditionally** on a square-step outcome of the form
\[
 f(n)=(\log n)^\alpha C(\log_2\log n)+o((\log n)^\alpha)
\]
for the actual \(f(n)=\log(n/r_3(n))+d\log\log n-B\), with \(\alpha>0\) and C positive continuous and 1-periodic. The additive version of such a square-profile theorem is stronger than the hypothesis here. The aim is to price the size of its remaining phase oscillation from a one-period cubic statistic.

## Physical products force a Hölder phase

For positive t put \(F(t)=t^\alpha C(\log_2t)\). It is the limit of \(2^{-j\alpha}g(\lfloor\exp(2^j t)\rfloor)\) where \(g(n)=\log(n/r_3(n))\); the two fixed shifts disappear at this scale. The interval bound \(r_3(M)\le\lceil M/N\rceil r_3(N)\) for M≥N gives monotonicity of F. The digit product gives \(r_3(2NM)\ge r_3(N)r_3(M)\): place a maximizing pair of sets on the chart \(a+2Nb\), where the low coordinate of a three-term progression has difference of half-sums strictly smaller than 2N, so both coordinates must be progressions independently. A constant progression in both gives a constant point. Therefore \(g(2NM)\le g(N)+g(M)+\log2\), and by the conditional phase limit \(F(t+u)\le F(t)+F(u)\). The added \(\log2\) and integer rounding vanish by continuity after scaling. Consequently
\[
 0\le F(v)-F(u)\le F(v-u)\le \|C\|_\infty (v-u)^\alpha\quad(v>u>0).
\]
This also forces \(\alpha\le1\), by subdivision of a fixed positive t and the upper bound. Transferring back to \(C(s)=2^{-\alpha s}F(2^s)\) on a period shows that C is \(\alpha\)-Hölder, with a constant \(H\ll_\alpha\|C\|_\infty\). The same bound across the seam follows by periodicity. Thus this regularity is a consequence of actual interval and product facts, not an extra smoothness assumption.

## The cubic tariff in terms of one convergent

Put \(\omega=\log_2 3\). Let \(\mathcal E\) be minus the average over \(0\le s<1\) of the limiting normalized cubic error \(E_3(n)/(3^{2\alpha}(\log n)^\alpha)\) along \(n=\lfloor e^{2^{j+s}}\rfloor\). The assumed relative asymptotic gives uniform convergence in s (the arguments all tend to infinity, and C is continuous and bounded away from zero). Direct periodic integration gives
\[
 \mathcal E=-\int_0^1\left(C(s+2\omega)-\frac{C(s+\omega)^2}{C(s)}\right)ds
      =\int_0^1\frac{(C(s+\omega)-C(s))^2}{C(s)}ds.
\]
For **every** continued-fraction denominator q≥4 of \(\omega\),
\[
 \|C-\textstyle\int C\|_\infty
 \ll_\alpha H q^{-\alpha} + q\sqrt{\|C\|_\infty\mathcal E}.
\]
To prove it, convolve C with the normalized positive Jackson kernel \((\sin(\pi M s)/\sin(\pi s))^4\) of degree \(2M-2<q\), taking \(M=\lfloor(q+1)/2\rfloor\). Its normalization is \(\asymp M^3\) and the normalized kernel is \(O(\min(M,M^{-3}\operatorname{dist}(s,\mathbb Z)^{-4}))\). The approximation cost is therefore \(O_\alpha(Hq^{-\alpha})\). All its Fourier multipliers have absolute value at most one. For \(1\le k<q\), best approximation of the second kind gives \(\|k\omega\|>1/(2q)\); the corresponding points also have pairwise spacing \(>1/(2q)\) since their index differences are smaller than q. Counting points in consecutive intervals of length \(1/(2q)\) from 0 in both directions gives \(\sum_{1\le k<q}|e^{2\pi i k\omega}-1|^{-2}=O(q^2)\). Apply Cauchy–Schwarz to the truncated Fourier series with the multiplier of \(C(s+\omega)-C(s)\), whose squared L2 norm is at most \(\|C\|_\infty\mathcal E\). The negative indices add the same bound.

Thus small cubic dissipation has a quantitative, explicit phase cost without a new small-divisor assumption: choose any convenient verified convergent. This is not control of the true signed square mean, nor a bound that makes \(\mathcal E\) vanish. Even after phase flattening in a relative expansion, additive \(o(1)\) in the log deficit is a separate requirement for the full multiplicative equivalent. The [physical fine-frequency obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f3f416ae8fc70c36c41437d666ec67e02ce57e67) concerns a different Fourier observer (actual blocker returns); the approximation here only acts on the conditional continuous phase.

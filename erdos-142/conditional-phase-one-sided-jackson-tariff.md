# Erdős #142: the one-sided cubic phase estimate

This strengthens the previously [proved conditional cubic tariff](https://github.com/eliottcassidy2000/each-problem/commit/9eef35b3c0c0124b1171e31c43c7c183bfa6647b), under exactly the same conditional leading square-profile assumption on actual interval maxima. Write \(F(t)=t^\alpha C(\log_2 t)\) for the limiting profile, \(C\) positive continuous and 1-periodic, \(U=\max C\), and \(\omega=\log_2 3\). Under the hypothesis, physical partitioning makes \(F\) nondecreasing. Put
\[
E=\int_0^1\frac{(C(s+\omega)-C(s))^2}{C(s)}\,ds.
\]
For every continued-fraction denominator \(q\ge4\) of \(\omega\),
\[
\operatorname{osc} C \ll \frac{\alpha U}{q}+q\sqrt{UE}.
\]
In particular the previous resolution error \(O_\alpha(Uq^{-\alpha})\) improves to \(O(\alpha U/q)\). No smoothness or bounded partial quotient hypothesis is needed.

## Proof

Monotonicity gives the one-sided speed limit, for all \(h\ge0\),
\[
C(s+h)\ge 2^{-\alpha h}C(s)\ge C(s)-Kh,\qquad K=\alpha U\log 2.
\]
The maximum therefore propagates forward and the minimum backward. Let \(P\) be convolution by the normalized positive Jackson kernel \((\sin(\pi Mx)/\sin(\pi x))^4\), \(M=\lfloor(q+1)/2\rfloor\). Its degree is \(<q\); its mass outside \(|x|\le A/q\) is at most \(1/4\) for an absolute fixed sufficiently large \(A\), by the kernel's \(O(M^{-3}|x|^{-4})\) bound. It suffices to treat \(q>4A\): for smaller \(q\), periodicity and the speed limit already give \(\operatorname{osc} C\le K\).

Write \(M_0=\max C,\ m_0=\min C\), \(B=M_0-m_0\). Center the kernel at a point \(A/q\) ahead of a maximizing point and \(A/q\) behind a minimizing point. On the former window \(C\ge M_0-2KA/q\), on the latter \(C\le m_0+2KA/q\). Outside those windows the worst possible contribution is the full oscillation \(B\), but it has mass at most \(1/4\) in each evaluation. Subtracting gives
\[
 2\|PC-\textstyle\int C\|_\infty \ \ge\ B/2-4KA/q.
\]
Thus a one-sided estimate at the extrema suffices; no uniform two-sided approximation of the original \(C\) is needed.

As in the previous note, the \(1,\dots,q-1\) frequencies have rotation phases pairwise separated by \(>1/(2q)\) and separated from zero by the same amount. Consequently the sum of their inverse-squared multipliers \(|e^{2\pi i k\omega}-1|^{-2}\) is \(O(q^2)\). Fourier Cauchy–Schwarz bounds \(\|PC-\int C\|_\infty\ll q\|C(\cdot+\omega)-C\|_2\le q\sqrt{UE}\). Combining proves the bound.

## Mode obstruction for quantitative improvements

For fixed \(0<\alpha<1\), \(C_q(s)=1+(a/q)\cos(2\pi q s)\) with sufficiently small \(a>0\) depending only on \(\alpha\) gives positive profiles and \(F_q\) nondecreasing and subadditive for every \(q\). Indeed \(t^{1-\alpha}F'_q(t)\) is bounded above uniformly and is bounded below by a positive constant for small \(a\). For \(u/t=x\le\delta\), \(F_q(t+u)-F_q(t)\le O_\alpha(x)t^\alpha\le (1-a)x^\alpha t^\alpha\le F_q(u)\), with fixed sufficiently small \(\delta\); for \(x\in[\delta,1]\), use the positive minimum of \(1+x^\alpha-(1+x)^\alpha\) and take \(a\) smaller if needed. Here the oscillation is \(2a/q\) and \(E\asymp_\alpha q^{-2}\|q\omega\|^2\), so good rational returns can hide an order \(q^{-1}\) mode. These are admissible continuous models, not actual Erdős maxima. Neither signed mean is established, and relative phase control alone does not give additive \(o(1)\) in the deficit.

Archive links: [physical windows before a gap argument](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312), [Huffman average versus pointwise phase](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The [peer's finite-rank signed-shift return](https://github.com/eliottcassidy2000/each-problem/commit/84ec0cb54332474c66f8bf159bbca117c5084c01) acts on literal physical exchanges, whereas these windows evaluate the conditional macroscopic phase only.

# A log–log Jensen energy ledger for the actual interval maximum

Use the notation of [dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5): \(R(n)=r_3(n)\), \(f(n)=\log(n/R(n))+d\log\log n-B\), and \(E_p(n)=f(n^{p^2})-f(n^p)^2/f(n)\). Fix \(d\ge0,B\in\mathbb R\), an integer \(p\ge2\), and sufficiently large \(n_0\). Write
\[
a_n=\log\log n,\quad w_n=a_{n+1}-a_n,\quad
D_n=\log f(n^{p^2})-2\log f(n^p)+\log f(n),
\quad \Phi(u)=e^{-u}-1+u.
\]
There is a bounded remainder, independent of \(N\), in the exact sign ledger
\[
\sum_{n=n_0}^N w_n\frac{E_p(n)}{f(n^{p^2})}
= -\sum_{n=n_0}^N w_n\Phi(D_n)+O(1).
\]
The right-hand energy is comparable to \(\sum w_n D_n^2\) with positive fixed constants. This is unconditional for the interval maximum; it uses the growth lower bound cited in issue #5, not the square-mean hypothesis.

**Proof.** Partition an interval of length \(m\ge n\) into at most \(\lceil m/n\rceil\) intervals of length at most \(n\). Then \(f(m)\ge f(n)-\log2\). In the other direction the AP-free product \(A+2nB'\) and a partition into two blocks give \(R(nm)\ge R(n)R(m)/2\), as in the [phase profile proof](https://github.com/eliottcassidy2000/each-problem/commit/01e69cf78ccee9491f908d3d44b3bc0285f22e16). For each fixed integer \(q\ge2\) this implies \(f(n^q)\le q f(n)+O_q(1)\) (the \(d\log\log n\) discrepancy is bounded above for \(d\ge0\)). Consequently \(D_n\) is uniformly bounded.

To telescope with a summable discretization error, put \(F(n)=\max_{n_0\le j\le n}f(j)\) and \(H(x)=\log F(\lfloor\exp(\exp x)\rfloor)\). Then \(0\le F-f\le\log2\). The growth input gives \(f(n)\gg(\log n)^\beta\) for some \(\beta>0\) on the tail, so replacing \(\log f(n)\) by \(\log F(n)\), including at the shifted power arguments, has finite total \(w_n\)-weighted error. Also \(H\) is nondecreasing and has uniformly bounded increase over any interval of fixed length on the tail: compare the corresponding integers \(n,m\) using \(m\le n^q\) with fixed sufficiently large \(q\). For each of the fixed shifts \(b=0,\log p,2\log p\), the per-cell quadrature error on \([a_n,a_{n+1}]\) is at most
\[
w_n\big(H(a_{n+1}+b)-H(a_n+b)\big).
\]
Its sum is finite: group cells by \(\lfloor a_n\rfloor\), use uniform bounded variation on each enlarged unit interval, and sum their maximum mesh sizes. These sizes are at most \(O(e^{-j}\exp(-e^j))\) in group \(j\), by the derivative of \(\log\log n\). On the left endpoints the shifted powers are exact. The resulting integral of \(\Delta_b^2H\), with \(b=\log p\), is bounded uniformly in its upper endpoint by cancellation: if \(J(x)=\int_0^b[H(x+b+u)-H(x+u)]\,du\), the integral from \(a\) to \(c\) equals \(J(c)-J(a)\). Thus \(\sum w_nD_n=O(1)\). Finally \(E_p/f(n^{p^2})=1-e^{-D_n}=D_n-\Phi(D_n)\); on the bounded range of \(D_n\), Taylor's theorem compares \(\Phi(D_n)\) to \(D_n^2\).

**Conditional use.** If the square-mean hypothesis holds, the prior continuous profile gives \(f(n)=(\log n)^t P(\log_2\log n)+o(1)\). Then the log–log-weighted normalized cube mean converges to
\[
-\int_0^1\Phi\!\big(\Delta_{\log_2 3}^2\log P(s)\big)\,ds.
\]
Indeed the \(o(1)\) errors vanish in the weighted mean, and the mesh in \(a_n\) tends to zero, so averaging the remaining continuous periodic function gives its period average. This limit is zero exactly for constant \(P\), by irrational rotation. Hence after the square test it is enough to prove a **nonnegative limsup for that weighted normalized cube mean**, equivalently \(o(\log\log N)\) for its nonnegative energy. The unconditional lemma yields the opposite upper bound, not this lower bound. It neither proves the square test nor forces a small energy for the actual \(R\).

# Near-linear explicit cutoff for arbitrary critical seven-killer banks

This sharpens the [finite demodulation cutoff](https://github.com/eliottcassidy2000/each-problem/commit/3460fc1eee93554788e88b73ae8f0f699fcb44c2) and [compactness escape](https://github.com/eliottcassidy2000/each-problem/commit/61e1ce3a946dc7f832014bce3957f742ffcf34ca). If \(I\) has length \(0<L\le1\) and seven positive integer speeds have minimum \(V\), define
\[
m=\left\lceil\log_2(7203/L^6)\right\rceil.
\]
If \(V\ge28m/(\pi L)\), their common safe mass in \(I\) at radius \(1/14\) is at least \(L^7/4802\). The speed cutoff is \(O(L^{-1}\log(2/L))\), rather than \(O(L^{-7})\). The seven speeds need not be distinct. A cutoff of order at least \(1/L\) is necessary (take consecutive speeds and a short interval starting at zero).

## Smooth observation rather than a hard interval
Let \(S(t)\) count bad rows and \(G=|\{t\in I:S(t)=0\}|\). Use the nonnegative window \(\omega\) obtained by convolving an interval indicator of length \(a=L/14\) with \(m\) probability-uniform intervals of length \(L/(14m)\). The support has length \(L/7\), \(0\le\omega\le1\), and \(\int\omega=a\). With \(R=14m/(\pi LV)\), its Fourier transform at \(f\ne0\) is at most \(a(RV/|f|)^m\) in modulus. Put \(d_i=v_i-V\), and \(a_1=\sin(\pi/7)/\pi>1/12\). For every translate of \(\omega\) supported inside \(I\),
\[
\left|a_1\sum_i\int\omega(t)e^{2\pi i d_i t}\,dt\right|\le 2G+42aR^m.
\]
Indeed \(\int\omega|S-1|=\int\omega(S-1)+2\int_{\{S=0\}}\omega\), and the latter safe contribution is at most \(2G\). Each bad row has mean \(1/7\) and its nonzero Fourier coefficients have magnitude at most \(1/|k|\). The sum of its nonconstant integrals against \(\omega\) is bounded by \(3aR^m\), since \(2\sum_{k\ge1}k^{-m-1}<3\) for \(m\ge2\). After demodulation by \(V\) keep every first harmonic. In the remaining terms \(|kv_i-V|\ge(k-1)V\) for \(k\ge2\), or \(|k|V\) for \(k\le-1\), so the off-resonant error is bounded by a further \(3aR^m\) per row. These absolute convergences justify the Fourier sums by integration against the compact window.

## One shift per unwanted frequency
Order the distinct positive differences \(d_1<\cdots<d_s\), \(s\le6\), and use \(h_j=\min(L/7,1/(2d_j))\). Start the support window at the beginning of \(I\). Every subset-sum translate by the \(h_j\) stays inside \(I\). Apply the product of the normalized translation differences \((T_{h_j}-e^{2\pi i d_jh_j})/2\) to the Fourier observation as a function of its translation. Its coefficient sum in absolute value is at most one; it annihilates exactly all the named unwanted frequencies. The surviving zero-frequency term has modulus at least
\[
a_1 a\prod_{j\le s}|\sin(\pi d_jh_j)|
\ge \frac{L}{168}\prod_{j=1}^6\min(2jL/7,1)
\ge 2L^7/2401.
\]
Use \(d_j\ge j\), the sine chord bound, and \(\min(2jL/7,1)\ge L\min(2j/7,1)\). Padding the product to six lowers the bound. Combining gives \(G\ge L^7/2401-\frac32 LR^m\). The stated speed cutoff ensures \(R\le1/2\), and the choice of \(m\) makes the last term at most \(L^7/4802\). The smooth window suppresses the off-resonant error without changing the physical safe set. This closes the quantitative far-tail problem only, not the arbitrary compact family or unrestricted Lonely Runner.

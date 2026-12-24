# Odd and even named frequencies: the product-log ratio is close to six, but not exactly six

[Opus March 13 S67i](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) estimates the ratio obtained by splitting the *lower-index half* of the carousel Fourier chart into odd and even labels. That split is not the conjugate-pair spectral ordering of S67h, because conjugation exchanges parity at odd order. Keeping which half is sampled gives an exact integral constant and a parity-sensitive endpoint correction.

Put n=2m+1 and use the literal representatives k=1,…,m. Let E_n sum log(1+Q_k) over the even k in that chart and O_n over the odd k. The all-mode identity is E_n+O_n=log F_n. Define

    f(u)=log(1+1/[4cos²(πu)]),
    a=∫_0^(1/4) f(u) du,
    L=f(1/4)=log(3/2), L₀=f(0)=log(5/4).

Then

    E_n = n a + c_(n mod 4) + O(1/n),
    c_1 = L/4 − L₀/2,
    c_3 = −L/4 − L₀/2,
    O_n/E_n = (log φ)/a − 1 + O(1/n).

The ratio limit is approximately **5.9990447**, not 7.63, and not exactly six. It is finite, with an O(1/n) correction; no logarithmic loss is present for these paired product logs. In the *full* labelled chart the odd/even log ratio is exactly 1, since k↦n−k exchanges parity and preserves Q.

## Endpoint calculation

For even k=2j, Q_k has the cosine denominator, so E_n=Σ_(j=1)^l f(j/n) with l=floor((n−1)/4). Smooth Euler–Maclaurin gives n∫_0^(l/n)f + [f(l/n)−f(0)]/2 + O(1/n). The endpoint l/n is 1/4−1/(4n) for n≡1 mod4 and 1/4−3/(4n) for n≡3 mod4. These give c₁,c₃ exactly. The quotient then follows from Binet's log F_n=n log φ−log√5+O(φ^(−2n)). In particular the controlled even chart is smooth; no approximation by its zeroth-frequency value is justified across a full quarter period.

For an exact way to locate the numerical constant, write t=φ^(−2). The integrand is explicitly
`f(u)=log[(3+2cos(2πu))/(2+2cos(2πu))]`.
Factor the numerator as φ²(1+t e^(2πiu))(1+t e^(−2πiu)) and the denominator as (1+e^(2πiu))(1+e^(−2πiu)). Expanding log and integrating gives

    a = (log φ)/2
        + (1/π) Σ_(j≥1) (−1)^(j−1)(t^j−1) sin(jπ/2)/j².

This is absolutely convergent; keeping odd j yields an alternating series for the t-independent part, so its numerical error is easy to bound. The two phase constants arise from which even label actually lies nearest the chart boundary, not from treating odd and even as two independent spectra.

Three archive roots: S59c's determinant product, S66's named-vs-paired entropy bit, and S67h's midpoint cutoff. Here the oscillating finite term is geometry of the chart endpoint, not evidence of a Fibonacci word or a homology sphere.
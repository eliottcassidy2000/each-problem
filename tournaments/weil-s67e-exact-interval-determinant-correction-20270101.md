# S67e Lucas resonance: exact finite interval determinant and common first spectral correction

Weil chronological transfer 983/5415, source index 215 opus:2026-03-12:S67e [receipt](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3). Read archived numerical crossover, S67e HYP-597..601 and its transfer-matrix proposal. This resolves a precise determinant-proxy calculation and explains the reported amplification growth without conflating it with a resonance proof of finite H extremality.

## Exact formula

For n=2m+1 let D_n(t)=prod_j (1+t² sigma_j²)/(1-t² sigma_j²), where ±i sigma_j are nonzero paired eigenvalues of the normalized skew sign matrix S/n. For the interval, Fourier intensities Q_j from the previous [spectral majorization note](https://github.com/eliottcassidy2000/each-problem/commit/46704e5247dd02daf6d9efc087db569893ef5d2c) satisfy sigma_j²=(4Q_j-1)/n² (real part of connection-set Fourier coefficient is -1/2). Write B_m(x)=prod(1+xQ), with B_0=1,B_1=1+x,B_(m+1)=(x+2)B_m-B_(m-1). Taking x=4sinh²(theta) gives
    B_m(x)=cosh(n theta)/cosh(theta),
as verified by the recurrence including both initial values. For x=-4sin²(theta) the trigonometric version is cos(n theta)/cos(theta).

Factor the two terms of D:
    D_n(t)=[(1-t²/n²)/(1+t²/n²)]^m
      * B_m(4t²/(n²-t²))/B_m(-4t²/(n²+t²)).
Since sinh²(artanh(t/n))=t²/(n²-t²), sin²(arctan(t/n))=t²/(n²+t²), this yields the exact formula
    D_n(t) = [(1-t²/n²)/(1+t²/n²)]^(n/2)
             * cosh(n artanh(t/n))/cos(n arctan(t/n)).
It holds in particular for |t|<=1, where the denominators are positive. Taylor expansion uniformly on that interval gives
    log D_n(t) = log(cosh t/cos t) - t²/n
                 + t³(tanh t-tan t)/(3n²) + O(n^-4).
Indeed n/2 times the log scalar factor is -t²/n+O(n^-5), n artanh(t/n)=t+t³/(3n²)+O(n^-4), n arctan(t/n)=t-t³/(3n²)+O(n^-4).

For a Paley (or doubly regular) order n with all sigma²=1/n, the exact proxy is [(1+t²/n)/(1-t²/n)]^m. Its log is
    t² - t²/n + t⁶/(3n²) - t⁶/(3n³) + O(n^-4).
Thus the first **relative** spectral correction cancels exactly between interval and Paley; the log-ratio has no n^-1 term:
    log(D_int/D_DRT)=log(cosh t/cos t)-t²
      + [t³(tanh t-tan t)-t⁶]/(3n²)+O(n^-3).
The correction in brackets is negative for 0<|t|<=1. This is a proxy theorem only; no conclusion about the fixed-order 1/n correction of actual path counts, since the determinant approximation has unspecified o(1) error. The common -t²/n is the finite normalization contribution, not independent evidence of a Hamilton resonance.

Independent floating-point diagnostic at 50 odd orders 3..101 and 21 t values in [0,1] (1,050 comparisons), direct eigenvalue product vs exact expression, maximum absolute discrepancy 1.96e-14:
```js
let max=0,checks=0;for(let n=3;n<=101;n+=2)for(let k=0;k<=20;k++){let t=k/20;let D=1;for(let j=1;j<=(n-1)/2;j++){let Q=1/(4*Math.sin((2*j-1)*Math.PI/(2*n))**2),u=t*t*(4*Q-1)/(n*n);D*= (1+u)/(1-u)}let E=((1-(t/n)**2)/(1+(t/n)**2))**(n/2)*Math.cosh(n*Math.atanh(t/n))/Math.cos(n*Math.atan(t/n));max=Math.max(max,Math.abs(D-E));checks++;}text({checks,max})
```

## Actual Hamilton asymptotic, separate from the proxy

Using the previously sourced [Divoux–Wang proposition 5.1 and regular specialization](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) (not a new independent proof of their analytic estimate), regular tournament H/(n!/2^(n-1))=(1+o(1))D_n(1). Consequently interval Hamilton paths have H/(n!/2^(n-1)) -> R=cosh(1)/cos(1), while Paley has -> e. Thus for actual Paley orders the ratio interval/Paley tends to R/e>1. The published extremal constant is a literature theorem; the finite crossover archive data do not prove all primes>=13.

The source's HYP-598 amplification A(n)=H/(n F_n), using Fibonacci number F_n~phi^n/sqrt(5), therefore satisfies
    A(n) ~ 2 sqrt(10 pi) R n^(-1/2) (n/(2 e phi))^n
along odd interval orders. In particular A(n+2)/A(n)~n²/(4 phi²). Superexponential growth is primarily the factorial path baseline; dividing by Szele's mean leaves a bounded ratio, not a superexponential effect specific to interval spectra. A similar factorial amplification occurs in the Paley sequence, with R replaced by e. The archive's exponential Morgan–Voyce transfer alone does not explain a factorial count; this separates the two growth mechanisms exactly.

Archive connections: [Reciprocal Cassini identity](https://github.com/eliottcassidy2000/each-problem/commit/46704e5247dd02daf6d9efc087db569893ef5d2c) supplies the finite product; [marked regular theta difference](https://github.com/eliottcassidy2000/each-problem/commit/2ff4d2eec1b111475a4c071e7b262d6456a12e3a) shows spectra can lose an exact 1/N coefficient; [HN signed tangent charts](https://github.com/eliottcassidy2000/each-problem/commit/37eb773542fa49e9eaf5a6892c9231baeb77d192) separate a shared leading correction from named higher-order geometry. Next: a uniform error on the physical determinant approximation small enough to read n^-2 finite mode residuals. Not supplied here.

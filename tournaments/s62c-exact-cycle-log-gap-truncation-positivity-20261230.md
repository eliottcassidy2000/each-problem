# Transfer S62c (205): exact all-order cycle-log spectral gap and finite truncation positivity

2026-12-30, archive transfer 494. Source [opus S62c](https://github.com/eliottcassidy2000/math/commit/011e523545c481360f9a882b6993086b2528d21c) and [its actual cycle-expansion script](https://github.com/eliottcassidy2000/math/blob/011e523545c481360f9a882b6993086b2528d21c/04-computation/weil_rh_tournament.py), which tests Σ(s_k(I)−s_k(P))/k through 13 and proposes a Hamilton approximation. We close the spectral sign rigorously, using [all-order Pfaffian coefficient extremality](https://github.com/eliottcassidy2000/each-problem/commit/42af0ad7f87c8a6bef4bd13a1e991adc062ba5ac) and [odd-step carousel characteristic polynomial](https://github.com/eliottcassidy2000/each-problem/commit/9a2b3e868a5b270b1465a6e2ab8ebdc0441d05df). The Hamilton approximation is NOT established.

Let T regular of order n=2m+1≥5, and non-Perron adjacency eigenvalues λ_j=(-1±it_j)/2 (one pair per j). Write
    L_T(u)=Σ_(k≥1) u^k/k · (tr(A_T^k)−m^k)
          =−log ∏_j[(1+u/2)²+u²t_j²/4].
For 0≤u≤1/m this series is absolutely convergent: each pair magnitude squared is at most m(m+1)/2 by the fixed Frobenius sum over pairs, so |λ|/m≤sqrt((m+1)/(2m))<1. The expression is a log determinant of the centered adjacency, not a simple-cycle count.

Pfaffian coefficientwise inequality gives ∏(a+b t_j²) uniquely minimized by the carousel when a,b>0 (n≥5); AM-GM maximizes it at flat spectrum, if a DRT exists. Thus L_T(u) is globally maximized by the carousel and minimized by DRT, both strict away from their respective classes for u>0. This holds over all regular tournaments, not only prime circulants. It proves the signed infinite-cycle-log inequality, not individual odd-cycle inequalities.

At u=1/m, write r=1+1/m. The carousel's non-Perron characteristic polynomial from the odd-step transfer is ((x+1)^n+x^n)/(2x+1), so its centered determinant is (m/n)(1+r^n). For a DRT, all t_j²=n; its corresponding determinant is [(1+1/m)(1+1/(2m))]^m. The exact positive log advantage is therefore
    g_m=L_car(1/m)−L_DRT(1/m)
       =(m+1)log(1+1/(2m))−(1/2)log(1+1/m)
         −log cosh((m+1/2)log(1+1/m)).
In particular it converges to 1/2−log cosh(1)≈0.06621917; the exponential ratio converges to sqrt(e)/cosh(1). The normalized Paley cycle log does NOT converge to zero: it tends to −3/2 (including k=1), while the carousel tends to −log(e cosh(1)). Their k=1 terms are identical, so the difference is unaffected.

## The archived finite truncation sign is also all-order

Let n≥11 admit a DRT, and truncate the difference after K≥10. For m≥5 put x=1/(2m)≤0.1. Elementary alternating log bounds give
    (m+1)log(1+x)−.5log(1+2x) ≥ .5−x/4−x²/2 ≥ .47,
    (m+.5)log(1+2x) ≤ 1+x²/3+4x³/3 ≤ 1.004667.
Since the derivative of log cosh has magnitude ≤1 and log cosh(1)<.435 (e.g. positive Taylor bounds on cosh(1) and the exponential), g_m>.0303.

For either parent the sum of squared normalized nontrivial magnitudes is (m+1)/m≤1.2. The Poisson/geometric tail estimate
    |Σ_(k>K) s_k/k| ≤ ((m+1)/m)·r_max^(K−1)/[(K+1)(1−r_max)]
follows termwise, where s_k=Σ(λ/m)^k. For the carousel at n≥11, r_max=1/[2m sin(π/(2n))]<.71 by sin t≥t−t³/6, π>3.14. For DRT r_max=√(n+1)/(n−1)<.35. At K=10 the sum of the two absolute tails is
    ≤1.2[.71^9/(11·.29)+.35^9/(11·.65)] < .018,
and decreases afterward. Hence every truncation K≥10 has positive difference. At n=7 the archived truncation K=6 gives exactly 7/729>0 (direct cyclic integer convolution); at n=11 K=10 gives 825099/19531250>0, consistent with the uniform estimate. The archived truncation K=min(n−1,13) is therefore positive for **all** primes p≡3 mod4, p≥7, with the p=3 tie. This rigorously closes the tested spectral proxy sign.

The asymptotic log gap is small and finite. Neither it nor the determinant extremality implies a permanent or Hamilton inequality, because overlapping closed walks need the named cluster corrections. Also the elementary quadratic Gauss-sum modulus proof does not require an unproved Riemann hypothesis: expanding |g|² and summing additive characters gives p directly. The source's geometric RH language is a motivation, not an equivalence or a dependency of the above proof.

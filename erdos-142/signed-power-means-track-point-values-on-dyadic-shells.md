# Signed power means track the point values on typical dyadic shells

For \(f(n)=\log(n/r_3(n))+d\log\log n-B\), write \(E_p(n)=f(n^{p^2})-f(n^p)^2/f(n)\), and \(M_p(N)=N^{-1}\sum_{n=n_0}^N E_p(n)\) as in [the signed-mean target](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). For fixed \(d,B\) and fixed integer \(p\ge2\), with \(n_0\) chosen in the eventually positive range,
\[
 \frac1J\sum_{J\le j<2J}
    \sup_{2^j\le N<2^{j+1}} |M_p(N)-E_p(N)|
 =O_{p,d,B}\!\left(\frac{\log J}{\sqrt J}\right).
\]
In particular, if both signed means vanish, both point values must already tend to zero uniformly within all shells outside a density-zero exceptional set of shell indices. Arithmetic mean cancellation cannot hide a persistent pointwise residual carried by a positive proportion of shell indices. This does not estimate the residual itself or settle the exceptional shells.

## Uniform bound for the nonlinear quotient

Put \(F(n)=\log(n/r_3(n))\). Use an optimal progression-free digit set in \([0,\lceil n/2\rceil)\) in each of \(p\) base-\(n\) positions: \(x+z=2y\) has no carry in either expression, so any progression is digitwise constant. Thus \(r_3(n^p)\ge r_3(\lceil n/2\rceil)^p\ge(r_3(n)/2)^p\), the last step by partitioning \([0,n)\) into two intervals. Consequently \(F(n^p)\le pF(n)+p\log2\). Since \(F\to\infty\), for fixed \(d\ge0,B\) this gives \(0<f(n^p)\le C_p f(n)\) for large \(n\) (the same proof works for fixed negative \(d\) if \(F\gg\log\log n\)). The map \((a,b,c)\mapsto c-b^2/a\) is uniformly Lipschitz on the convex region \(a>0,0\le b\le C_p a\), via its partial derivatives. This avoids paying a diverging derivative for the quotient.

## Comparison across the last logarithmically many shells

Write \(F_j=-\log(r_3(2^j)/2^j)\). The \(F_j\) are nondecreasing and \(F_j=O(\sqrt j)\) by Behrend. If \(2^l\le y\le2^u\), partitioning by intervals of lengths \(2^l\) or \(y\) gives
\[
 F_l-\log(1+2^l/y)\le F(y)\le F_u+\log(1+y/2^u).
\]
Take \(h=\lceil 3\log_2 J\rceil\). For \(2^j\le N<2^{j+1}\) and \(n\in[N2^{-h},N]\), each pair \(n^a,N^a\), \(a=1,p,p^2\), lies between outer dyadic exponents \(a(j-h)-h\) and \(a(j+1)+h\), with at least \(h\) buffer. Therefore
\[
 |f(n^a)-f(N^a)|\le F_{a(j+1)+h}-F_{a(j-h)-h}
                     +O_{a,d}(2^{-h}+h/J).
\]
For the earlier \(n<N2^{-h}\), use the uniform \(O_{p,d,B}(\sqrt J)\) bound on \(E_p(n)\), following from the same no-carry ratio and Behrend; finitely many starting values and the missing \(n_0-1\) terms are harmless. The Lipschitz inequality now bounds the entire difference \(M_p(N)-E_p(N)\) by the three increments, \(O(h/J)\), and \(O(2^{-h}\sqrt J)\). Summing in \(j\), every positive dyadic increment occurs \(O_p(h)\) times, so the normalized total is \(O_p(h/\sqrt J)\). All estimates hold for the actual interval maxima, with no independence between extremizers or assumption of polynomial-scale density stability.

The result leverages the [previous common-shell sandwich](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md). It is distinct from a claim that signed means on ordinary integers can be replaced by an arithmetic average over dyadic indices.

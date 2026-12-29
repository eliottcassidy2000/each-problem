# A signed-power identity on logarithmic-logarithmic time

This identifies an unconditional sign and a quadratic loss for a **different, dilation-invariant averaging measure** on the actual interval maxima of Erdős #142. It does not show the two arithmetic means in [issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) vanish.

For real \(x\) sufficiently large, put \(f(x)=\log(x/r_3(\lfloor x\rfloor))+d\log\log x-B\) and \(u(s)=\log f(\exp(\exp s))\). Fix \(p\ge2\) and \(a=\log p\). Use the same definition \(E_p(x)=f(x^{p^2})-f(x^p)^2/f(x)\). Then, exactly,
\[
 D_p(s)=u(s+2a)-2u(s+a)+u(s),
 \quad \frac{E_p(x)}{f(x^{p^2})}=1-\exp(-D_p(s)),
 \qquad x=\exp(\exp s).
\]
For fixed \(p,d,B\), \(D_p\) is bounded. To see this, the [no-carry product](https://github.com/eliottcassidy2000/each-problem/commit/012481ae8e1ec766e93d2f914ff935b344c55d81) gives the upper ratio \(f(x^p)/f(x)\ll_p1\), by using integer base \(\lfloor x\rfloor\). For the opposite ratio, partition \([0,\lfloor x^p\rfloor)\) into intervals of length at most \(\lfloor x\rfloor\); this gives \(\log(x^p/r_3(\lfloor x^p\rfloor))\ge\log(x/r_3(\lfloor x\rfloor))-o(1)\). The \(d\log\log\) term changes by the fixed amount \(d\log p\), while \(f(x)\to\infty\), so both ratios are bounded. Therefore \(u(s+a)-u(s)\) is bounded, and
\(\int_{s_0}^S D_p(s)\,ds=O(1)\) by canceling the shifted first differences.

Let \(\langle\cdot\rangle_S\) be the uniform average over \(s\in[s_0,S]\). For constants \(0<c<C\) depending only on the fixed parameters, Taylor's formula on the bounded range yields
\[
 -C\langle D_p^2\rangle_S-O(S^{-1})\ \le\
 \left\langle \frac{E_p(x)}{f(x^{p^2})}\right\rangle_S
 \ \le\ -c\langle D_p^2\rangle_S+O(S^{-1}).
\]
In particular the normalized log-log mean has nonpositive limiting upper bound, and it converges to zero if and only if the log-log quadratic curvature tends to zero. Opposite signs cannot cancel in this measure unless the quadratic curvature itself disappears. Using \(f(x^p)^2/f(x)\) as denominator gives the companion nonnegative sign with the same equivalence.

**Relation to the dossier's measure.** If the original arithmetic mean tends to zero, the [typical-shell pointwise comparison](https://github.com/eliottcassidy2000/each-problem/commit/012481ae8e1ec766e93d2f914ff935b344c55d81) forces \(E_p(N)=o(1)\) uniformly on a family of dyadic shells of density one. The omitted shells have log-log density zero: each shell of index \(j\) carries \(O(1/j)\) log-log mass, and summation in dyadic blocks of indices gives \(o(\log J)\) up to index \(J\). The normalized residual is bounded on all shells, so the normalized log-log mean vanishes. Replacing an integer \(N\) by \(x\in[N,N+1)\) is harmless: at each of the three powers the numerator changes its logarithm by \(O(1/N)\); the rank changes by at most \(O(N^{a-1})\) at exponent \(a=1,p,p^2\), while Behrend gives \(r_3(N^a)\ge N^{a-o(1)}\). The bounded-ratio Lipschitz estimate gives the same \(o(1)\) for \(E_p\).

This necessary condition is insensitive to extremely sparse exceptional shells and to certain subleading terms. In particular it is not the dossier's equivalence, which uses the unnormalized arithmetic means with one fixed pair \((d,B)\). The missing step is a genuine estimate on curvature of the actual extremal function, not normalization alone.

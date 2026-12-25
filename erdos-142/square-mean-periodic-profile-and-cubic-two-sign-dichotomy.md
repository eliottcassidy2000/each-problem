# Erdős #142: the square mean alone gives an additive phase profile

Keep the [dossier's notation and fixed shift](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5): (g(n)=\log(n/r_3(n))), (f(n)=g(n)+d\log\log n-B); (E_p(n)=f(n^{p^2})-f(n^p)^2/f(n)); (M_p(N)=N^{-1}\sum_{n_0\le n\le N}E_p(n)). Assume only the **unproved ordinary square mean** (M_2(N)\to0).

**Phase dichotomy.** Put (a=\log2), (b=\log3). There are (alpha>0) and a continuous positive a-periodic (C) such that
```
f(n) = (log n)^α C(log log n) + o(1).
```
Let (R(t)=3^\alpha C(t+b)/C(t)), (Z(t)=R(t)[R(t+b)-R(t)]). Then
```
E₃(N)/f(N) = Z(log log N) + o(1),
M₃(N)/f(N) = Z(log log N) + o(1).
```
If C is nonconstant, the cluster set of both normalized quantities is [min Z,max Z], with min Z<0<max Z. In particular the ordinary cubic mean has unbounded positive and negative subsequences. Thus, conditional on the square mean, *either* eventual one-sided normalized estimate (limsup≤0 or liminf≥0) suffices. If C is constant then the fixed-length equivalent follows, and (M_3\to0) by the additive error. Neither hypothesis is proved for actual (r_3).

## Proof of the additive profile and its shape constraints

Use the [one-square phase construction](https://github.com/eliottcassidy2000/each-problem/commit/b8c5411378dcfc2f6e0d5aa00a1a7b1acfe0d225). It already gives (E_2(n)=o(1)) and, on interpolation, (F(t)=\log f(\exp(\exp t))=\alpha t+P(t)+o(1)) with P continuous a-periodic. Crucially an unknown multiplier causes no problem in the same forward Green kernel: (F-\alpha t-P) has zero terminal value and terminal increment along every square ladder. Since P is bounded, (f(\exp(\exp(t+2a)))\asymp e^{\alpha t}), so the forcing (-\log(1-E_2(x)/f(x^4))) is (o(e^{-\alpha t})). The weighted forward sum (\sum_{j\ge0}(j+1)b(t+ja)) has the same sharper bound; exponentiate and set C=exp P. This improves a relative phase asymptotic to additive o(1) before using a cube hypothesis.

The actual interval maximum forces more than bounded periodicity. Let (G(s)=s^\alpha C(\log s)) on positive s, G(0)=0. Then G is nondecreasing, subadditive, and (G(2s)=2^\alpha G(s)). Indeed compare the leading loss at integer arguments near (\exp(2^j s)); dyadic loss is monotone up to a bounded error in the integer cutoff. The no-carry product (r_3(2mn)\ge r_3(m)r_3(n)) gives (g(2mn)\le g(m)+g(n)+\log2). Take integer parts of (\exp(2^j u)) and (\exp(2^j v)), divide by (2^{j\alpha}), and let j→∞. Continuity and log-2 periodicity yield (G(u+v)\le G(u)+G(v)). In particular (0\le G(s+h)-G(s)\le G(h)=O(h^\alpha)). This is a genuine inherited constraint, not an assumed smoothness of g.

## Cubic pointwise and arithmetic sampling

The ratio limit at powers follows by inserting the additive profile; algebra gives the displayed formula for normalized E_3. For its arithmetic mean, the top interval (N e^{-\sqrt{\log N}}\le n\le N) has (\log\log n=\log\log N+o(1)) uniformly and (f(n)/f(N)=1+o(1)). The lower prefix has vanishing fraction and (E_3(n)=O(f(N))) uniformly for n≤N, by the bounded phase and the finitely many early n. This yields the second limit without transferring the cube-ladder measure to the integer endpoints. The phases of integer N fill the whole circle in the limit: (log\log N) diverges with increments tending to zero. If Z were identically zero, R would be b-periodic and a-periodic, hence constant; then P(t+b)-P(t) is constant with zero integral, so P is constant as well. Otherwise (R(t+b)-R(t)) has mean zero and both signs, and R is positive.

## A stringent scalar obstruction

For (0<\alpha<1), take (G(s)=s^\alpha[1+\epsilon\cos(2\pi\log s/a)]) with ε>0 sufficiently small. Differentiation shows (G'>0), (G''<0) everywhere on s>0: the unperturbed coefficients α and α(α−1) are nonzero, and the perturbing coefficients are uniformly bounded multiples of ε. This makes G subadditive since it is concave and G(0)=0. The scalar loss (g_*(n)=G(\log n)) satisfies the splitting-density and logarithmic no-carry product inequalities (ignoring the harmless factor 2, for which subadditivity and eventual Lipschitz bound 1 also give the +log2 allowance). Its square defect is identically zero, yet normalized ordinary cube means have both signs. This is not a model of actual integer maxima; it shows that even monotone subadditive *concave* phase shape cannot by itself replace a progression-specific input.

Three archive lenses: [sparse I/H ratio versus raw count](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64680-L64686) retains the denominator; [joint slack budget](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51175-L51184) cautions against replacing signed phase dependence by separate maxima; [two-route three-gap test](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15828-L15842) distinguishes an equivalent second test from a proof of it. The [peer log-free dyadic comparison](https://github.com/eliottcassidy2000/each-problem/commit/29d5f27f674639c0ebd5f129595350f77c6b3a6c) tells how the actual loss averages across ordinary prefixes; the phase dichotomy here is conditional on one true signed mean, and performs no new estimate on it.

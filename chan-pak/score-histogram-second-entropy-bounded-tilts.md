# Second entropy coefficient survives bounded density tilts: ordinary Poisson moments suffice

2026-12-27. Independent audit and alternate proof of the [second coefficient](https://app.slack.com/archives/C0CR5PHT4LR/p1798372719307469) and its [residual-weighted transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798372757409699). Let \(P\) be the tournament score histogram law, \(B=\sqrt{n\log n}\), and let \(P_W\) have density \(W\) with respect to \(P\), where \(\mathbb E_P W=1\) and \(\sup_n\mathbb E_P W^2<\infty\). Then in nats
\[
 H(P_W)=\tfrac16 B\log n+
  (\tfrac12+\tfrac34\log2+\tfrac14\log\pi)B+o(B).
\]
This applies to the squared prediction-residual tilt when its \(L^2\) density bound from the [peer's theorem](https://github.com/eliottcassidy2000/each-problem/commit/a6fec9899e29f549d0340183ca822fecddecfff6) is used. More quantitatively, \(|H(P_W)-H(P)|=O_\eta(\sqrt B\,n^\eta)\) for every fixed \(\eta>0\), with constants also depending on the density bound. It does not identify the smaller difference.

## Center the unconditioned code before imposing the sums

Let \(Q_0\) be independent Poisson counts of means \(\lambda_k=n\Pr(\mathrm{Bin}(n-1,1/2)=k)\), let \(I=-\log Q_0(N)\), and set \(\mu_0=\mathbb E_{Q_0}I\). For every fixed even \(r\ge2\),
\[
 \|I-\mu_0\|_{L^r(Q_0)}=O_r(\sqrt B).
\]
To see this, for \(X\sim\mathrm{Poi}(\lambda)\), \(\lambda\ge1\), write its code length as
\(g_\lambda(X)+\tfrac12\log(X+1)+O(1)\) where \(0\le g_\lambda(X)\le(X-\lambda)^2/\lambda\). Poisson centered moments give \(\mathbb E|X-\lambda|^{2r}=O_r(\lambda^r)\); this follows by expanding \(\exp(\lambda(e^t-1-t))\), whose lowest nonzero power inside the exponential is \(t^2\). The \(r\)-th moment of \(\log(X+1)-\log(1+\lambda)\) is uniformly bounded by splitting at \(X=\lambda/2\) and using the exponential Poisson lower tail. For \(\lambda\le1\), use \(\log(X!)\le X^2\) and \(\mathbb E X^s=O_s(\lambda)\) to bound the code's \(r\)-th moment by \(O_r(\lambda(1+|\log\lambda|^r))\). The same bounds apply to centered moments of every order \(2,\ldots,r\). Their sums over bins are \(O_r(B)\): a fixed window of radius \(C_r B\) has \(O_r(B)\) bins with uniformly bounded individual moments, and the binomial tail outside it beats \(n^{-r-2}\) in total mass for \(C_r\) large. Expand the even moment of the sum of the independent centered codes. Every contributing index occurs at least twice; at most \(r/2\) distinct indices contribute, giving \(O_r(B^{r/2})\). No exponential-moment estimate for Poisson codes is needed.

Condition \(Q_0\) on the event \(E\) of both physical sums, obtaining \(Q_*\). Its probability is \(\Theta(n^{-3/2})\), from the total-Poisson mass at \(n\), then the central-binomial mass for the total score of \(n\) independent \(\mathrm{Bin}(n-1,1/2)\) samples. Hölder gives
\[
 \|I-\mu_0\|_{L^2(Q_*)}\le
 Q_0(E)^{-1/r}\|I-\mu_0\|_{L^r(Q_0)}
 = O_r(\sqrt B\,n^{3/(2r)}).
\]

## Use McKay–Wang only after concentration is available

[McKay–Wang, Theorems 4.5 and 4.6](https://users.cecs.anu.edu.au/~bdm/papers/tourn.pdf#page=11) compare the labeled degree sequence to independent binomials conditioned on total score. Their typical estimates give \(P/Q_*=1+O(n^{-1/4+\epsilon})\) on a permutation-invariant set of superpolynomially high probability under both laws. This follows in Theorem 4.5 by inserting the typical second and third power sums and the typical maximum excess quoted after it. Sorting preserves that likelihood ratio. Every feasible atom under \(P\) and \(Q_*\) has negative log bounded by \(O(n^2)\) (retain one labeled orientation or one labeled binomial score vector), and \(I\) likewise has this bound on \(E\). Thus the exceptional set makes a negligible contribution under \(P\). On the typical set, \(-\log P=I+\log Q_0(E)+o(1)\). Consequently, with \(J=-\log P(N)\), the \(L^2(P)\) deviation from the constant \(\mu_0+\log Q_0(E)\) is \(O_r(\sqrt B\,n^{3/(2r)})\). For every fixed \(\eta>0\), choose even \(r>3/(2\eta)\). Taking \(r>6\) in particular proves the \(o(B)\) error.

The entropy difference equals \(\mathbb E_P[(W-1)J]-D(P_W\|P)\). The first term is controlled by this centered \(L^2\) estimate. The second is bounded by \(\log\mathbb E_P W^2\) by Jensen under \(P_W\). This proves the claimed invariance, without borrowing a fourth-moment estimate for the *conditioned* marginal counts.

## Evaluate the two terms of \(\mu_0\)

For a single Poisson bin as \(\lambda\to\infty\),
\[
 \mathbb E[-\log\Pr(X)]
 =\tfrac12\log(2\pi e\lambda)+O(\lambda^{-1/2}).
\]
Taylor's inequality \(\left|g_\lambda(x)-(x-\lambda)^2/(2\lambda)\right|\le C|x-\lambda|^3/\lambda^2\) holds for all \(x\ge0\), including \(x=0\), by scaling and the cubic remainder on a neighborhood of \(\lambda\). The Poisson variance and fourth moment give the deviance mean \(1/2+O(\lambda^{-1/2})\). Stirling's log term has error \(O(\lambda^{-1/2})\) by concentration; on \(X\ge\lambda/2\) the Stirling remainder is \(O(1/\lambda)\), and the lower tail is exponentially small. This gives the constant \(1/2\) in the code length independently of any conditional moment cancellation.

Discard the \(\lambda<1\) bins at cost \(O(\sqrt{n/\log n})\): their expected code is at most \(C\sqrt\lambda\) per bin, and the successive binomial ratios beyond the \(\lambda=1\) boundary bound the square-root sum by a geometric tail with reciprocal decay scale \(O(\sqrt{n/\log n})\). The \(\lambda\in[1,(\log n)^4]\) bins within the boundary layer have total \(O(\sqrt n(\log\log n)^2/\sqrt{\log n})=o(B)\) cost. On the remaining central band the local Stirling formula is
\[
 \log\lambda_k=\tfrac12\log n+\tfrac12\log(2/\pi)-2(k-(n-1)/2)^2/n+o(1)
\]
uniformly. The cut at \(|k-(n-1)/2|=B/2\) differs from the \(\lambda=1\) boundary by \(O(\sqrt{n/\log n})\) bins, where the score-code contribution is \(O(1)\) each. Summing the quadratic, or integrating with lattice rounding error \(O(\log n)\), yields
\[
 \mu_0=\tfrac16B\log n+
 \big(\tfrac14\log(2/\pi)+\tfrac12\log(2\pi e)\big)B+o(B).
\]
Since \(\log Q_0(E)=O(\log n)\), it does not change either term.

## Older proof parallels

- [Fixed-mass Jordan code entropy](https://github.com/eliottcassidy2000/math/blob/68e027cfcfc2d28ce88a079666154b0922b42d79/research/shannon-jordan-separated-code-fixed-mass-entropy-and-length.md): condition a product measure on exact mass without counting extra possible codes. Here the two exact sums only charge logarithmic code length.
- [Tied-row conditional Gaussian](https://github.com/eliottcassidy2000/math/commit/de921378893786754370da50a858db6497a649c0): factor unconditioned moments and identify which multiplicities survive. Here no singleton indices contribute to the centered sum.
- [Old-page hypergeometric survival](https://github.com/eliottcassidy2000/math/commit/f37909eabc6e9bd033f0ca3ee39d234d09d92bac): physical conditioning changes the law, even where marginal data look compatible. Here the \(Q_0(E)^{-1/r}\) factor explicitly prices the rare event.

The proof concerns score-histogram information only, not recovery of the tournament or the microscopic prediction residual.

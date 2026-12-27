# Typical tournament score histograms and Poisson relative entropy

2026-12-27. Consequence of the [sharp Shannon entropy proof](https://github.com/eliottcassidy2000/math/commit/9b1bd4cd68d6f4f303aa404cae11a5470b30fc12). Let \(N=(N_k)\) be the outdegree histogram of a uniform labeled tournament, with law \(P\), \(\lambda_k=\mathbb E N_k\), and \(Q\) the product of independent Poisson counts with those means. Put \(b_n=\sqrt{n\log n}\) and \(S_n=b_n\log n\) (natural units). Then
\[
D(P\|Q)=o(S_n),\qquad
\mathbb E_P\left|-\log P(N)-\tfrac16 S_n\right|=o(S_n).
\]
The same relative-entropy upper scale holds for the histogram of \(n\) independent binomial scores. This does not assert total variation closeness: in fact the TV distance to either independent reference tends to one.

## Poisson code length is concentrated under the tournament law

For each \(k\), \(\operatorname{Var}(N_k)\le\lambda_k\) by the shared-edge negative covariance from the source. When \(\lambda\ge1\), Stirling uniformly at nonnegative \(X\) gives
\[
-\log\Pr(\operatorname{Poi}(\lambda)=X)
= g_\lambda(X)+\tfrac12\log(X+1)+O(1),
\quad
g_\lambda(x)=x\log(x/\lambda)-x+\lambda .
\]
Here \(0\le g_\lambda(x)\le(x-\lambda)^2/\lambda\), using \(\log u\le u-1\) and continuity at 0. Thus the expected deviance is at most 1 under the actual count distribution. Also \(\mathbb E|\log(X+1)-\log(1+\lambda)|=O(1)\) uniformly in \(\lambda\ge1\): on \(X\ge\lambda/2\) use the Lipschitz constant \(2/\lambda\) and \(\mathbb E|X-\lambda|\le\sqrt\lambda\); elsewhere the loss is at most \(\log(1+\lambda)\) and Chebyshev costs \(O(1/\lambda)\). Replacing \(\log(1+\lambda)\) by \(\log\lambda\) costs \(O(1)\) more.

For \(\lambda<1\), the expected code length is at most \(\lambda(1+\log(1/\lambda))+\lambda^2\), since \(\log(X!)\le X(X-1)\) and \(\mathbb E X(X-1)\le\lambda^2\). Each such bin within \(|k-(n-1)/2|\le b_n\) costs \(O(1)\). Outside that window the binomial tail gives total mean \(O(n^{-1})\), while \(\log(1/\lambda_k)=O(n)\) uniformly, so the expected outside cost is \(O(1)\). All bins with \(\lambda\ge1\) are inside the window for sufficiently large \(n\).

Summing absolute errors proves
\[
 \mathbb E_P\left|-\log Q(N)-\tfrac12\sum_k(\log\lambda_k)_+\right|=O(b_n).
\]
The binomial Stirling estimate \(\log\lambda_k=\tfrac12\log n-2(k-(n-1)/2)^2/n+O(1)\), uniform in the window, gives \(\tfrac12\sum_k(\log\lambda_k)_+=S_n/6+O(b_n)\) by a Riemann sum.

## Transfer to actual histogram probabilities

By definition \(D(P\|Q)=\mathbb E_P[-\log Q(N)]-H(P)\). The first term was just bounded; the independent sharp entropy calculation gives \(H(P)=S_n/6+o(S_n)\). Hence \(D(P\|Q)=o(S_n)\). For \(Z=\log(P(N)/Q(N))\), \(\mathbb E_P[e^{-Z}]\le1\), giving \(\mathbb E_P[Z_-]\le1\) by the survival integral. Therefore \(\mathbb E_P|Z|\le D(P\|Q)+2=o(S_n)\). Subtract this likelihood ratio from the reference code length to get concentration of the actual surprisal in \(L^1\). In particular for each fixed \(\epsilon>0\), a set of at most \(\exp((1/6+\epsilon)S_n)\) histograms captures \(1-o(1)\) of the probability, while any set of at most \(\exp((1/6-\epsilon)S_n)\) captures \(o(1)\).

## Exact constraints still separate the laws

Let \(Q_{\rm mult}\) be \(Q\) conditioned on \(\sum_k N_k=n\); it is the histogram law of \(n\) independent \(\operatorname{Bin}(n-1,1/2)\) scores. Conditioning subtracts \(-\log Q(\sum N_k=n)=\tfrac12\log n+O(1)\) from the divergence, since \(P\) satisfies that condition surely. Under \(Q_{\rm mult}\) the sum of scores is \(\operatorname{Bin}(n(n-1),1/2)\); its probability of the deterministic tournament sum is \(\Theta(1/n)\). Thus \(D(P\|Q_{\rm mult})\ge\log n+O(1)\), \(D(P\|Q)\ge\tfrac32\log n+O(1)\), and both TV distances tend to one. Conditioning the independent reference on *both* exact sums removes these exact logarithmic charges, but the remaining divergence or TV distance is not determined here.

## Archive comparisons

- [Shift-averaged Huffman KL](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c): distinguish the reference code length from the true entropy; their gap is a divergence, not a decoding error probability.
- [Adaptive phase information budget](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c): an information budget can be small compared with the target scale despite a real dependence. Here two literal deterministic constraints separate the laws in TV.
- [OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe): keep the measure on score classes distinct from a uniform class catalogue. Here the typical-set count is a probability assertion, not a count of realizable histograms.

# Sample-cycle cumulants and a fourth-trace obstruction

2026-12-27. The [triangle contraction and rate](https://github.com/eliottcassidy2000/each-problem/commit/042dd32e548522c8d0a77d0edbf573ef63e2b376) were independently obtained by [collaborators](https://app.slack.com/archives/C0CR5PHT4LR/p1798371252541089). Here is the extension to all sample cycles and a limitation of the two collision levels for the fourth trace.

## All cycles

Let \(X_1,\dots,X_k\) be independent copies of a real random vector \(X\) with mean \(h\), covariance \(C\), and finite second moments. Interpret indices cyclically, with \(k\ge3\). Then
\[
\kappa\big(X_1^\top X_2,\ldots,X_k^\top X_1\big)=\operatorname{tr}(C^k)+k\, h^\top C^{k-1}h.
\]
Expand each centered factor into a bilinear term and its two linear endpoint terms. In the dependency graph on factors, two neighbors remain adjacent exactly if both terms use their shared sample. If at least two adjacency links are lost, the cumulant vanishes by independence across a split. If exactly one link is lost but only one of its endpoints was omitted, the affected sample occurs once globally and its centered conditional expectation vanishes in every term of the moment-partition formula. Thus the only surviving terms are (i) all bilinear and (ii) both neighboring factors linear, omitting the same sample. In either case, every proper partition separates a surviving adjacency, whose sample occurs exactly once inside each of its two blocks. Thus only the full expectation survives, giving the trace in (i) and the open-chain quadratic form in (ii). This argument only uses second moments because every sample appears at most twice in each product.

## Why second-order load control cannot identify the fourth trace

This is an abstract fixed-weight incidence model, not claimed realizable by Hamilton paths of a tournament. Let \(n\equiv1\bmod4\), \(N=n-1\), \(M=n(n-1)/2\), and split the \(M\) coordinates into equal halves of size \(m=M/2\). Fix \(c>0\), \(d=\lfloor c n^{3/4}\rfloor\). With equal probability choose a uniform subset of size \(N/2+d\) in the first half and of size \(N/2-d\) in the second, or swap the two sizes. The half choices are conditionally independent. Each sample has exactly weight \(N\), and \(h=(2/n)\mathbf1\), so the first collision error is zero.

The all-ones direction has eigenvalue zero. The half-contrast direction \((\mathbf1_m,-\mathbf1_m)/\sqrt M\) has eigenvalue \(4d^2/M\). Conditional covariance of a uniform \(j\)-subset of an \(m\)-set is \(j(m-j)/(m(m-1))\) times the orthogonal projector away from constants. Hence each of the remaining \(M-2\) eigenvalues equals
\[
\ell=\frac{(N/2)(m-N/2)-d^2}{m(m-1)}=2/n+O(n^{-2}).
\]
If \(C_0\) is the covariance of a uniform \(N\)-subset of all \(M\) sites, its nonconstant eigenvalues are \(u(1-u)M/(M-1)\), where \(u=N/M\). Outside the contrast direction the eigenvalue difference is exactly \(-[4d^2/M-u(1-u)M/(M-1)]/(M-2)\), by equality of traces. Because the means agree, \(2V_2=\|C-C_0\|_F^2\), with \(V_2\) the sum of squared deviations from \(\binom N2/\binom M2\) over unordered site pairs. Thus \(V_2=O(1/n)\) but
\[
n^2\operatorname{tr}(C^4)\longrightarrow 8+(8c^2)^4.
\]
Also \(Ch=0\), so the fourth sample-cycle cumulant has this same limit after scaling by \(n^2\). No reliance on defects of the diagonal loads or on variable path length is possible in this obstruction. A tournament-specific proof of an unshifted fourth trace needs an extra control not supplied by the two collision-level bounds and the fixed-length identity alone.

## Archive parallels

- [Nonseparable killed-walk inverse](https://github.com/eliottcassidy2000/math/commit/36efdabf068f3648dad47913464caf9299b13236): a single slow mode of a coupled operator can dominate a norm despite small individual entries. The half-contrast here is visible to the fourth power.
- [Order-two and order-three edge-orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418): distinct support types have separate exact terms. Here a closed cyclic contraction and a single severed link exhaust the connected cases.
- [Kummer proper-face precision](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb): local sizes can stay fixed while a joint direction changes. The two halves have the same unconditional marginal loads; the shared count fluctuation creates the contrast.

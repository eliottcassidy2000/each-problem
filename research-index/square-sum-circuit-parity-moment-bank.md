# Exact parity-moment bank for grafted square-sum circuits

Use the [one-real-parameter hidden character blocks](https://github.com/eliottcassidy2000/each-problem/commit/f0700549f763345592c74ff37fcba9ad7ac9a49d). Write t=1/p, h=(p−1)/2, a_χ for the diagonal parameter of the χ block, and M_j=Σ_(χ≠1) a_χ^j. For fixed cycle length r and at most m marked vertices, every hidden trace is an explicit linear combination of
```
M_j,  0 ≤ j ≤ m,  j ≡ r mod 2.
```
The zero moment is h−1 and known. Conversely the family of all these traces on that fixed r-cycle recovers every listed moment (m≤r), even when the only permitted decorations per previously designated vertex are empty or one fixed depth-two pendant path. This is exact equivalence of linear reads on the register, not an assertion that the number of nontrivial characters or the cost of computing a moment is bounded independently of p.

## Sufficiency

Collapse each graft-free gap of length d using K_χ²=tI. With k odd gaps there are only k remaining K_χ factors, and the common multiplier is t^((r−k)/2). Here k≤m and k≡r mod 2. In the diagonal-weighted trace expansion each entry path is closed on two sites, so its off-diagonal transitions occur in pairs. Each pair contributes |b_χ|²=t−a_χ², and every diagonal step contributes ±a_χ. The resulting polynomial has degree at most k and parity k. An ungrafted circuit gives the known bare hidden trace.

## Necessity via actual graph decorations

Take j>0 consecutive vertices, with j≡r mod 2. On the two nonzero classes, the permitted pendant path has weight D=diag(s,n) with s−n=−2t²≠0. A signed combination of allowed decorations therefore realizes the projector P=(D−nI)/(s−n)=diag(1,0) on the hidden block. By multilinearity, put P at each of those j vertices via the 2^j subsets of actual pendant paths. The gaps between consecutive marks are 1 except for the wrap gap r−j+1, which is odd. Thus the resulting trace is t^((r−j)/2) tr((PK_χ)^j)=t^((r−j)/2)a_χ^j, isolating M_j. To perform this on full traces first subtract the known three-state trace for each allowed decoration. The marked physical graph stays fixed throughout each signed recovery.

## Integer computation without diagonalization

On H=nonzero squares put C(x)=# {u:u²=1+x}. The square-to-square block is convolution by tC, so M_j=t^j[h C^{*j}(1)−(h−1)^j], where convolution is literal multiplication in H. This holds also at j=0 with the identity point mass. Computing through order m by repeated direct convolution costs O(m h²) integer operations and O(h+m) storage. In particular the count of queried moments is independent of p, but this direct computation is not.

Archive perspectives: [typed covariance bank](https://github.com/eliottcassidy2000/math/commit/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab) distinguishes observer dimension from physically allowed reads; the pendant/empty interpolation addresses that gap here. [Ordinary versus reflected selector](https://github.com/eliottcassidy2000/math/commit/871bcd3b02bd8b25f74df764c8aa1fe181dd491f) treats even/odd placements as distinct registers, matching the gap parity split. [Pinned Vandermonde secants](https://github.com/eliottcassidy2000/math/commit/23d1060e6f858b4dad276656976131b48c6eb602) show why preserving the literal relative placement matters when reducing free coordinates.

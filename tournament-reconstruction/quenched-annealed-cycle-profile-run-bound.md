# Sharp quenched Gibbs size-profile distance from the annealed law

Let T be uniform among labeled n-vertex tournaments. Given T, sample a pack of vertex-disjoint directed odd cycles with weight 2 per cycle, including unused vertices as singleton components. Denote the conditional **size-profile** law by \(p_T\) and the exact annealed size-profile law by \(\mu\); the joint annealed distribution biases T by H(T). Then
\[
 \mathbb E_T\operatorname{TV}(p_T,\mu)
   \sim \frac{8e^{-2}}{\sqrt{\pi}}\,n^{-3/2}.
\]
This is not a statement about named vertex supports, extremizers, or the sampling law of an arbitrary fixed tournament.

For a size profile s let L_s be the density relative to the uniform tournament obtained by uniformly labeling its fixed directed cycles and forcing their arcs. Then \(L=\mathbb E_\mu L_s=H/\mathbb E H\) and \(p_T(s)=\mu(s)L_s(T)/L(T)\). Write m_s for the number of vertices in cycles of length at least three and K_s=n−m_s for the singleton count. At activity one, the [annealed EGF](https://github.com/eliottcassidy2000/each-problem/commit/1fe24c3c5bc9263d9dd7818329c95217d7d241e6) in the rescaled variable is (1+w)/(1−w). Thus K has factorial moments of Poisson(2) through every fixed order once n is large enough, and the number of triangles has uniformly bounded second moment (its component weight is 2/3). In particular \(\mathbb E_\mu K=2\) for n>1.

## The common leading likelihood cancels

A Walsh coefficient of L_s is the expected signed indicator that its edge set is contained in the forced cycles. A supported edge set is a disjoint union of paths and odd cycles. Reflecting the labels of a connected component of odd edge length cancels its coefficient while preserving the requested support. The remaining supports are disjoint paths of even edge length. For k edges and r paths, a coefficient is at most \(2^r(n)_r/(n)_{k+r}\) in magnitude: choose r distinct starts and an orientation for each path, then assign its named labels to those positions. The sign for each even path does not depend on which of its two directions was used. There are at most \((n)_{k+r}\binom{k/2-1}{r-1}/(2^rr!)\) such supports. Using \((n)_j\ge(n/e)^j\) gives total square mass \(O(n^{r-k})\) at each fixed (k,r), with geometric-in-k constants; summing over k≥8 gives \(O(n^{-4})\) uniformly in s.

For k=2 a wedge has coefficient \(\pm2m_s/(n)_3\). Write the corresponding degree-two likelihood as \(m_s X_n(T)\), where \(X_n\) is common to all profiles. The centered likelihood is therefore
\[
 L_s-L=(m_s-\bar m)X_n+R_s,\qquad
 \mathbb E_\mu\|R_s\|_2^2=O(n^{-4}).
\]
To check the remainder, only the degree-four and degree-six terms not already bounded by \(O(n^{-4})\) need extra care.
* One path with four edges: the number of available starts is \(m_s-3C_3(s)\), where \(C_3(s)\) counts length-three components. Its average squared fluctuation across profiles is bounded. The centered degree-four square contribution on these supports is \(O(n^{-5})\), using \(O(n^5)\) supports and denominator \((n)_5\).
* Two or three length-two paths: the number of admissible ordered starts is \(m_s^r+O_r(n^{r-1})\). Each already chosen directed two-edge segment forbids at most five new starts by overlap. Therefore the fluctuation from the profile average is at most \(O_r(n^{r-1}(1+|m_s-\bar m|))\). With denominator \((n)_{3r}\) and \(O(n^{3r})\) supports this gives centered square mass \(O(n^{-r-2})\), sufficient for r=2 or 3.
* The degree-six cases with at most two paths have square mass \(O(n^{-4})\) even before centering.

The [Hamilton CLT and variance](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) give \(\sqrt n(L-1)\Rightarrow N(0,2)\), with bounded second moments. The degree≥4 part of L has square norm \(O(n^{-2})\) by the same counting bound, hence \(n^{3/2}X_n\Rightarrow N(0,2)\) with uniformly integrable absolute values, since \(\bar m=n-2\).

## Normalize without a large exceptional-set loss

Let \(D=\frac12\mathbb E_\mu |L_s-L|\), so the conditional distance is D/L. From the centered expansion,
\[
 \mathbb E D=\tfrac12\mathbb E |X_n|\,\mathbb E_\mu |K-2|+O(n^{-2}),
 \qquad \mathbb E D^2=O(n^{-3}).
\]
The bad denominator event \(L<1/2\) has probability \(O(n^{-2})\), not just \(O(n^{-1})\): the degree≥4 part is controlled by its square norm, and the degree-two part by its fourth moment \(O(n^{-2})\). For the latter, a quadratic Rademacher polynomial has fourth moment bounded by a constant times the square of its variance: in the expansion the only nonzero four-edge patterns are paired repetitions or a 4-cycle; the 4-cycle sum is bounded by \(\operatorname{tr}(|A|^4)\le(\operatorname{tr}(|A|^2))^2\) for the entrywise absolute symmetric coefficient matrix.

On \(L\ge1/2\) replacing 1/L by 1 costs at most \(2\mathbb E[D|L-1|]=O(n^{-2})\) by Cauchy–Schwarz, and the bad event costs \(O(n^{-2})\) since TV≤1. Now \(\mathbb E_\mu |K-2|\to8e^{-2}\) by the Poisson(2) limit and bounded second moment, and \(\mathbb E |n^{3/2}X_n|\to2/\sqrt\pi\). Substituting proves the stated constant. The individual leading fluctuation is caused precisely by the singleton count, not by a macroscopic component fraction.

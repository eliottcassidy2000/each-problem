# The one-apex strong-core gate has a monotone injective half-word

Use the [one-apex quadratic bit gate](https://github.com/eliottcassidy2000/each-problem/commit/8687bc62eda4c5e8a398b84937224c139551dcb8), with word \(c_1,\dots,c_m\), \(c_m=0\). Freeze the first \(s=\lceil m/2\rceil\) bits **arbitrarily**. The unrestricted Hamilton count decreases strictly in the ordinary integer value \(\sum_{i>s}c_i2^{i-1}\). Thus every such slice gives \(2^{\lfloor m/2\rfloor-1}\) distinct strong heights at order \(m+2\). The result is independent of any external density conjecture.

Write \(C_{\rm hi}=\sum_{i>s}c_i2^{i-1}\), and \(\beta=\sum_{i\le s}c_i2^{-i}\). In the pair sum of the quadratic formula, the low-to-high terms factor exactly as \(\beta\sum_{j>s}(1-c_j)2^{j-1}\). The all-low terms are fixed. Consequently \(H=\mathrm{const}-(1+\beta)C_{\rm hi}+R\), where \(R\) consists of the all-high pair terms and the adjacent \(0\to1\) contributions whose second endpoint belongs to the high part. Writing \(L=m-s\), the all-high pair contribution is at most
\[
 \sum_{j=1}^{L}(2^{j-1}-1)=2^L-1-L
\]
and the adjacent contribution is between 0 and \(L\). Thus \(0\le R\le 2^L-1\). Consecutive possible integers \(C_{\rm hi}\) differ by \(2^s\ge 2^L\), strictly more than the entire range of the correction. This proves the order and the injection.

The heights all lie between \(2^{m-1}+1\) and \(2^{m+1}\) by the same quadratic formula (or the split at the second apex). Hence the family supplies at least \(c\sqrt X\) distinct strong heights through \(X\) for all sufficiently large \(X\). It is not a positive-density result.

There is also a fixed-run form. Freeze the low part to zero and let \(\ell=\lfloor m/2\rfloor-1\). For each \(0\le r\le\lfloor(\ell+1)/2\rfloor\), taking exactly \(r\) runs of 1's in the \(\ell\) free bits gives exactly \(\binom{\ell+1}{2r}\) different heights **within that slice**. The count follows by choosing the starts and exclusive ends of the runs from \(\ell+1\) boundaries. In particular \(r\) proportional to \(\ell\), away from the endpoints, gives positive entropy per run. No claim of an injection across arbitrary low prefixes or of Chan–Pak coverage.

Archive parallels: [arc-moment versus actual gap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20112-L20121) distinguishes an aggregate invariant from a literal obstruction; [Pell sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44829-L44838) preserves the finite correction beside its main register; [tight single-swap witness](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68959-L68968) distinguishes a named move from the entire unrestricted image.

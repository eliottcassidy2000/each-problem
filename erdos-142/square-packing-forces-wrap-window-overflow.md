# Near-saturated interval packing forces literal wrap-window overflow

Let \(R(m)=r_3(m)\) for the integer interval, and let \(A\subset[0,N)\) be any 3-AP-free integer carrier, with \(3m\le N\). Cyclic indexing below is only a way to price its two boundary fragments; **the carrier is not required to be AP-free modulo \(N\)**. Set \(R=R(m)\). Write \(b_x=1_A(x\bmod N)\), \(w_x=\sum_{j=0}^{m-1}b_{x+j}\), \(d_x=R-w_x\), and
\[
 Z=\sum_x(w_x-R)_+ ,\quad
 T=\sum_x b_x b_{x+m} b_{x+2m},\quad
 I=\sum_x b_x(1-b_{x-m})(1-b_{x+m}).
\]
The first sum is entirely on the \(m-1\) windows crossing the physical seam. The second is entirely on wrapping \(m\)-step triples, so \(T\le 2R\). The third counts isolated occupied positions on the cyclic \(m\)-rails.

**Exact identity.**
\[
2\big(NR-m|A|\big)=|A|-T+I+2\sum_x\min(d_x,d_{x+1}).
\]
Indeed \(d_{x+1}-d_x=b_x-b_{x+m}\). If \(P=\sum_x b_xb_{x+m}\), its total absolute variation is \(2(|A|-P)\). On each \(m\)-rail the occupied runs give \(2P=|A|+T-I\): a run of length \(\ell\) contributes \(\ell-1\) pairs and \((\ell-2)_+\) triples, and a full occupied rail has both counts equal to its length. The rail length is at least three. Combine these identities with \(2\min(u,v)=u+v-|u-v|\).

**Bound.**
\[
 (m+\tfrac12)|A|\le NR+Z+2R.
\]
Put \(e_x=(-d_x)_+\). Then \(-\sum\min(d_x,d_{x+1})\le\sum\max(e_x,e_{x+1})=Z+\operatorname{TV}(e)/2\). The variation of \(e\) is at most that of \(d\) on the edges from window start \(N-m\) through seam start 0. On those edges, the entering and departing sites are precisely the first and last \(m\) sites respectively. The recorded variation is thus at most \(2R\). Together with \(T\le2R\), this proves the bound.

**Square consequence.** Let \(N=n^2\), \(m=n\), \(R=R(n)\). For fixed \(0\le c<1/2\), if any carrier has \(|A|\ge(n-c)R\), then
\[
 Z\ge \left((1/2-c)n-2-c/2\right)R.
\]
Because each overflowing window has excess at most \(R\), this is not a lone exceptional split. For example, for all sufficiently large \(n\), at least \((1/2-c)n/4\) of the named wrap windows have excess at least \((1/2-c)R/4\). Conversely, if an actual extremizer has \(Z=o(nR(n))\), then \(R(n^2)\le(n-\tfrac12+o(1))R(n)\), with no plateau hypothesis. One sufficient geometric input for small \(Z\) is a uniform upper discrepancy \(o(R(n))\) for both end fragments at width \(n\): prefixes and suffixes of each length \(j\le n\) have at most \((j/n)R(n)+o(R(n))\) points. A seam window joins complementary lengths. No such endpoint discrepancy for the actual extremizer is proved here.

This differs from [moving-seam collision deletion](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d): a named endpoint seam is priced through occupation, not multiplicity of equal residues. It also complements the [plateau square window](https://github.com/eliottcassidy2000/each-problem/commit/eca76fe1953c689f09ff61c4ffd1c40e8e801bdc): the result exposes a specific endpoint obstruction precisely when the bare partition bound is nearly saturated. It does not control both signed power means.

Finite check: exhaustive AP-free subsets at each \(N=3,\ldots,16\), all \(1\le m\le N/3\), give 51,678 exact checks of the identity and bound (11,569 carrier-window orders before choosing \(m\)).

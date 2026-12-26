# Transfers 749–751: even runs explain the variance-prime failure; endpoint incidence explains labeled overlap

Sources: [S114](https://github.com/eliottcassidy2000/math/commit/d00999264aa37195acd765d3a84a68876ddb8c17), [S114b](https://github.com/eliottcassidy2000/math/commit/97639d4ed3960db5dba68e2b654837f78eaa9bce), [S115](https://github.com/eliottcassidy2000/math/commit/fe467bd01fd570430ec48592c7f562284bc99c3f). S114b supplies a hypothesis via its commit title, not an independent proof artifact. The sampled OCR report is not converted into an exact value here.

## All-order weighted adjacency overlap

Fix the reference order \(1,\dots,n\). For \(\pi\in S_n\), let \(f(\pi),b(\pi)\) count reference edges appearing in \(\pi\) as adjacent oriented pairs in the same or opposite direction. For each subset \(S\) of the \(n-1\) reference edges, let \(\mathcal R(S)\) be its maximal contiguous runs, and \(\ell(R)\) their lengths. Then
\[
 \sum_\pi u^{f(\pi)}v^{b(\pi)}
 =\sum_S(n-|S|)!\prod_{R\in\mathcal R(S)}
 \big((u-1)^{\ell(R)}+(v-1)^{\ell(R)}\big).
\]
Expand \(1+(u-1)I_++(v-1)I_-\) before summing. A directed adjacency run must have a uniform direction, since at a change of direction its internal vertex would have two incoming or two outgoing forced edges. Contract each forced directed run; there are exactly \((n-|S|)!\) orders of the resulting blocks. This proves the bivariate identity and its symmetry. Compatibility is \(b=0\), not absence of successions in the relative permutation; the identical pair already separates those tests.

Let \(H\) count Hamilton paths in the fair random tournament. Then \(E H=n!2^{1-n}\), and \(E H^2=n!2^{2-2n}\sum_\pi 2^{f(\pi)}0^{b(\pi)}\), with \(0^0=1\), since consistent shared edges remove one independent fair constraint. At \((u,v)=(2,0)\), only even runs survive and each brings a factor 2. Subtract the contribution of \(S=\varnothing\) to get the variance. This agrees with the later [corrected even-block computation](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). The exact values at seven and eight are \(206325/128\) and \(371385/16\), so the ratio is \(72/5\), not a ratio with 131 in the denominator. Indeed 131 divides both numerators. This refutes the archived prediction without attaching meaning to the separate 2555/2523 coincidence.

## Which labeled ascent claim is true

For any two fixed directed Hamilton paths \(P,Q\) on the same set, assign one common uniform random total order to the vertices. Let \(L(P)\) count comparisons increasing in that order. Orient edge basis vectors once; \(c_P\) is the signed incidence vector of the directed edges in \(P\), and \(\partial c_P\) is its endpoint boundary (head minus tail). Then
\[
E L(P)=(n-1)/2,\qquad
\operatorname{Cov}(L(P),L(Q))
  =\tfrac1{12}\big(\langle c_P,c_Q\rangle+\langle\partial c_P,\partial c_Q\rangle\big).
\]
For disjoint comparison edges, the signs are independent. At one common vertex, the sign product has expectation \(+1/3\) if the edges use the same incidence sign at that vertex and \(-1/3\) otherwise: the vertex rank among the three is extreme in four of six orderings. For the same edge the expectation is \(+1\) or \(-1\), reproduced by the unit edge term plus the two endpoint contributions. Indicators are half of one plus the sign. In particular \(\operatorname{Var}L(P)=(n+1)/12\) for \(n\ge2\). Expected ascending successions are \((n-1)/n\), because each oriented comparison has probability \(1/n\) of being an increasing pair of consecutive ranks.

These are annealed statements, valid also after fixing any tournament and choosing its path independently of the random labels. They do not hold for fixed labels on every tournament. A transitively oriented tournament with edges following the labels has its unique path with \(n-1\) ascents and \(n-1\) successions. Two paths can share the same signed overlap total yet differ in endpoint term; the covariance observer must name the boundary. The named-support issue is parallel to the [single-arc packing derivative](https://github.com/eliottcassidy2000/each-problem/commit/c3a7cb47842c939caaac427e697233cc64893bbb), which keeps the affected cycle support instead of only its scalar count.

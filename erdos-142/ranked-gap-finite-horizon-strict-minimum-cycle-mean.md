# Erdős #142: finite-memory ranked-gap bounds never reach the critical slope

The [dossier's separated-point argument](https://github.com/0thernes/erdos-142-frontier-dossier/blob/f3efc06f6585cb3b85fdb561535009dcada9163b/lab/orbit_transfer/Packing.tex) uses literal nonnegative gaps with no additive square (consecutive blocks of the same length and sum). Write \(L_n\) for the minimum total of \(n\) such gaps and \(\sigma=\lim L_n/n\). The [stationary formulation](https://github.com/eliottcassidy2000/each-problem/commit/2aedd87140179a7c4cc0a4ab64442da576c4214b) gives the same \(\sigma\) as the least stationary mean. Here a cutoff \(R\) tests only block half-lengths at most \(R\). Its exact least stationary mean \(\mu_R\) is a rational minimum cycle mean on a finite graph, with
\[
\mu_1=\tfrac12,\qquad \mu_2=\mu_3=\tfrac34,\qquad
\mu_R\uparrow\sigma,\qquad \mu_R<\sigma\quad\text{for every finite }R .
\]
The strict inequality comes with a certified positive margin and a finite later horizon at which it already holds. Adjacent cutoffs need not improve.

## The unbounded alphabet costs no extra states at fixed cutoff

Set \(K=R(R+1)+1\); use symbols \(0,\ldots,K-1,*\), with \(*\) costing \(K\). Clip actual entries at \(K\) to \(*\), and ignore any tested window containing a star. All other tests are literal. The transfer graph remembers the last \(2R-1\) symbols. An edge appends a symbol, checks the newly completed windows, and costs that symbol's weight. Clipping any actual process gives a graph path and does not increase its weight, so the graph minimum cycle mean is a lower bound (the finite transient costs only an additive constant).

No minimum cycle uses a star. Repeat its period to obtain a multiple longer than \(2R\) and replace stars one at a time on that periodic circle. A newly fully determined test containing the replaced site forbids at most one value: its coefficient in a difference of the two half-sums is \(+1\) or \(-1\). There are at most \(\sum_{h=1}^{R}2h=K-1\) tests at that site, even across the periodic seam, so a legal value in \(0,\ldots,K-1\) exists. Fully determined tests stay legal. Completing the replacement strictly lowers the mean if any star was used. The resulting periodic graph walk contradicts minimality. Thus the graph minimum is attained by a literal periodic word and is exactly \(\mu_R\).

For \(R=1\), adjacent entries are unequal, so their sum is at least one, attained by alternating 0 and 1. For \(R\ge2\), every legal four-gap window has sum at least three: the only possibilities of sum at most two without adjacent equals are 0101 and 1010, both forbidden by the two-gap test. The periodic word \(0102\) attains \(3/4\) through \(R=3\): at width three its half-sums differ on each of the four cyclic starting sites.

## Dual slack and the named progression that forces payment

Write \(\mu_R=p/q\) in lowest terms and give every edge \(e:u\to v\) changed integer weight \(q\,w(e)-p\), where \(w\) is its clipped weight. No cycle has negative changed weight. Shortest paths from an auxiliary source with zero arcs to all states give an integer potential \(P\) with \(q\,w(e)-p+P(u)-P(v)\ge0\). For an actual gap \(g_i\) along \(v_{i-1}\to v_i\) the same slack with \(g_i\) in place of \(w(e)\) is a nonnegative integer.

Choose \(Q\ge3\) with \(H r_3(Q)<Q\), where \(H\) is the number of distinct values of \(P\); such a \(Q\) exists by Roth's theorem, or by finite van der Waerden. If \(Q-1\) successive edges were tight, then for the cumulative actual gaps \(X_j\) on those edges,
\[
q X_j-pj=P(v_j)-P(v_0)\qquad(0\le j<Q).
\]
Color the named ranks by \(P(v_j)\). One color contains a three-term progression, because a color without one contains at most \(r_3(Q)\) ranks. The displayed identity forces that very progression of ranks to have equal adjacent sums in the actual gap word. Its half-length is at most \(\lfloor(Q-1)/2\rfloor\). Thus at every cutoff \(S\ge\max(R,\lfloor(Q-1)/2\rfloor)\), every block of \(Q-1\) edges pays at least one unit of dual slack. Summing over disjoint blocks and telescoping the potential gives
\[
\mu_S\ge \mu_R+\frac{1}{q(Q-1)}.
\]
The bound holds with unbounded actual gaps; the extra cost of a clipped entry only increases the slack. The proof also gives a test for selecting a good potential: fewer distinct values permit a shorter certified payment window. No estimate of a convergence rate in \(R\) is implicit in this certificate.

Finally, \(\mu_R\) is nondecreasing and at most \(\sigma\). Uniformly root the optimizing periodic words to obtain stationary measures of mean \(\mu_R\). The uniform bound on the means makes the finite-dimensional distributions tight by Markov. A diagonal limit is stationary, obeys all finite additive-square exclusions, and has mean at most \(\lim_R\mu_R\) by truncation. On every stationary legal process the expected sum over \(n\) consecutive gaps is at least \(L_n\), so its mean is at least \(\sigma\). This proves convergence from strictly below. In particular a single bounded-width transfer graph of this type cannot certify the sharp linear packing-window coefficient. This is a limitation of the ranked-gap mechanism, **not** a signed mean bound or a fixed-length asymptotic for \(r_k(N)\).

Three archive comparisons: [order-two versus order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) suggests testing the first two half-lengths separately; [shadow-or-loose correction](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) suggests retaining exceptional heavy symbols with an explicit price instead of assuming a cap; [the ballot-path staircase](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5) suggests keeping the named positions before compressing the path into a scalar total.

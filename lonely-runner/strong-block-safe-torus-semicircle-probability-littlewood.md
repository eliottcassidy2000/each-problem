# Strong versus transitive runner blocks: an exact safe-phase probability

Source [opus S566, HYP-2089](https://github.com/eliottcassidy2000/math/commit/c3742b88c2826594522b0fc73969db19ec96cf2e). Its finite sample chooses the first lonely interval and observes a 139/152 strong block fraction; that selection rule is not random-time Haar sampling. Here is a clean all-order formula under a precisely specified different distribution.

For distinct runner phases with no antipodal pair, direct i→j iff j lies in the next open semicircle clockwise from i. The runner tournament is strong iff every circular gap is <1/2: then consecutive runners themselves form a directed spanning cycle. If one gap >1/2, all points lie in a strict semicircle and every arc is forward in its linear order, so the tournament is transitive. Thus no intermediate SCC decomposition exists for such configurations, independently of loneliness. With coincident/antipodal phases omitting tied arcs no longer gives a tournament; the same strong-vs-acyclic conclusion follows at strict gap cases when distinct occupied sites are considered (duplicates share the connected paths). The observer source equivalence requires the specially assigned observer arcs that encode the metric threshold; with ordinary half-circle orientation on all vertices, a source would force the other vertices into one semicircle and their subtournament to be transitive.

**Theorem.** Let n≥4, k=n−1, and take k Haar-independent moving phases, conditioned on the observer at 0 being lonely. Conditional phases are independent uniform on an interval of length L=1−2/n, after shifting its left endpoint to 0. Set s=(1/2)/L and r=(L−1/2)/L. Then the conditional probability that the runner tournament is transitive rather than strong is
\[
[1+2k(L-1/2)]s^k+(k-1)r^k.
\]
(The complementary probability is strong, apart from null degeneracies.) For n=14,k=13,L=6/7 the formula is about 0.0095, not the 13/152 first-lonely sample statistic. For n=4 it is exactly1 because the allowed interval is a semicircle.

**Proof.** At most one runner can anchor a clockwise semicircle containing all runners, except on a zero-probability boundary: that anchor is the point immediately after the unique gap>1/2. For a candidate anchor x∈[0,L], the available clockwise-half-circle intersection length with the allowed interval is
\[
ell(x)=\begin{cases}
1/2 &0≤x≤L-1/2,\\
L-x &L-1/2≤x≤1/2,\\
L-1/2 &1/2≤x≤L.
\end{cases}
\]
This includes wrap-around in the last interval. Condition on the anchor; every other phase lands in the permitted part with probability ℓ(x)/L independently. Summing over k anchors gives k/L∫_0^L(ℓ(x)/L)^{k−1}dx. The three pieces evaluate to k r s^{k−1}, s^k−r^k, and k r^k, respectively. Since r/s=2(L−1/2), this is the stated result. Full independence holds in continuous-time density for speed vectors Q-linearly independent by Weyl equidistribution; conditioning on times with the observer lonely gives this limit because boundaries are null. It does not follow for integer/rational speeds, nor merely from fifth-wise independence.

For comparison the unconditioned Haar semicircle probability is k/2^{k−1} (take L=1). Conditioning on the marked empty arc changes that probability. The exact occupancy integral is a useful measure refinement of the archived strong/transitive dichotomy, not a convergence proof or counterexample to LRC. It also corrects “doubly regular”: a regular rotational carousel is regular, generally not doubly regular (e.g. adjacent vertex pair has k′−1 common outneighbors for m=2k′+1, while a doubly regular tournament would have (m−3)/4 for every pair).

Connections: S565 metric gap loss, S563 calibrated Haar projection, and S560 marked conditional occupancy; all preserve the observer's physical selection rather than pooling arbitrary graph classes.

# An exact simplex for heterogeneous Collatz local-height bounds

The [Hercher corrigendum](https://cs.uwaterloo.ca/journals/JIS/VOL26/Hercher/corrigendum.pdf) uses a uniform cyclic bound for log-heights on a maximal block. The [geometric majorization proof and stability](https://github.com/eliottcassidy2000/each-problem/commit/d58f61e691c85103e3cf03fa3075a74764e9b160) handle that uniform bound. This note preserves individual run lengths and gives an exact relaxation with one candidate per omitted edge. It also explains why one sorted geometric majorant does not generally survive heterogeneous bounds.

## Ratios and the missing edge

Let \(h\ge2\), \(a_i>0\) cyclically indexed, and consider positive \(x_i\) with \(x_{i+1}\le a_i x_i\) and \(\sum_i x_i=S>0\). If \(P=\prod_i a_i<1\), there is no feasible vector. If \(P=1\), all edges must be equalities and there is exactly one normalized vector.

If \(P>1\), for each \(j\) start at \(j+1\) with unnormalized height 1, follow all \(h-1\) subsequent edges as equalities, and normalize the sum to \(S\); call the vector \(v^{(j)}\). The omitted constraint is satisfied since its slack is \(P-1\) before normalization. These are the vertices of a simplex, with explicit barycentric coordinates. Put \(r_i=a_i x_i-x_{i+1}\), \(s_i=a_i v^{(i)}_i-v^{(i)}_{i+1}>0\). The cyclic slack map is invertible since its zero kernel would require \(P=1\). The vector with slack \(r\) is therefore
\[
x=\sum_i(r_i/s_i)v^{(i)},\qquad \sum_i r_i/s_i=1.
\]
As a result, the exact maximum of any convex function of the entire vector is the maximum over those \(h\) vertices. No sorted argument or vertex search is required. In particular use \(\Phi(x)=\sum_i 3/(2^{x_i}-1)\). For the decreasing \(\Phi\) and total at least \(S\), normalize down to \(S\) first. If extra lower bounds are imposed, this still gives an upper bound, not necessarily a sharp one for the smaller domain.

For a strongly convex separable \(\Phi\) with second derivative bounded below by \(b>0\) on the joint range of the simplex, Jensen also gives a deficit at least
\[
\sum_i(r_i/s_i)(\Phi_{\max}-\Phi(v^{(i)}))+
\frac b2\sum_i(r_i/s_i)\|x-v^{(i)}\|_2^2.
\]
This charges both nonwinning edge slacks and dispersion, and keeps the labels.

## No common majorant, and an actual source of nonuniform caps

For caps \((1,1,1,2)\) and \(S=1\), the four sorted vertex shapes are
\[
(2,1,1,1)/5,\quad (2,2,1,1)/6,\quad
(2,2,2,1)/7,\quad (1,1,1,1)/4.
\]
The first uniquely maximizes the largest coordinate over the whole simplex, while the third uniquely minimizes the smallest coordinate. Uniqueness follows by strict vertex separation for these two convex objectives. No feasible vector majorizes them all. Indeed \(\sum x_i^2\) chooses the first vertex, whereas \(\sum x_i^{-1}\) chooses the second.

For the Collatz shortcut, put \(x_i=\log_2(n_i+1)\) at a local minimum \(n_i\), and let \(k_i\) be its number of consecutive odd shortcut steps. An odd shortcut step multiplies \(n+1\) exactly by \(3/2\); the following even steps decrease it. Thus \(x_{i+1}<x_i+k_i\log_2(3/2)\). If all \(x_i\ge V>0\), combine this with the published ratio bound to get the cap
\[
a_i=\min\{\log_2 3,\ 1+k_i\log_2(3/2)/V\}.
\]
On the maximal block in the corrigendum, only use the internal measured run lengths on their own edges; the closing edge can retain the published uniform cap, as its proof goes through a position outside the block. Conditional on a word or certified upper bounds for its lengths, the resulting reciprocal bound is exact on the heterogeneous ratio relaxation and never worse than the uniform relaxation. This is not a new numerical \(m\)-cycle cutoff or a convergence claim.

Archive lenses: [pair-block composition](https://github.com/eliottcassidy2000/math/commit/4e00ece6c24e15b6ed6e9ce352e33976ea90f0c8) keeps each block's own cost, [basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) keeps oriented boundary transfer, and [metagraph diameter versus completion depth](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) cautions that a scalar maximal cost can hide which named witnesses attain it.

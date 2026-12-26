# Lifted triangle distance has a fractional slope and eventual periodic correction

The [universal cycle detachment](https://github.com/eliottcassidy2000/math/commit/04799efd0e53241750e0005d5a99b73a75e1fb94) upgrades the [triangle-interchange cycle metric](https://github.com/eliottcassidy2000/each-problem/commit/a2d1c6a526bd7c4c721d0bf303470c9fae565b9a): there is an exact unrestricted capacity formula for uniform fibers, not just an identity when the coarse fractional and integral optima agree.

Let equal-named-score tournaments T,U have Eulerian oriented difference D. Let M(b) maximize the number of simple directed cycles in a multiset using each D arc at most b times. Let c_f be the rational maximum of the corresponding fractional packing at capacity one. Replace each base vertex by t vertices, with internal named score-equivalent pairs \(F_i,G_i\). Then
\[
 d\big(T[F_i],U[G_i]\big)
 = |E(D)|\,t^2-2M(t^2)+\sum_i d(F_i,G_i)
\]
for labeled directed-triangle reversal distance.

For the lower bound on distance, project each mixed simple cycle in any fine difference partition onto D, suppressing its intrafiber steps. The projection is a nonempty closed directed walk and can be split into one or more simple directed cycles. Their combined base-arc usage is at most \(t^2\) per arc. So there are at most \(M(t^2)\) mixed cycles, in addition to the separate internal maxima. This logic does not assume that a mixed fine cycle projects to a simple coarse cycle. For the reverse bound, a maximizing coarse multiset exhausts capacity: any leftover is a nonempty balanced directed multigraph and has a directed cycle that could be added. Detach the maximizer to actual distinct sheet arcs by the bipartite corner coloring, then add separate optimal internal partitions. The \(|E|-2c\) metric gives the identity.

## Bounded and eventually periodic defect

Choose a positive integer B clearing the denominators of one optimal rational packing. Then \(M(B)=Bc_f\). Adding this exact packing shows
\[
 g(b+B)\le g(b),\qquad g(b)=bc_f-M(b)\ge0 .
\]
On each residue class mod B, \(g\) lies in a fixed discrete translate of the integers and is bounded below. It is therefore ultimately constant. Consequently the distance above, minus its internal sum, is
\[
 (|E(D)|-2c_f)t^2+2g(t^2).
\]
The correction is nonnegative, bounded for all t, and eventually periodic in t modulo B. The same conclusion with a possibly better period holds for \(G=\gcd\{b>0:g(b)=0\}\): the zero-gap capacities form an additive semigroup, and a finite subset with gcd G generates all sufficiently large multiples of G. In each residue choose a capacity attaining the discrete minimum defect, and shift it by this zero-gap semigroup. This proves eventual periodicity mod G without assuming the first rational denominator is minimal.

Signs of individual arc reversals, strong connectivity, and directed girth play no role in the period argument. The statement is about labeled triangle-reversal distance, not about convergence to a unique unlabeled self-converse representative or Hamilton counts.

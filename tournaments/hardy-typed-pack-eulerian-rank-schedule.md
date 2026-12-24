# Typed pack rank schedule and first collisions

Archive [S37](https://github.com/eliottcassidy2000/math/commit/b1084c4fa99b61f0b14006ad5d669bbd6295c47a) distinguishes the typed odd-cycle packing symmetric function from its specializations. Its coefficient types correspond to partitions into odd parts of n by padding every unused site with a 1; there are Q(n), the number of odd partitions (equal to the number of distinct partitions).

Write s=half defect and p=number of nontrivial cycles. The type support has 1≤p≤min(s,n−2s) plus the empty type. The Eulerian register at weight x uses columns x^p (t−1)^{2s} A_{n−2s}(t). Distinct s are linearly independent by their different vanishing valuations at t=1; the row coefficients within s are weighted sums over p. Therefore observing q distinct nonzero rational weights x_1,...,x_q gives the exact rank

R_q(n)=1+Σ_{s=1}^{floor((n−1)/2)} min(q,s,n−2s)
=1+Σ_{p=1}^{min(q,floor(n/3))} (floor((n−3p)/2)+1).

Within each s, extracting the s column at every weight gives a Vandermonde matrix in x after factoring out one x per row. Consecutive powers p=1..min(s,n−2s) occur because all such packs exist as formal types (p−1 triangles and one remaining odd cycle). Thus the rank formula holds for any distinct nonzero rational weights, not merely generic choices. On formal coefficient space q=1 has rank 1+floor((n−1)/2); the exact nullity is Q(n)−R_q(n).

At unlimited q, count 2a+3p≤n with p≥1 and a≥0, by setting a=s−p. This equals the number of partitions of n−3 into parts ≤3 (pad the remaining size with ones), so R_infty(n)=1+round(n²/12) for n≥3. (Elementary count: sum floor((n−3p)/2)+1 over p; evaluating the six residue classes gives nearest integer n²/12, with no half-ties.) Thus rank grows quadratically, while full typed count grows faster.

First formal collisions: at single nonzero x the 5-cycle and a pair of triangles have the same defect at n=6 (weighted relation depends on x); at unlimited x the pair (3,7) and (5,5) is the first distinct length-multiset collision, at n=10. Proof for the latter: p=1 uniquely determines length; p≥2 and a=s−p≤1 admits only one partition of the surplus, whereas a=2 permits 2 or 1+1 and minimal p=2 gives occupied size 10. Pad by singletons to propagate. The full-weight register recovers (s,p), not the individual lengths, in contrast to the correctly typed symmetric function.

This complements [one-variable valuation separation](https://github.com/eliottcassidy2000/each-problem/commit/0e0e43a8d0b778e22570dcbf83f39bbc5e558bf6). These ranks concern the formal type space; no assertion that the kernel is realized by actual tournaments of the given n. Also note the source's correction: substituting p_odd=2 into the already weighted symmetric-function coefficients doubles the weight again; principal specialization on one variable uses p_j=1.

Replay: 9390 exact finite-q rank sum comparisons and 498 closed-form checks through n=500.

# Exact mean zero-error query complexity of quadratic bits

For any quadratic Boolean function \(q(x)=c+\sum_i l_ix_i+\sum_{ij\in E}x_ix_j\) on independent fair bits, let \(G=(V,E)\) be the polar support graph, and \(G_+\) its induced subgraph on nonisolated vertices. A zero-error algorithm may adaptively read individual coordinates. Its least mean query count is
\[
 |V(G_+)|-\tfrac12\alpha(G_+)+\#\{i:\deg_G(i)=0,\ l_i=1\}.
\]
In particular the balanced transitive tournament switch bit has exact minimum mean \(3n/4\) at every \(n\equiv0\bmod8\). It is not merely the mean of the alternating-shore algorithm, and it differs from the mean best certificate chosen with full prior knowledge of the input.

For the lower bound, remove the original isolated sites for now. An unqueried vertex is *released* at the query of its last still-unqueried neighbor, provided the vertex itself is still unqueried. The release set over a transcript is independent: at an earlier site's release, every neighbor has been queried, and two adjacent unqueried sites cannot be released together. Thus there are at most \(\alpha(G_+)\) releases. At each query, which other sites will be released is already fixed before seeing the query's bit. For every just-released site, its remaining linear coefficient is the queried fair bit plus a bit fixed by previous answers. It is therefore zero with probability exactly one-half, conditionally on the previous transcript. This is a first-moment charge; simultaneous releases can be fully correlated.

At a correct stopping leaf the residual polynomial must be constant on the whole subcube. In particular every unread site was released and its saved linear coefficient was zero. Its coefficient cannot have changed after release. So the expected number of skipped sites is at most half the expected number of releases, hence at most \(\alpha(G_+)/2\). The same proof applies after conditioning on an algorithm's private random seed.

For the upper bound choose a maximum independent set \(I\subseteq V(G_+)\) in advance. Query its complement, then the sites of \(I\) with nonzero residual coefficient. Each site's coefficient is the XOR of a nonempty set of complement bits and its fixed linear mark, so it is fair. The mean is \(|V(G_+)|-|I|/2\). Every originally isolated vertex with mark one must be read on every branch; those with mark zero are irrelevant. Arbitrary computation on the revealed bits is free in this query model, which is why finding a maximum independent set entails no extra *queries*.

For the [transitive switch bit](https://github.com/eliottcassidy2000/each-problem/commit/d6c328f41bbd46e3da05cc4ffbe11f3d753e2341) at orders divisible by eight, the polar graph consists of two even step-two cycles. Its independence number is \(n/2\), giving the stated optimum. This is an average-cost zero-error theorem for independent fair literal queries, not a noisy Shannon-information optimum or a conclusion about exact Hamilton counts.

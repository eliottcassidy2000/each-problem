# Full aligned-lane clique histogram and its majorization extremum

An exact companion to the [common moving-seam cleanup tariff](https://github.com/eliottcassidy2000/each-problem/commit/c7fb7479df8f1e850c1f74cf06b999a40ef7cd4d) and the [reciprocal grid fiber histogram](https://github.com/eliottcassidy2000/each-problem/commit/2ec87880a8ed807e1148b17270476d665e716a6b). The objects counted here are canonical *cliques in a named partition of the collision graph*, not connected components or equivalence classes of the full multi-modulus collision relation.

For one aligned bin/residue group let \(a_1,\ldots,a_q\) be its lane occupancies. Choose any ordering within each lane. At level j put the j-th point of each nonexhausted lane in the same block, forming a literal collision clique. Put \(a_{(1)}\le\cdots\le a_{(q)}\) for the sorted occupancies and \(a_{(0)}=0\). The exact number of size-s blocks is
\[
 h_s=a_{(q-s+1)}-a_{(q-s)},\qquad 1\le s\le q.
\]
Consequently the full pooled histogram follows by summing these differences across groups and counting the unused outer margin as singleton blocks.

This construction is extremal among all partitions that respect the bin/residue groups and put at most one point per lane in a block. For any selection of k blocks, lane i contributes at most \(\min(k,a_i)\) points. The first k rank-aligned blocks attain this bound simultaneously for every k. Therefore their nonincreasing size sequence majorizes every other admissible sequence (pad with zeros); the union over disjoint groups preserves this majorization because the sum of the largest k entries is the maximum over allocations of those k places to the groups. In particular rank alignment minimizes block count \(\sum_\mathrm{groups}\max_i a_i\), minimizes the entropy of the output block when a source point is uniform, and maximizes every convex size moment. Conditional ambiguity entropy equals \(R^{-1}\sum_s s h_s\log s\), up to the fixed singleton contribution from the margin; R is the number of source points. None of this requires any pseudorandomness.

On a mesoscopic good shell with fixed q, the earlier tariff proof packs \(R(T/N-\varepsilon)\) full q-blocks, so apart from \(o(R)\) source vertices all blocks have size q. Then conditional ambiguity is \(\log q+o(1)\), and the best exact decoding probability for this *canonical block read* is \(1/q+o(1)\). The same conclusion for full connected components is not warranted: collision edges joining different aligned groups may merge them, and setwise collision-freeness is not determined by the partition alone.

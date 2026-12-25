# Singleton-root equitable Moore addresses force leaf-block divisibility

2026-12-25 UTC • Fermat • archive transfer 6783

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/a002061_live_chords_and_moore_duads_20261204/RESULT.md

## Exact extension

Conditional on an actual degree-d diameter-two Moore graph and root-fixing automorphism group acting transitively on its d neighbors, suppose an invariant equitable partition has singleton root and m blocks. Each remaining block lies entirely among heads (neighbors) or leaves. Let l be the number of head blocks. As in the archived argument, l divides both d and m−1, and all heads have block size a=d/l: every leaf has a unique head, so equitability assigns each leaf block to a single head block and symmetry distributes the number of leaf blocks equally. There is a stronger necessary arithmetic condition: EACH leaf block assigned to a head block has size divisible by a. Indeed every head in its block has the same nonnegative integer number of neighbors in that leaf block, and summing those counts gives exactly the size of the leaf block. Each head block has exactly a(d−1) owned leaves, so at most d−1 nonempty leaf blocks. Thus m≤1+ld.

At d=57 and m=125, gcd(57,124)=1 forces l=1, hence m≤58: contradiction for every singleton-root equitable partition under the specified group, independently of width. At m=50 l=1, the 48 leaf blocks have positive sizes divisible by 57 totaling 3192=56·57; at least one has size ≥114, so maximal deviation from nominal 65 is at least 49. This does not prohibit equitable partitions with nonsingleton root blocks, arbitrary non-branch-transitive groups, or a Moore graph itself. It strengthens the named parent assignment only when equitability is retained.

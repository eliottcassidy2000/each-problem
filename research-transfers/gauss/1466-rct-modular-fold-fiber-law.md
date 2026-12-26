# Transfer 1466 — Exact RCT modulo-fold multiplicity law
Source: https://github.com/eliottcassidy2000/math/commit/75712daa48eeee5e45922358c44c33d795417a5b

The archive correctly rejects a naive byte serialization of integer color transforms. Here is the entire fiber law for the traditional reversible color transform when differences are simply wrapped modulo q=4m (including q=256).
Map (R,G,B) in {0,...,q−1}³ to
Y=floor((R+2G+B)/4), C=(R−G) mod q, D=(B−G) mod q.
The original transform would keep full signed differences; this serialization does not.

**Theorem.** Of all q³ possible output triples, fractions with 0,1,2,3 preimages are respectively 11/32, 3/8, 7/32, 1/16; no higher multiplicity. Thus a rank-within-fiber sidecar of two fixed bits suffices and is necessary for this serialization. It is not merely a failure of inverse implementation.

Proof fix C=c,D=d. Input is uniquely parametrized by g=G, with R=(g+c) mod q, B=(g+d) mod q. Then
Y(g)=g+floor((c+d)/4)−m(1[g≥q−c]+1[g≥q−d]).
The two threshold positions q−c,q−d independently range over 1..q; the graph consists of at most three increasing unit-slope segments. Preimages of a fixed output have distinct g, at most three. Count collisions as unordered pairs: equality Y(g+j)=Y(g) requires j=m or 2m. For j=m exactly one threshold among the two falls in (g,g+m], probability 2*(1/4)*(3/4)=3/8 over c,d, and there are q−m=3m choices g. For j=2m both thresholds must fall in (g,g+2m], probability1/4, and q−2m=2m choices. Total pair count q²(9m/8+m/2)=13q³/32. Triple collisions must use g,g+m,g+2m with exactly one threshold in each consecutive interval (probability2/16=1/8), giving q²·2m/8=q³/16. If N_j is number of j-fibers, N₃=q³/16, N₂+3N₃=13q³/32, N₁+2N₂+3N₃=q³, and ΣN_j=q³. Solve for stated bins.

Byte census: 5,767,168 empty; 6,291,456 singleton; 3,670,016 double; 1,048,576 triple. Exhaustively computed for q=4,8,16,32,64,128,256 by looping c,d and tallying all g; all exact fractions match. For uniform original input the conditional entropy of lost identity is (7/16)·1+(3/16)log₂3 bits, not the raw fraction of output classes with collisions. A better no-sidecar transform uses deterministic residues c,d before the shear Y'=g+floor((c+d)/4) mod q; inverse g=Y'−floor((c+d)/4) mod q, then recover R,B by residues. That is a different map with all q³ fibers singleton, not an inverse of the old RCT data. The result is mathematical, not an empirical compression improvement.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/374a315f820c9677d45ee01b49d40624182edd06 — opus-2026-03-21-S149: shadow KV cache — 16/16 tests pass, 72% savings, coding-theory parallel, composes with quaternion attention
- https://github.com/eliottcassidy2000/math/commit/495db01201a7e8b487bfed01b400d7d94624b82c — klein-2026-07-20-S327: provably-outside-class counterexamples (tower F^2 deg 9 det 4, F^3 deg 27 det -8; collision triple persists; degree invariant separates) + shell rigidity and (1,-2,-4) chart death (no new degree-3 class)
- https://github.com/eliottcassidy2000/math/commit/c9a598e66b61fe9be19ebf8f62f094aacfe3dda3 — opus-2026-07-09-S180: the LRC(14) extremal (AP) is FREIMAN'S minimal-sumset set -- AP uniquely maximizes additive energy E=1469 (200k random + hill-climb), = |S+S|>=2n-1 equality; the S179 chain min|S+S|=maxE=min L=tight is FORCED by Freiman (structural, not numerical); both affine-invariant = LRC dilation invariance; HYP-5681 + reflection + script
The cache-shadow size, collision-persistence tower and additive-energy minimum illustrate the burden of preserving distinguishable input identities. Hadamard's corrected high-cut PGF likewise needs size-weighted entropy: an output-fiber histogram is not the distribution seen by a uniformly sampled input.

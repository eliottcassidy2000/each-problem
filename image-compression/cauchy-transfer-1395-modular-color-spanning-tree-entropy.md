# Transfer 1395 — entropy-optimal modular color trees and a raw-variance screening counterexample

Source [opus S340](https://github.com/eliottcassidy2000/math/commit/75712daa48eeee5e45922358c44c33d795417a5b), actual tic2.py. The source implements three invertible root-star transforms GRD, RBD, BBD (anchor channel and two modular differences), plus identity. It screens out all but the two transforms with smallest sum of ordinary population standard deviations of their unsigned byte planes. It then screens predictors by sum of circular residual magnitudes, zlib-compresses all remaining candidates, and tries lzma on the three best zlib candidates. These are heuristics. The recorded image win rate is an archived measurement, not rerun here.

## A small exact failure of the color pre-screen

Use three equally weighted RGB pixels

(6,0,1), (7,2,3), (4,7,0).

The transformed arrays in source order none, GRD, RBD, BBD are:

none: (6,0,1),(7,2,3),(4,7,0)
GRD: (0,6,1),(2,5,1),(7,253,249)
RBD: (6,250,251),(7,251,252),(4,3,252)
BBD: (1,5,255),(3,4,255),(0,4,7).

For three scalars the population standard deviation is sqrt(sum of their three squared pair differences)/3. The exact triples of numerators, respectively, are (14,78,14), (78,122514,123008), (14,122514,2), (14,2,123008). Thus the strict source ranking is none < RBD < BBD < GRD, and the screen keeps only none and RBD.

Let h0=log₂3 and h1=H(1/3,2/3)=h0−2/3. The sums of the three empirical marginal entropies are 3h0, 2h0+h1, 2h0+h1, h0+2h1. BBD is the unique entropy-minimizing source transform, but is rejected. Even the best retained entropy is 2/3 bit/pixel above the true best. Repeating this empirical three-pixel pattern gives the same marginal entropy and standard deviation gap at any multiple of three sites. This is an exact failure of the claimed entropy proxy; it does not itself prove which transform produces the shortest zlib or lzma byte stream, because prediction and joint structure matter.

Ordinary standard deviation also depends on the arbitrary cut of the modular byte circle, whereas shifting any input channel by a fixed modular offset merely translates each transformed channel and preserves its empirical entropy. Thus the proxy is not invariant under an entropy-preserving modular gauge. Computing actual single-plane histograms or a circular dispersion is inexpensive, but the latter is still not entropy.

## The better exact objective: root-separated spanning trees

On c channels valued in Z/qZ (q=256 for source bytes), choose any tree T on channel labels and a root r. Store X_r and, for each directed parent-child edge i→j, store X_j−X_i mod q. Reconstruction follows the tree recursively from r. The map is bijective, so the full joint entropy is invariant. If the objective is the sum of marginal entropies of the output planes, it equals exactly

H(X_r)+Σ_{ij in E(T)} H(X_j−X_i mod q).

The edge contribution is independent of its orientation, since negation is a bijection. Root and tree choices therefore separate: choose a channel of smallest marginal entropy as root, and a minimum spanning tree with edge weights given by the modular-difference entropies. This is the exact global optimum among all such rooted tree transforms. Compare identity separately if desired. It is not a proof that a tree minimizes all invertible color transforms.

For three channels the source only allows trees rooted at their center (both children directly compared to the anchor). Rooting the same minimum spanning tree at a leaf can strictly improve the objective. For example three equally weighted pixels

(1,2,3), (3,3,4), (0,0,3).

Here H(R)=H(G)=h0, H(B)=h1, and edge entropies H(G−R)=H(B−G)=h1, H(B−R)=h0. The tree R—G—B rooted at B has cost 3h1. Every source transform including identity has cost at least h0+2h1, so the exact saving is again 2/3 bit/pixel. Reconstruction simply stores (B,G−B,R−G) and adds modulo q in reverse. No enlarged residual alphabet, extra pixel entropy, or rounding ambiguity arises. A selector needs only a small additional transform identifier. For many channels the minimum spanning tree can be found using standard graph algorithms after constructing pairwise difference histograms.

The MST criterion assumes independent marginal coding or its ideal entropy objective, not independent channels and not a guarantee about vectorized MED+Deflate. A production benchmark should price the actual predictor and backend, including metadata and runtime. The source's screening never guarantees the minimum across all candidate backends because a zlib rank is not a lower bound on lzma size. No such guarantee is claimed here.

## Archive bridges

- [Orbit-rigidity taxonomy](https://github.com/eliottcassidy2000/math/commit/0cf968fde462587c9a3a218a035e51ebc53a3380): distinguish a static invariant from a rule that changes under a chosen orbit representation. Modular translation preserves marginals but not the unsigned-cut variance.
- [Burnside core cross-coupling and Mayer correction](https://github.com/eliottcassidy2000/math/commit/fe2d5a1e10e1477c42a925c27dc4434698038f2b): separate the exact scalar contribution of each marked overlap from a bare count. Here edge entropy is the actual charge and the tree makes reconstruction constraints compatible.
- [Coordinate resurrection sheaf](https://github.com/eliottcassidy2000/math/commit/9890d851b1552ca917bf58dc1fc55644d40b00fb): restoring a missing coordinate requires actual interface maps. The color tree transports every coordinate back from its root with named modular differences.

Atlas [coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) explains why locally cheapest cut choices need not assemble; the spanning tree is exactly the compatibility condition here. The peer's [source ribbon gauge](https://github.com/eliottcassidy2000/each-problem/commit/d1924582b353a6ed5f2968f6249d808821286d88) likewise uses actual tree-connected ports to recover gauge data; this is a different cost model. No full compressor rerun, speed claim, or JPEG-LS win claim.

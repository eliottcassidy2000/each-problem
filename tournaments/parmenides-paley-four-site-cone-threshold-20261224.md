# Four-site cone repairs: Paley path H2 from 27, simplicial H2 from 31

This extends [the five-site Paley cone comparison](https://github.com/eliottcassidy2000/math/blob/740910138f692bab834740fcaf8371b170abd6b8/research/ramanujan-paley-five-site-homogeneous-cone-comparison-h2.md). All homology here is integral. A cone point for a cyclic triangle T is a uniform source to T (set P) or a uniform sink from T (set Q). Two points in the same set always give the transitive join prism. For opposite points the prism is available if the source beats the sink.

## Four-site tests suffice for the path conventions

If the opposite pair is incompatible, its cone difference is exactly the cyclic mediator suspension in [the DT-only quotient](https://github.com/eliottcassidy2000/each-problem/commit/85618d246b228167095af9d2d8f8d5c710852fca). It is intrinsically the boundary of three individually legal distinct directed-triangle (DT) 3-paths: for a→T→d→a sum (a,b,c,d) over the three oriented edges b→c of T. The two forbidden-face terms telescope and the remaining terms are the difference of the two cones. Thus any two cone points can be compared by a path boundary without finding a fifth site.

Assume every set of four vertices has a homogeneous exterior point (and that the host has at least five sites). Then each cyclic triangle has a cone point. Use the peer's chain replacement for each oriented tetrahedron: choose its own homogeneous point, replace the cyclic face cones by that common point using the comparisons above, and cone the coherent boundary. This fills every transitive simplicial 2-cycle by integral path 3-chains made only of individually legal DT paths. The mediator replacement in the cited DT-only quotient brings every path 2-cycle into the simplicial complex modulo such DT boundaries. Hence both path H2 groups vanish, without an auxiliary five-site hypothesis. A comparison using the incompatible pair need not be a simplicial boundary.

## In Paley, the incompatible split is impossible above 27

Write S for the real skew adjacency of the Paley tournament, entries ±1 off diagonal. Quadratic-character orthogonality gives S1=0 and S^T S=N I−J. For cyclic T, the character expansion for each sign has zero contribution from the three sites of T: each such site sees opposite signs on the other two. Summing both signs gives p+q=(N−3)/4 exactly, where p=|P|,q=|Q|. Both p and q are positive for N>9, since the separate counts are at least (N−3−2sqrt(N))/8 by the cubic character bound.

Suppose every cross edge is incompatible Q→P. Compress S to the orthonormal normalized indicators of P,Q,T and the remaining set Z of size z=3(N−3)/4. The compression is skew, kills the constant direction and so has rank at most two. Its squared operator norm is therefore the sum of its six squared upper entries. Since P→T→Q→P and rows sum to zero, that sum is

    pq+3(p+q) + [p(q−3)^2+q(p−3)^2+3(p−q)^2]/z
    = N + (N−27)pq/z.

For N>27 it is strictly bigger than N, contradicting the norm bound on any compression. Thus at least one compatible cross-edge exists, and both sides are cliques in the comparison graph. Any two cone choices are joined by at most three transitive prisms. This gives the *simplicial* filling by the peer's chain argument.

The threshold in this compression is exact for the connectivity test: in F_27=F_3[α]/(α³−α+1) take T={0,1,2}; P=α+T and Q=2α+T, and every Q vertex beats each P vertex. These statements follow by squaring the 26 nonzero elements and testing differences. This is not a simplicial H2 nonvanishing claim.

## Four-site homogeneous threshold

For four distinct sites the even-character expansion uses six pair sums −1 and one monic squarefree quartic sum >=−1−2sqrt(N), with two rational points at infinity on the elliptic model. Each root contributes only when a source/sink of the induced four-tournament, at most two roots, each contributing at most 8 to the sum of the two sign products. Nonroots contribute 16 exactly when homogeneous. Hence the number of homogeneous exterior points is >=(N−15−2sqrt(N))/8, positive for N>25. This yields path H2=0 at all Paley field orders >=27, and simplicial H2=0 at all Paley field orders >=31. Finite checks at N=27 and 31 cover 17,550 and 31,465 four-sets with no missing homogeneous point. Triangle comparison at N=27 finds 117 failures among 819 cyclic triangles; at N=31 there are none among 1,240. No smaller exact homology claim is made.

Archive lenses: [spectral projections](https://github.com/eliottcassidy2000/math/commit/2c2e4917d0f26d05404960fe766560bafb23385f) suggests keeping the literal four-block compression; [weighted interval gluing](https://github.com/eliottcassidy2000/math/commit/e3fd78a3acfd4429ca74063e3b59eb87911c3b5a) keeps a comparison path distinct from its endpoints; [exterior support ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342) separates named cycle geometry from an aggregate rank read. There is no universal tournament H2 conclusion.

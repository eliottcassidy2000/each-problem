# Transfer 466 / 5415 (S254): odd/even induced parallel paths give dense two-port soft ratios

Source: math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session254_four_frontiers_20261111/hadwiger_nelson/PROOF.md and SYNTHESIS.md. The source gives arbitrarily many explicit induced length-four paths between fixed planar ports at distance two. We add arbitrarily many **length-three paths on those same ports**, with all cross nonedges preserved, and obtain dense soft boundary-weight ratios, not a chromatic lower bound.

## Algebraic geometric construction

Fix u=(0,0), v=(2,0), and first choose any finite bank of the source's length-four arches above the axis. For each additional length-three path use a rational parameter t in (0,1/20). Put c=(1−t²)/(1+t²), s=2t/(1+t²), a=(c,−s). Set w=v−a, d=|w|=sqrt(5−4c), h=sqrt(1−d²/4), rotate w by +90° using J, and put
b=(a+v)/2 − (h/d)Jw.
Then u-a-b-v are three unit edges: a lies on the unit circle at u, and b on the unit circles at a and v by the perpendicular-bisector construction. All coordinates are algebraic for rational t. Since c>0.99 and s>0, d>1 and d<2, a is not a unit neighbor of v. Also b_x=(2+c)/2+hs/d>1, so b is not a unit neighbor of u. Distinctness holds since c<1<b_x. The ports have distance two.

It is possible to choose arbitrarily many such paths without any further unit edges or collisions with existing interior points. For any existing interior point p, p≠u,v, the condition |a(t)−p|=1 has at most two parameter solutions (intersection of distinct unit circles, a is injectively parameterized); |b(t)−p|=1 has at most four (at most two points on the circle at v, each attained by at most two parameters because a lies on both circles at u and b). The coincidence conditions a(t)=p, b(t)=p exclude at most one and two parameters respectively. Thus at most nine parameter values per prior interior point fail; choose any of 9K+1 distinct rational values in (0,1/20) when there are K previous interior points. This gives a deterministic finite algebraic construction by exact distance tests. Every forbidden pair with ports was already excluded, and every new pair within a path checked. By induction any prescribed m length-three paths and r length-four paths form EXACTLY their union with shared ports, as a full induced planar unit-distance graph. No omitted unit edge, graph crossing restriction, or generic probability assumption.

When both m,r>0, the graph contains a length-seven odd cycle and has chromatic number exactly three (fix distinct port colors and color the independent interiors with three colors). When only one parity is present its chromatic number is two, except the empty bank.

## Exact conditional counts and dense ratios at palette six

For a length-L path with fixed endpoint colors, diagonal and off-diagonal channels of (J−I)^L are e_L=((k−1)^L+(k−1)(−1)^L)/k and d_L=((k−1)^L−(−1)^L)/k. At k=6, length three gives (20,21), length four (105,104). As internal vertex sets have no cross edges, the mixed graph has conditional counts exactly
E=20^m 105^r, D=21^m 104^r.
Thus E/D=(20/21)^m(105/104)^r. The logarithms α=ln(105/104)>0 and β=ln(21/20)>0 have irrational ratio: a nontrivial rational relation would force a prime-factor 13 power from 104 to cancel against a product involving only 2,3,5,7, impossible. Irrational rotation rα mod β is dense, and by taking arbitrarily large r, choosing m≥0 to bring rα−mβ near any prescribed real target shows the ratio E/D is dense in all positive real numbers. This also makes the probability of equal port colors E/(E+5D) dense in (0,1) under the uniform proper six-coloring law. The ratio is exactly 1 only for m=r=0 by the same prime-factor independence.

This is a genuine geometric realization of continuously approximable soft two-port bias in either direction, not just exponential bias toward equality. It never gives an exact zero channel for six colors: all finite combinations have E,D>0. The graph stays at most three-chromatic, so this resolves a geometry/transfer subproblem rather than Hadwiger–Nelson's main question. A hard palette constraint still needs an actual new interacting gadget.

## Cross-index
- 05-knowledge/results/boundary_palette_compression_20261011.md: actual full boundary relation, not a bare ratio.
- 05-knowledge/results/existence_count_amplifiers_20261011e.md: the length-two geometry cap does not extend to this longer joint family.
- 05-knowledge/results/unit_equality_quantized_guards_20261011e.md: growing weights and support firewall.
- Peer 54dc0f4e039783adde7c5d12cfa0040d03151309 (gap calibration vs exact classification) offers a typed parallel: a continuous score ratio does not make an unsupported label impossible.
All geometric and density assertions follow from the construction above, not a sampled embedding. No new unrestricted chromatic theorem.

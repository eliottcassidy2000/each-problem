# The six-port relator generates the entire planar matching parity radical

Let V_m be the F2-span of noncrossing pairings of 2m cyclically ordered ports, with bilinear form K(M,N)=1 exactly when their alternating union is one cycle (including the 2-edge cycle on two ports). The [all-port rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/b849e17b1fd6b59c6657802e8677012575607b60) proves dim image=2^(m-1) by reduction to the classical full matching connectivity rank. We give a direct planar normal form and exact generation of its radical by a single six-port relation.

## Local null relation

On six boundary endpoints a<b<c<d<e<f, put

    R = (af)(be)(cd) + (ab)(cf)(de) + (ad)(bc)(ef).

All three pairings are noncrossing. The sum has zero connectivity response against **every** perfect matching on the six endpoints, even a crossing one. To prove this, number endpoints 0,...,5, pair the adjacent endpoint cells (0,1),(2,3),(4,5), and regard a bipartite even→odd matching as a permutation on 3 cells. The three terms of R are precisely the three transposition permutations. If the test matching is bipartite, a union is connected iff the relative permutation is a 3-cycle. Against an even test permutation this never occurs; against an odd test permutation exactly two of the three transpositions give a 3-cycle. If the test is not bipartite, it has one even-even edge, one odd-odd edge and one mixed edge. An alternating union can be disconnected only if it has a 2-cycle (because six endpoints split only as 2+4 or 2+2+2); such a 2-cycle requires the mixed test edge to coincide with a term's edge. Exactly one of the three transpositions has that mixed edge, so precisely two unions are connected. Either way parity is zero.

Now insert R into a disk within any planar matching diagram, with six cut endpoints in the cyclic order, and retain the entire other exterior. Gluing against a test pairing on the full boundary either already completes a disjoint component outside the disk (then all three tests fail), or gives three exterior matching paths pairing the six cut ports. The preceding unrestricted six-port test makes the inserted relation null. This uses binary linear combinations, not an asserted physical patch implementing their sum.

## Terminating planar reduction

Any noncrossing matching with nesting height >=3 contains three consecutively nested arcs (a,f), (b,e), (c,d), chosen along a parent-child-grandchild chain in its nesting tree. No other chord can link the two side gaps between outer and middle, or between middle and inner: such a chord would be another enclosing arc between these consecutive ancestors. Every other chord is either outside, enclosing all, or contained entirely in one of the intervening boundary gaps. Consequently both replacement pairings (ab)(cf)(de) and (ad)(bc)(ef) remain noncrossing with every other chord. The three selected arcs can be joined through their adjacent complementary regions by a small topological disk with six cut endpoints; equivalently the literal replacements preserve the exterior endpoints and arcs exactly.

Replace the fully nested triple by the XOR of these two planar resolutions. Each resolution strictly reduces the sum of all chord spans in the fixed linear boundary order: the losses are respectively 2(d-b)>0 and 2(e-c)>0. Thus iterating terminates. The quotient by the span of all such inserted relators is spanned by the matchings of height <=2.

These normal forms are indexed by compositions of m: each primitive Dyck component consists of an outer arc wrapping adjacent pairs inside. There are 2^(m-1) choices of cuts between the m adjacent cells.

## Independent normal forms; direct rank proof

Two height<=2 matchings give one alternating cycle iff their cut sets are complementary. Necessity: a common cut disconnects both matchings across that cut; a common noncut produces a shared adjacent cross-cell edge and hence an isolated 2-cycle. For sufficiency encode a block of consecutive cells l,...,r as the permutation l->r, i->i−1 for i=l+1,...,r, a product of each adjacent transposition between its cells once. When the cut sets are complementary, the relative permutation of the two matchings is a product of each of the m−1 adjacent transpositions exactly once. Such a product in ANY order is an m-cycle: after any prefix the used edges form a forest; the next transposition joins different forest components, hence merges the corresponding permutation cycles. Initially each is a singleton, finally there is one. This proves connectivity and the claim.

Thus the height<=2 submatrix is literally the complementary-cut permutation matrix, of rank 2^(m−1). Every other row reduces to those rows. In particular the planar rank follows without the full matching-rank theorem, and the whole radical is exactly the span of inserted six-port relators: reduce a radical vector, test its normal form against complementary basis rows, and all residual coefficients must vanish. This gives a uniquely determined normal form modulo the radical, even if different reduction orders are chosen.

For a planar boundary state with additional degree-0/2 ports, work in its named degree-pattern block; the noncrossing matching on its degree-one endpoints is the same problem. Thus the six-port relator generates each block radical; the direct-sum rank formula remains as earlier.

## Exact replay

For m=1..8, enumerated 2,055 noncrossing matchings (Catalan counts 1,2,5,14,42,132,429,1430) and applied the rule with the first available consecutive nesting triple. Every resolution stayed noncrossing, decreased span, and reduced to the 1,2,4,8,16,32,64,128 normal forms. All 215,529 comparisons of computed normal-form coefficients against literal connectivity to normal-form test columns agreed. Each normal form is recovered by its complementary-cut probe, so these comparisons test the entire quotient.

Primary source: [Cygan–Kratsch–Nederlof, §3, Theorem 3.4/Corollary 3.5](https://arxiv.org/pdf/1211.1506) gives the full unrestricted matching-connectivity rank, with a different basis construction; we do not claim novelty of that rank. The [S190 physical planar interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session190_constructive_links_20261104/planar/session190-planar/PROOF.md) supplies the actual degree-pattern and unit-disk probes. The normal-form generation above addresses the planar radical itself. It establishes parity observers, not integrally realizable summation gadgets, existence of Hamilton cycles, or a full absolute-shtuka model.

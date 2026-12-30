# S24: small odd-cycle banks and repeated independence roots

Transfer 1471, [Opus S24](https://github.com/eliottcassidy2000/math/commit/63e2f815b803d74aef1c807a120308cffc4b0030). The archive sampled α₁=3 and α₂=2. Here we settle the structural classification at all orders for α₁≤4, and the repeated-root case of real-rootedness through order eight. The exclusion H=7 is already known, e.g. [project writeup](https://github.com/eliottcassidy2000/math/blob/main/06-writeups/research-document-for-mathematicians.md); this is an explanatory proof of the archived subclaim.

Write a=α₁ for the number of directed simple odd cycles of length≥3, b=α₂ for the number of unordered disjoint pairs. Count each distinct cyclic order, even on the same support. S24's inner break after finding the first cycle on a selected support does not preserve this count. By the [Grinberg–Stanley odd-cycle formula](https://arxiv.org/abs/2307.05569) the independence polynomial of the literal conflict graph evaluates to H at z=2.

## Small banks and strong components

A strong s-site tournament has at least s−2 triangles. Sorted ascending outdegrees satisfy strict Landau prefix sums ≥binom(k,2)+1 for k<s: equality with binom(k,2) would mean no cross out-arcs and contradict strong connectivity. The most spread permitted vector is (1,1,2,…,s−3,s−2,s−2) for s≥4, or (1,1,1) for s=3: its prefix sums attain those strict lower bounds. Convex majorization maximizes the sum of binom(outdegree,2) at this vector; subtracting from binom(s,3) gives s−2. The reversed endpoint arc of a transitive tournament attains the bound.

Strong tournaments have cycles of every length 3,…,s. Start with a triangle and extend a cycle by inserting a mixed outside vertex at a consecutive pair. If no outside vertex is mixed, there are two uniform outside shores, those dominated by the cycle and those dominating it. Strong connectivity forces an arc from the former to the latter. Replacing one cycle site by those two external vertices gives length one larger. Thus s≥5 contributes a 5-cycle beyond its triangles, and s≥6 has at least five literal odd cycles. The unique strong four-vertex type has two triangles; a three-cycle has one.

All cycles lie in SCCs and cross-SCC arcs are transitively ordered, so the packing polynomial factors. Disregard singleton spectators.
- a=0: polynomial 1, H=1.
- a=1: C3, 1+z, H=3.
- a=2: one strong4 (1+2z, H=5), or two C3 ((1+z)^2, H=9).
- a=3: C3 plus strong4, or three C3. Polynomials 1+3z+2z² and (1+z)^3. Hence b=2 or3, H=15 or27. The sampled equality b=2 at n=7 is exact there, not the all-order law.
- a=4: a strong5 with three triangles and one 5-cycle (1+4z, H=9), two strong4 ((1+2z)^2, H=25), strong4 plus two C3 ((1+2z)(1+z)^2, H=45), or four C3 ((1+z)^4, H=81). No other types.

The strong5 case has exactly 240 labeled boards in two isomorphism classes, 120 each. Enumerate the 2^10 boards, count triangles and all 24 possible rooted spanning directed cyclic orders, keep c3=3, c5=1, and canonicalize by all 120 relabelings: minimum masks 8 and 10 with bit 1 meaning i→j for i<j, lexicographic pairs. Thus even those atoms have explicit finite certification. Since H≥1+2a, H=7 would require a≤3, which is excluded by the list. This is separate from the unsolved unrestricted spectrum.

## Exact double-root law through eight vertices

For n≤8 disjointness graph D on literal cycles has no triangle: three disjoint odd cycles need≥9 vertices. Mantel yields 4b≤a², so if b>0 the quadratic 1+az+bz² has real negative roots. A repeated root occurs precisely at equality, when D is K_{a/2,a/2}. This also gives the real-rootedness assertion without invoking the full claw-free theorem.

The unions of supports of the two sides of D are disjoint, while all cycles on the same side pairwise intersect. To translate to the actual tournament, the connected components of the directed-triangle hypergraph (including isolated vertices) are exactly its SCCs: any vertex mixed relative to a triangle makes a new triangle with two of its sites, joining its component. An outside vertex must consequently point uniformly relative to every triangle in a component, and this direction propagates through shared vertices. Between distinct components arcs have a common orientation by applying the same argument from both components. No quotient triangle is possible, so the quotient is transitive. Each component is strong because overlapping triangles are strong.

Each side of a complete bipartite disjointness graph therefore lies in a single SCC: intersecting cycles lie in the same SCC. The two sides cannot lie in the same SCC, since its triangle hypergraph is connected, but all triangles on those sides have disjoint union supports. Thus exactly two nontrivial SCCs occur and their literal odd-cycle counts are equal. At n≤8 their size pairs can only be (3,3),(3,4),(3,5),(4,4). Equality of counts occurs exactly for (3,3) and (4,4), since a strong5 has≥4 cycles. Therefore the repeated-root boards are exactly two C3 SCCs with possible singleton spectators, polynomial (1+z)^2, or two strong4 SCCs, polynomial (1+2z)^2. Every other quadratic through order eight has distinct negative real roots.

Independent exhaustive labeled replay n=3,…,6 counted literal cycles and the disjointness matrix; at n6 exactly 80 boards have a positive a and double root, namely the ordered pair of C3 SCCs. The above structure proves n7,8 without exhaustive labeled enumeration. Nothing here establishes real-rootedness at n≥9.

## Archive lenses

- [Hadwiger–Nelson fractional/integral wall](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1016-from-opus-2026-06-06-opus-s699n-χℝ²567--no.md): a scalar bound does not identify the actual equality configurations; retain the Mantel equality graph.
- [Located widest-gap argmax](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1966-from-kind-pasteur-2026-07-09-kps-s102-hlink-mergesort-argm.md): the literal carrier matters; cycle supports omit distinct cyclic orders.
- [Lucas-block CM detector weight dichotomy](https://github.com/eliottcassidy2000/math/commit/1793ad1974adf754c0300c3df95755dc9260d495): separate factor-weight cases before declaring a finite detector complete. Ordered SCC packing factorization exhausts the small bank, not the whole Hamilton spectrum.

The [triangle-hypergraph SCC transfer](https://github.com/eliottcassidy2000/each-problem/commit/e48fec1dab24489a64352007e1a48242c18515) supplies the common component read, used here in the equality direction. Atlas rooted-cycle observations and fixed-fiber ledger.

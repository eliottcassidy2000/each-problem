# Transfer 1377 — ordered triple orbitals and joint physical edit distances

Source https://github.com/eliottcassidy2000/math/commit/f3ae31cc21b572fce00f22620cf1b7b9a80d1454. The Burnside orbital count of the full cube has an exact joint triple-distance extension, not the product of three pair counts.

Let g be an all-odd-cycle permutation (others fix no tournament). Its unordered pair orbits have lengths l, all with positive endpoint-transport sign. For three g-fixed tournaments, choose an orientation assignment on each orbit for each tournament. Of eight assignments, two have all equal; two have only T1 different; two only T2; two only T3. Distances d12,d13,d23 respectively receive 0, or (l,l,0), (l,0,l), (0,l,l). Therefore the ordered triple orbit polynomial, under simultaneous vertex relabeling, is
Z(x,y,z)=(1/n!) sum_(g all odd cycles) 2^q product_(pair orbits)(1+(xy)^l+(xz)^l+(yz)^l).
This gives all cross-distance counts at once with exact positive integer coefficients. At x=y=z=1 it is the third fixed-point moment, (1/n!)sum_g 8^q; setting one tournament equal to another recovers the ordered pair orbit law. Distances satisfy triangle inequalities and even total, because each monomial is a sum of the three binary cut patterns. These conditions hold at physical orbit level, not necessarily for arbitrary separately minimized quotient distances.

Two named small cells: d12=d13=1,d23=2 counts the ordered two distinct one-flip directions at common source, and d12=d13=d23=2 counts three boards at mutual distance exactly two. The former chooses two distinct length-one pair orbits and their ordered difference roles, the latter chooses three distinct length-one pair orbits with one assigned to each cut pattern (the three cut totals are forced to equal one). A g-fixed length-one pair orbit is a pair of fixed vertex names, since g has odd order, so with f=number of fixed vertices and k=binom(f,2), the counts are averages 2^q k(k-1) and 2^q k(k-1)(k-2). All integer, no assumption that endpoint tournament classes differ. In particular a two-dimensional cube's three even-distance corners may be relabel-isomorphic.

Exact partition sums through n10:
```json
[
 {
  "n": 3,
  "triples": "88",
  "pairOrbit": "12",
  "markedWedge": "8",
  "equalTwo": "8"
 },
 {
  "n": 4,
  "triples": "10944",
  "pairOrbit": "176",
  "markedWedge": "80",
  "equalTwo": "320"
 },
 {
  "n": 5,
  "triples": "8948544",
  "pairOrbit": "8784",
  "markedWedge": "768",
  "equalTwo": "6144"
 },
 {
  "n": 6,
  "triples": "48867301888",
  "pairOrbit": "1492288",
  "markedWedge": "9600",
  "equalTwo": "124288"
 },
 {
  "n": 7,
  "triples": "1830034253721088",
  "pairOrbit": "872687552",
  "markedWedge": "175616",
  "equalTwo": "3323904"
 },
 {
  "n": 8,
  "triples": "479732468882948644864",
  "pairOrbit": "1787154671104",
  "markedWedge": "5049600",
  "equalTwo": "130993408"
 },
 {
  "n": 9,
  "triples": "894286137761306641148252160",
  "pairOrbit": "13013584213369088",
  "markedWedge": "239019008",
  "equalTwo": "8118022144"
 },
 {
  "n": 10,
  "triples": "12002905358773495790816657239900160",
  "pairOrbit": "341143107490935724032",
  "markedWedge": "19212791296",
  "equalTwo": "825790000640"
 }
]
```
Reproduction: iterate odd partitions of n, for each use weight n!/z_lambda, q=sum floor(l_i/2)+sum_{i<j}gcd(l_i,l_j). Accumulate the corresponding moment and factorial polynomials, divide by n!. The pair orbital rank 8784 at n5 is recovered and the triple rank is 8,948,544. Neither count is the number of metagraph edges or triangles: they retain simultaneous label alignment. For k ordered tournaments the product factor generalizes to sum over subsets of the k indices modulo complement, weighting their cut-distance indicator at each pair orbit; this is the direct multi-board cut-metric bank.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bdb1566fa8436f4d06c814df65fd219b96a05b0c — opus-2026-03-22-S185: edge count formula — Aut-orbit method verified, Burnside total orbits = 4,16,88
- https://github.com/eliottcassidy2000/math/commit/63e2f815b803d74aef1c807a120308cffc4b0030 — opus-2026-04-05-S24: session close — E[H]=n!/2^{n-1}, real-rootedness theorem, Ω(T) structure
- https://github.com/eliottcassidy2000/math/commit/a19f6516b2f33a208188852fb944cf9029504968 — oracle-2026-05-29-S3-final2: Remove broken tilde_eq_reversed_op axiom; clarify tile-complement vs grid-reflection
The arc-orbit formula, Szele expectation and the corrected complement/reflection distinction all reinforce naming the actual simultaneous action. Hadamard and Euler's all-16-distinct four-edit missing C4 (https://github.com/eliottcassidy2000/each-problem/commit/c0522cf2cc23c7d7d25c1143e24364443870bea0) reminds us that even a full joint distance record does not restore a common Hamilton path.

# S249 — fixed-arc neutrality has a sharp five-family asymptotic

Source [Opus S249](https://github.com/eliottcassidy2000/math/commit/09d738846bce367a87407d4dc928ef40a739626f) proposed the neutrality numerator sequence 1,3,11,79 as the key to the edge count. Neutrality is the probability f_n that one specified arc of a uniformly random labeled n-tournament reverses to an isomorphic tournament. The [parallel cross-edge excess](https://github.com/eliottcassidy2000/each-problem/commit/4c9441c35d43582cad326bb4a0bdb40dcbc66a3a) is separate and cannot be recovered merely from this scalar. Building on the certified loop founders, we now give a sharp multiscale neutrality expansion, and exact new values through n=9.

**Theorem.**
```
f_n = 2^(2−n)
    + binom(n−2,2)·2^(9−3n)
    + 3binom(n−2,4)·2^(20−5n)
    + 45binom(n−2,6)·2^(36−7n)
    + 315binom(n−2,7)·2^(35−7n)
    + O(poly(n)·2^(−8n)).
```
Here the fifth contribution is the mixed six/three core with *arbitrary two-port exterior*, asymptotically counted without redundant witnesses. It dominates the eight-module term at that same exponential scale. The first four terms are exact disjoint homogeneous shell counts at all available n. No general denominator reduction claim is required.

## Homogeneous shells

A neutral specified arc has some permutation carrying T to T^e. Its unique even vertex cycle contains the mark as an antipode. A 2-cycle forces its endpoints to be twins (the other permutation cycles have odd length). Probability 2^(−(n−2)).

For an even cycle of length L=4,6,8 whose marked strong core is homogeneous, the exact non-twin founder classification from [four/six shells](https://github.com/eliottcassidy2000/each-problem/commit/1c3501e40044ff66cfd2c0d0bbb8ee78e3493ad9) and [eight/nine shells](https://github.com/eliottcassidy2000/each-problem/commit/82d304864cb913c86a4d1e3c2713d54054e1bab3) gives 2,2,8 directed marked types respectively, with no proper submodule containing the mark (for L=6, no twin or four-module). Marked automorphism groups are trivial, by direct permutation replay on the displayed founder masks (see below; the 4-site strong founder has trivial automorphism). For a specified L-set including the unordered mark, the number of labeled orientations in these classes is therefore 2(L−2)! times the number of marked types. Contacts to every exterior vertex must be uniform, consuming L−1 bits each. This gives the L-shell probability

`binom(n−2,L−2)·[2(L−2)!·t_L /2^binom(L,2)]·2^(−(L−1)(n−L)).`

Substitution t_4=2,t_6=2,t_8=8 gives the second, third and fourth displayed terms. Core uniqueness follows from nesting of strongly connected modules containing the same mark; proper smaller modules are excluded by the founder checks. For L4 and L8 all odd exterior cycles are coprime to the even cycle, guaranteeing homogeneous contacts. For L6, only an interacting exterior cycle with length divisible by three can violate homogeneity.

## The mixed six/three chart and its overlap correction

For a witness of type (6)(3) fixing all other sites, with a nonconstant cross contact, the [nine-port bank](https://github.com/eliottcassidy2000/each-problem/commit/82d304864cb913c86a4d1e3c2713d54054e1bab3) gives eight non-twin marked types, and the same eight with the six/three port partition retained. All their marked automorphism groups (with and without the port mark) are trivial by the exact replay below. Thus on a prescribed nine-set and prescribed three-site port (the mark is in the six), there are 8·2·4!·3!=2304 labeled orientations. No proper homogeneous subset of any core contains the mark. For each exterior vertex the two ports have uniform but independent contacts: seven independent equality bits, not eight if they were mistakenly merged to one module. This produces the total expected number of such named charts per labeled board
`binom(n−2,7) binom(7,3)·2304·2^(−36)·2^(−7(n−9)) =315binom(n−2,7)2^(35−7n).`

This chart mass equals its occurrence probability up to O(poly(n)2^(−8n)). Indeed two distinct chart choices have rank-seven equality spaces on the arcs from any vertex outside their combined support to the union of their shores. Each equality space identifies all vertices in the six shore and all in the three shore. Distinct port partitions or supports give different equality spaces, so their union has rank ≥8 on those contacts. (For a fixed port partition, chart membership is one property, not a separate event for each compatible witness.) These constraints involve independent bits for each outside vertex; the combined support has bounded size. The number of chart pairs is polynomial in n, yielding the stated pair-intersection error. By truncated inclusion-exclusion the first moment therefore differs from the probability by at most this error. Furthermore no previously counted homogeneous marked module can occur in such a mixed-chart board: intersecting that module with the nine-set would give a proper module inside the core still containing the mark, forbidden by the finite test.

## Remaining witnesses

If a neutral mark is outside the listed types, its witness has even cycle length ≥10, or an even cycle length six with a nonconstant interaction and support exceeding nine. The latter has either an additional nontrivial odd cycle besides an interacting three-cycle, or an interacting odd cycle with length ≥9. Write s for the support size and c for number of nontrivial vertex cycles. In both cases s≥10 and s−c≥9; also s−c≥(2s+1)/3. Between moved and fixed vertices, the prescribed mismatch equations have rank (n−s)(s−c). For s≤n/10 this is at least (9/10)n max(9,(2s+1)/3). Summing over ≤n^s witnesses gives O(poly(n)2^(−8n)), by the geometric support bound. For s>n/10 the moved pair-orbit rank is Ω(n²), overwhelmingly beating n! permutations. Thus all remaining occurrence probabilities satisfy the claimed remainder. No assumption about uniqueness of the witness is needed.

## Exact finite replay and new exact small values

All literal labeled boards through n7, tested against the reversal of one fixed pair by permutation-orbit fill:
```json
[{"n":3,"count":4,"fNumerator":1,"den":2},{"n":4,"count":24,"fNumerator":3,"den":8},{"n":5,"count":176,"fNumerator":11,"den":64},{"n":6,"count":2528,"fNumerator":79,"den":1024},{"n":7,"count":71616,"fNumerator":1119,"den":32768}]
```
For n8 and n9 the witness classification exhausts all possibilities with the listed five terms. At n9 there is a single nine-set; the equal marked vs port-marked class counts together with trivial marked stabilizers show each occurring mixed core has unique port partition. Therefore the exact numerators with the archive's (not necessarily lowest-term) denominator 2^binom(n−1,2) through n9 are

`1,3,11,79,1119,33908,2120441.`

The last two values follow from the finite founder replay and the structural classification, rather than nauty on every labeled 8- or 9-site board.

Marked automorphism checks: each 6-site and 8-site marked founder is rigid by exhaustive permutation of the unmarked vertices; for the mixed bank the corresponding port-preserving and unrestricted marked permutations give
```json
{"port":[{"canon":18407410061,"aut":1},{"canon":18407376277,"aut":1},{"canon":20849257163,"aut":1},{"canon":20849288915,"aut":1},{"canon":18407377547,"aut":1},{"canon":18407409299,"aut":1},{"canon":20849289677,"aut":1},{"canon":20849255893,"aut":1}],"unrestricted":[{"canon":152660109,"aut":1},{"canon":154948805,"aut":1},{"canon":316327789,"aut":1},{"canon":307632075,"aut":1},{"canon":154952361,"aut":1},{"canon":152651473,"aut":1},{"canon":307651887,"aut":1},{"canon":316323471,"aut":1}]}
```
The exact controlled core type, not a factorial fit, explains the first new neutrality counts.

Three archive lenses: [relative acyclicity](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [ghost-cycle obstruction](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9). The [corrected two-mismatch witness index](https://github.com/eliottcassidy2000/each-problem/commit/414fb1fd9d92f69c6b913d328b658ee21cf737de) similarly distinguishes signed permutation records from actual reversal events. No general exact neutrality recurrence or Chan–Pak proof follows.

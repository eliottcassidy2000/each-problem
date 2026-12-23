# S240 continuation: sharp all-order path floor for an actual order-77 automorphism

**Status: PROVED from archived all-order increment, substitution and cycle-packing identities plus exact small circulant input.** This closes the explicitly listed S240 *all-order order-77 floor* question, not the unrestricted Chan–Pak conjecture.

Source [S240 mixed order-77 proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session240_seven_eleven_symmetry_20261110/mixed/PROOF.md), whose result is restricted to the smallest order 19. Its [README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session240_seven_eleven_symmetry_20261110/README.md) explicitly lists the minimum H over all orders with an order-77 automorphism as open. We extend that result uniformly in the order.

## Theorem

Every strongly connected tournament T admitting an actual automorphism of order 77 satisfies
```
H(T) >= 3,049,061,631.
```
Equality holds only on 19 vertices, with the order-77 orbit profile (7)(11)(1) and the same minimizing internal circulants and directed triangle quotient as S240. The original S240 120 labeled minimizers for any specified action remain exact; there are no additional equality examples at greater order. This does not assert the automorphism group has order exactly 77.

### Input already proved in the archive

1. A cyclic 7-orbit has H≥175 and ordered two-nonempty-path-cover count F2≥1638; a cyclic 11-orbit has H≥92411 and F2≥1571526. The four extrema co-occur as specified in S240's exhaustive, independently audited input tables. Positivity of the odd-cycle packing identity gives the product lower bound over disjoint orbit blocks, whether or not those blocks are modules.
2. For any induced proper subtournament S of T with h=H(S), either H(T)=h or H(T)≥(3h+1)/2 (Session214 forced shuffle, HYP-9469(1), as explicitly used in [THM-5124](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5124-additive-rigidity-of-the-path-count-on-presence-cubes.md)). If T is strong, H(T)>h: every new vertex lies on a directed triangle. Indeed if no triangle contains v then all in-neighbors beat all out-neighbors, contradicting a directed return from the latter; both neighbor sets are nonempty. The packings containing such a triangle contribute strictly positively.
3. For a quotient tournament with marked module slots A,B, the number of paths after substitution is the sum over spanning walks in the quotient, with each repeated slot supplied by an ordered path cover of its module (THM-3121). All terms nonnegative.

### Case I: a 77-orbit

The order-7 subgroup divides that orbit into eleven cyclic 7-orbits, each contributing H≥175. Hence H(T)≥175^11, far above the target.

### Case II: no 77-orbit, at least one 7-orbit and one 11-orbit

Faithfulness of the specified generator forces both lengths. If there are at least two 11-orbits, the product lower bound is already 92411²=8,539,792,921 > target (the 7-orbit need not even be included). At least three 7-orbits and one 11-orbit give 175³·92411 > target. Thus only the following two moving-orbit profiles can be competitive.

**IIa: two 7-orbits A,C and one 11-orbit B.** Their union S has H(S)≥175²·92411=2,830,086,875. If T has any additional vertex, the inherited strict increment floor yields H(T)≥4,245,130,313 > target.

Otherwise T has order25, exactly those three orbits. The 11-orbit has uniform arcs to each 7-orbit (coprime Cartesian orbit lengths). Strongness forces these two orientations to be opposite; otherwise B cannot be reached from outside or cannot reach outside. There must be some edge between A,C closing a cyclic triangle with B, else the whole tournament is a nonstrong ordinal sum of the three orbits. The order-77 generator rotates that edge into seven distinct edges, all of the same cyclic closing type. Each of the 11 vertices of B completes each such edge into a directed triangle: at least 77 distinct mixed triangles.

For each mixed triangle, take any packing of internal odd cycles in the three vertex-deleted orbit tournaments, and include the mixed triangle. These constructed packings are disjoint from the product-bound internal packings, and choices for distinct mixed triangles are disjoint because the only mixed cycle in the construction is the chosen triangle. The odd-cycle weight gives an extra at least 2·77·41²·14937=3,866,800,938. Here 41 and 14937 are the exact min H after deleting one vertex of a 7- or 11-circulant, respectively. These small finite inputs are newly recomputed below. So the full n25 case has H≥6,696,887,813 > target. This closes the only multi-orbit profile not immediately excluded by the raw product bound.

**IIb: exactly one 7-orbit A and one 11-orbit B.** All other vertices are fixed under the generator. The two moving orbits are modules (coprime actions between them, uniform arcs to any fixed vertex). Contract them to two named vertices a,b of a quotient tournament K; K is strong since a directed walk in T contracts to one in K. Its order is at least3, since a two-vertex tournament is never strong.

Write a0=H(A), b0=H(B), x=F2(A), y=F2(B). Quotient spanning walks supply the following nonnegative terms:
- walks visiting each vertex once: at least |V(K)|, by cutting a directed Hamilton cycle, contributing at least |K| a0 b0;
- walks visiting only a twice: close a Hamilton cycle beginning and ending at a; at least one, contributing at least xb0;
- walks visiting only b twice: similarly at least one, contributing a0y;
- walks visiting both a,b twice, all others once: start with the closed Hamilton walk at a and prepend b if b→a, or append b if a→b. The named consecutive pair is legal and the two modules each receive exactly two runs, contributing xy.

These classes of quotient walks are distinct by visit content; no path is counted twice, by the module-substitution bijection. Therefore
```
H(T) >= |K| a0 b0 + xb0 + a0 y + xy
     >= 3·175·92411 + 1638·92411 + 175·1571526 + 1638·1571526
     = 3,049,061,631.
```
If |K|>3, the first inequality is strictly above the target after substituting the positive minima. If |K|=3, K is a directed triangle, and S240's exact count equality classification applies. Thus equality occurs precisely in the original minimum-order stratum. ∎

## Independent finite input: deleted-orbit minima

For p∈{7,11} enumerate 2^((p−1)/2) choices D containing one element of each pair {j,p−j}, build the directed Cayley tournament i→j iff j−i∈D, delete vertex0, and count all Hamilton paths by exact endpoint-subset DP. Vertex-transitivity makes the chosen vertex immaterial. All orientations and deletion counts:
- p=7: H=41 in six orientations; H=45 in two.
- p=11: H=14937,15345,15381 in ten orientations each; H=15745 in two.
The 40 deletion controls were computed independently of S240's full-orbit F2 table. The integer arithmetic above is exact. The n19 attaining example and 120 specified-action count were already independently audited in S240 and are inherited, not new finite searches.

## Archive and peer synthesis

The missing all-order argument needed neither a huge new enumeration nor an analogy from the numerical divisibility of H. Three historical mechanisms explicitly meet: S214's induced-extension gap, S238's actual cyclic orbit-profile product, and KPS Nov10 S21's repeated-module walk lemma (two marked vertices on one closed Hamilton walk). S234's reciprocal core classification also demonstrates why order-one blocks can be deleted only when the relevant marked semantics permit it. Hadamard's sevenfold SCC grade work (1aaa9854699e184fedbd261b27c9c3365772e375) motivates the actual orbit distinction; the new mixed-triangle budget makes the two-seven-orbit obstruction quantitative. The unrestricted Chan–Pak existence question remains untouched, while S240's concrete all-order joint symmetry floor is closed.

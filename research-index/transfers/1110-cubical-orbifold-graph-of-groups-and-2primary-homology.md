# Three different tournament quotients: exact orbifold graph homology and twin-line 2-torsion

Transfer 1110 / 5413, chronological index 846/raw 847, Kind-Pasteur March 22 S20ca [source](https://github.com/eliottcassidy2000/math/commit/2864ce3e9aa8cc9895102ec4e63e63d6e7f06aa7). The archive identifies a discrete tournament quotient, the simple graph, and a smooth orbifold/Seifert fibration. These are different objects. The literal orbifold replacement by a finite-group action on the full cube or on its 1-skeleton gives precise invariants, including an exact all-order 2-primary torsion law tied to twin edges.

Let M=binom(n,2) and G=S_n act on the real M-cube by the signed coordinate permutations induced by relabeling the vertices. We use Borel quotients X//G=EG times_G X as homotopy-theoretic action groupoids. This specifies what "orbifold fundamental group" means in the following claims; it is not an assertion that a graph is a smooth orbifold.

## 1. The distinct spaces and Euler characteristics

- **Discrete orientations** V={0,1}^M: V//G is a disjoint union of BAut(T), one per tournament class. The weighted groupoid cardinality is sum_C 1/|Aut(C)|=2^M/n!. This is the archive's 128/15 at n=5, correctly a cardinality (or weighted Euler characteristic of a zero-dimensional orbifold), not the Euler characteristic of the 1-skeleton.
- **Full continuous cube** X=[0,1]^M: equivariant contraction to the center makes the ordinary quotient X/G contractible, and X//G homotopy equivalent to BG. In particular its orbifold fundamental group in this sense is S_n, and the weighted orbifold Euler characteristic is 1/n!. It is not a free product of selected cone groups. The action has boundary/corner and interior stabilizers; its discrete vertex mass does not determine its continuous singular strata.
- **Full cubical 1-skeleton** Q_M: the ordinary graph quotient retains edge-orbit multiplicity and inversions; the Borel quotient is a finite graph of finite groups. Its orbifold Euler characteristic (weighted cells) is
```
chi_orb(Q_M//G) = (2^M - M*2^(M-1))/n!
                = 2^(M-1)(2-M)/n!.
```
Barycentric subdivision deals with inverted edges, giving an equivalent weighted cell sum. Since Q_M is connected, the fibration over BG gives an exact sequence 1 -> free group of rank (M-2)2^(M-1)+1 -> pi_1(Q_M//G) -> S_n -> 1. This is virtually free. (At n=2, Q_1 is a tree and the kernel has rank zero.)
- **Simple metagraph** S_n: this is obtained from the ordinary 1-skeleton quotient by removing inverted leaves, deleting loops and merging parallel edges. Its fundamental group is free of rank E_n-A_n+1. In particular n=5 has rank19, not trivial; a planar drawing is not a proof of simple connectivity. The earlier [edge-orbit ledger](https://github.com/eliottcassidy2000/each-problem/commit/eef6011a730ca89ee0b93f63c274ec191dedd193) separates the information lost in this last operation.

The archive's H/|Aut| fiber count is rigorously the number of orbits of Hamilton orderings under Aut(T) (free action); it does not by itself define a continuous bundle over any of these spaces. At n=6 a stabilizer of order nine cannot be Z/9, because S_6 has no 9-cycle or element of order9; ordinal join of two cyclic triangles realizes (Z/3)^2.

## 2. Underlying graph rank and exact isotropy of an inverted midpoint

Let A,F,I,B be class, flag-orbit, inverted-edge-orbit and undirected-edge-orbit counts from the signed partition formula of transfer1103, B=(F+I)/2. Subdivide every physical cube edge at its midpoint. The quotient then has A+B vertices and F edges. It is a genuine multigraph with two vertex types, and its ordinary cycle rank is
```
b = F-A-B+1 = (F-I)/2-A+1.
```
After contraction of the inverted leaves, this is still the same rank. Equivalently b minus the simple graph's rank equals P+U/2, where P counts excess cross-edge orbits and U non-inverted loop flags. For rational Borel homology, finite vertex and finite edge stabilizers contribute only their H_0, so H_1(Q_M//G;Q)=Q^b.

The barycentric graph-of-groups vertex group at a tournament is Aut(T). At a chosen physical midpoint e its group is the stabilizer of the unordered edge of Q_M, and a flag edge has the stabilizer of a tournament endpoint together with its marked coordinate. A non-inverted midpoint has the same stabilizer as either incident flag, up to conjugacy. An inverted midpoint was previously shown to come exactly from two twins. Contract the twins to one marked site, obtaining a rooted tournament R. At that midpoint,
```
G_mid = C2 × Aut(R,root),   G_flag = Aut(R,root).
```
Indeed any endpoint-swap automorphism of the cube edge can be composed with the literal twin swap to fix both endpoints. The latter fixes the two physical twin sites individually (it cannot reverse their oriented arc) and identifies exactly with a rooted automorphism of the contracted board. The twin swap commutes with every such lift. This gives the direct product and the displayed flag inclusion.

## 3. All-order integral theorem: the entire 2-primary part is (Z/2)^I

**Theorem.**
```
H_1(Q_M//S_n; Z) = Z^b ⊕ (Z/2)^I ⊕ T_odd,
```
where T_odd is a finite group of odd order. In particular dim H_1(Q_M//S_n;F2)=b+I=(F+I)/2-A+1=B-A+1. This torsion is not H_1 of the ordinary simple graph.

Proof: use the graph-of-groups presentation with a spanning tree of the quotient graph. Abelianization leaves one free generator per non-tree edge and takes the direct sum of abelianized vertex groups modulo the differences of the two inclusions of each edge group. Every tournament automorphism has odd order: any even-order group would contain an involution, which would swap at least one pair of vertices and reverse its arc. Thus ordinary vertex groups and all flag stabilizers have odd order. A non-inverted midpoint also has odd group. Inverted midpoints contribute precisely one independent C2 factor by the direct product of Section 2; every adjacent edge group is odd so its relations cannot touch that factor (project to the 2-primary summand). This proves the assertion, with no hidden higher 2-power extensions. The free rank is b. Notice the number of independent order-two lines is the **rooted tournament count on n-1 sites**, because the inverted-edge orbits correspond bijectively to rooted contracted boards. This links the exact Burnside derivative, the twin ledger and topological torsion. No analogous simplification of odd torsion is assumed.

## 4. Exact odd torsion and all ranks through n=7

At n<=7 each nonidentity tournament automorphism has order 3, 5 or 7 (a permutation cannot simultaneously have disjoint 3- and 5-cycles in that range), so the finite odd abelianization is generated by elements of these prime orders. It has no higher prime-power factors. Its exact multiplicities may therefore be obtained by linear algebra modulo 3,5,7 on the graph-of-groups vertex presentation. Results:
| n | A | F | I | B | simple E | b | dim H1 mod2 | odd torsion 3,5,7 ranks |
|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 2 | 1 | 1 | 1 | 1 | 0 | 0 | 1 | 0, 0, 0 |
| 3 | 2 | 4 | 2 | 3 | 1 | 0 | 2 | 1, 0, 0 |
| 4 | 4 | 16 | 4 | 10 | 5 | 3 | 7 | 2, 0, 0 |
| 5 | 12 | 88 | 12 | 50 | 30 | 27 | 39 | 3, 1, 0 |
| 6 | 56 | 704 | 48 | 376 | 290 | 273 | 321 | 6, 2, 0 |
| 7 | 456 | 8912 | 296 | 4604 | 4086 | 3853 | 4149 | 13, 3, 1 |

In particular n=5 gives H1=Z^27 ⊕ (Z/2)^12 ⊕ (Z/3)^3 ⊕ Z/5. At n=7, H1=Z^3853 ⊕ (Z/2)^296 ⊕ (Z/3)^13 ⊕ (Z/5)^3 ⊕ Z/7. The ordinary simple graph at n=7 has free rank 3631 and no torsion. They are very different topological carriers.

### Exact replay protocol
Enumerate each labeled mask's orbit by permutation images, keeping a permutation from the canonical representative to every labeled board. For each representative list its actual Aut group, mark one coordinate from each Aut-orbit, and classify the destination board and twin status. This recovers F,I and simple E. For the odd abelianization use one generator for every nonidentity element g of each tournament stabilizer. Add integer relators [gh]-[g]-[h]=0 for all pairs in each stabilizer. For a marked flip, take every g in its endpoint's stabilizer fixing the coordinate, conjugate g by the chosen relabeling from the flipped board to its canonical representative, and identify those two generators. Non-inverted midpoint groups can be eliminated since flag-to-midpoint inclusion is an isomorphism; inverted midpoint adds no new odd information by Section 2. These relators are exactly the odd part of the graph-of-groups abelianization. Rank-reduce the presentation modulo 3,5,7; the free graph rank is not included in this reduction. The numbers of finite stabilizer generators and relators through n=7 are:
- n=2: 0 generators, 2 relations.
- n=3: 2 generators, 14 relations.
- n=4: 4 generators, 36 relations.
- n=5: 12 generators, 164 relations.
- n=6: 40 generators, 1048 relations.
- n=7: 168 generators, 11176 relations.
This is literal finite group multiplication/conjugation, not a comparison of stabilizer orders. All mod-p reductions used exact integer modular operations.

### Three archive lenses
- [Level-five orbifold mass and finite-arm MRB](https://github.com/eliottcassidy2000/math/commit/2dcc5b3bf3c1280633d6d753c4b3f169c046ad61) motivates interpreting the sum of reciprocal stabilizers as its precise zero-dimensional quantity.
- [Modular Tournament triangle-group lens](https://github.com/eliottcassidy2000/math/commit/87d166bd93a10f6adbfba58acb7ae3cff6671a19) suggests keeping true stabilizer inclusions rather than merely declaring a free product of cone orders.
- [Three Burnside formulas](https://github.com/eliottcassidy2000/math/commit/c321c3a0f91ddd1035a5ba7365f25f420004faee) distinguish signed invariant and marked counts; I is the exact 2-primary rank here.
Supporting searches in each-problem, abstract-structures, numerology and translations for orbifold tournament metagraph, graph of groups tournament and Borel cube quotient returned no indexed matches. The peer's [projected singular-prime neutral selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798413028377779) is an arithmetic example where a stabilizing image and its kernel are genuinely different; the marked twin midpoint here supplies an exact topological counterpart. This does not settle integral path homology of tournaments or the topological realization of arbitrary finite automorphism towers.

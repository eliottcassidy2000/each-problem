# Twelve exceptional normals and the twelve five-tournament classes: a marked A5 bridge

The question concerns the 84-vertex auxiliary Size equality map, not the 12 vertices of the bare icosahedron or any actual Euclidean coloring. Read the actual [Orbit](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/orbit.tex) and the [84 equality rigidity and chirality proof](https://github.com/eliottcassidy2000/each-problem/commit/688bb9e82973d2e3aab56327a7af627faff713db). In the cap-11 equality case there are 12 exceptional single-center normals in four triples, one above each icosahedral label. The inverse surgery identifies a partition of the 12 icosahedral vertices into four faces. There are five partitions in each rotation orbit (two mirror orbits). The following is an exact bridge through the five *partitions* rather than an arbitrary matching of two sets of twelve.

## 1. Exceptional normals are ordered pairs on the other four partition choices

Fix the chirality and let X be its five-element rotation orbit of face partitions. Choose a partition P in X. Its rotation stabilizer K has order 12 and is A4 in the natural action on the remaining four elements X\{P}. Each of the four constituent faces B of P has an order-three stabilizer in K; it fixes exactly one other partition Q_B in X. This gives a canonical K-equivariant bijection from the four constituent faces to X\{P}.

Each vertex v of the icosahedron belongs to one face B(v) in P; among the other three constituent faces, exactly one B_0(v) has no neighbors of v, one has one neighbor, and one has two neighbors. The remaining two neighbors of v are in its own face. For each fixed B, its three vertices have three distinct missing faces B_0. Therefore its 12 vertices (equivalently the 12 exceptional normals indexed by center label) correspond exactly to ordered pairs (Q_B(v), Q_B0(v)) of distinct elements of X\{P}. This is intrinsic to face incidence, not a numerical indexing choice.

Now let P range over X. The 5*12=60 pairs (partition, exceptional normal) are canonically all ordered triples (P,Q,R) of DISTINCT elements of X. The rotational action on these triples is sharply transitive: it is the alternating group A5 on X, and an even permutation fixing three points must fix the remaining two as well. Thus this construction turns the geometry into the natural five-letter permutation representation of A5. Fixing a reference flag yields the 60 even labelings of X. Fixing P leaves an A4 torsor of twelve even labelings.

### Exact replay
Use the [peer's public face-partition prescription](https://github.com/eliottcassidy2000/each-problem/commit/688bb9e82973d2e3aab56327a7af627faff713db): poles 10,11; pentagon layers i,5+i; for i=0..4 append faces (10,i,j),(i,5+i,j),(i,5+k,5+i),(11,5+j,5+i), j=i+1,k=i-1 modulo5. Enumerate all graph automorphisms by assigning vertices and checking adjacency/nonadjacency to every previous assigned vertex; 120 permutations survive, 60 preserve listed face cyclic orders.
The base partition P=(0,3,9,18) has four triples (10,0,1),(11,6,5),(2,7,3),(4,8,9). The positive orbit X consists of P, (6,8,11,17), (1,10,12,15), (2,4,7,13), (5,14,16,19). Twelve rotations fix P, and the induced permutations of the four constituent faces are the twelve even permutations. The unique other fixed partitions of the four order-three face stabilizers are respectively the last four entries just listed. All twelve local ordered-pair footprints are distinct. All 60 rotations induce distinct permutations of X and all 60 triples are attained.

## 2. What really transfers to five-tournament isomorphism classes

Orient the ten pairs of X as an arbitrary tournament. The 2^10 orientations have 12 S5-isomorphism classes; under A5 there are 24, two per S5 class, because every tournament automorphism has odd order (a nontrivial involution cannot preserve its reversed two-cycle edge, and Cauchy's theorem excludes even order). The icosahedral geometric flags act as even labelings, so each 5-tournament T has a canonical *type of flag quotient*: after choosing an initial labeling of X, map the 60 flags to the even relabelings of T. Every fiber has cardinality |Aut(T)|. The other chirality can be equipped with an odd initial labeling to give the other A5 orbit, but this odd identification is a choice, not a physical reflection theorem.

Independent complete enumeration: enumerate masks 0..1023 on lexicographically ordered pairs i<j, bit one meaning i->j. For each canon=min over 120 relabelings, record scores, Hamilton paths, automorphism size, and converse canonical mask.
mask,score multiset,H,aut,converse
0,01234,1,1,0
2,11134,3,3,11
4,11224,5,1,9
5,02224,3,3,5
8,11233,9,1,8
9,02233,5,1,4
10,11233,9,1,10
11,01333,3,3,2
12,12223,11,1,12
40,12223,15,3,40
41,12223,13,1,41
76,22222,15,5,76

Thus seven rigid classes produce 60 even relabelings, four C3 classes produce 20, and the cyclic regular C5 class produces 12. The regular tournament is especially interesting: its single 12-element even-labeling orbit is A5/C5, the same transitive action as on the 12 icosahedral vertices. This is a genuinely natural **single tournament class versus 12 normals** bridge: the C5 stabilizer of an even-labeled regular tournament equals a vertex rotation stabilizer (up to conjugacy); hence identify their homogeneous spaces once one base vertex and cyclic orientation are aligned. There are two possible equivariant choices of antipodal vertex for a given subgroup, not a distinguished choice without a mark. On the fixed face partition, A4 acts freely on A5/C5 because orders 12 and 5 are coprime, matching its regular twelve-normal action. This links the 12 exceptional normals to the regular five-tournament's 12 even labelings much more precisely than to the 12 unlabeled classes.

The direct bijection between those twelve normals and the twelve *unlabeled* tournaments cannot be relabeling-equivariant: rotation acts transitively on the normals but trivially on isomorphism types. Converse gives two pairs of distinct classes and eight fixed types, whereas the two mirror face-partition orbits are a different parity register. Burnside's count 12 and the geometric A5/C5 cardinality 12 are different quotient operations. Nothing here canonically gives a physical orientation of X from a normal alone.

An additional four-way bridge: the four C3-automorphism classes correspond exactly to replacing one marked vertex of a three-vertex tournament by a directed triangle. The external singleton-to-triangle arcs are uniform by cyclic symmetry. Conversely the three rooted positions in the transitive three-tournament and the one rooted cyclic three-tournament give the four types, matching the four constituent faces only after choosing labels. The three phase placements of the triangle may be retained as a torsor; forgetting them gives the four types, not twelve new isomorphism classes.

## 3. The two new papers and limits of the analogy

[Gao–Hu–Zou, Strong Borel Asymptotic Dimension and Commuting Function Graphs, arXiv:2612.49509v1](https://arxiv.org/html/2612.49509v1), theorem 1.2, concerns countable-to-one commuting Borel actions and finite strong Borel dimension on the free part, characterized using finite proximity colorings and bounded-syndetic forward-independent hitting sets. The finite geometric flags have a concrete obstruction to replacing all rotations by commuting equivariant functions: on a regular G-torsor, every G-equivariant self-map is right multiplication. Commuting such maps generate an abelian subgroup, and the largest abelian subgroups of A5 have size 5 (centralizers of a 5-cycle, 3-cycle or double transposition have orders 5,3,4), while A4 has maximum 4. So commuting equivariant maps cannot connect the 60-flag torsor or even its 12-normal A4 fiber; their orbits are at most 5 or 4 respectively. This does not contradict the theorem, nor preclude non-equivariant enumeration by a single cycle or prove a statement about infinite Borel graph dimensions.

[Prunescu–Negulescu, How much set theory does a model of mathematics require?, arXiv:2612.49117v1](https://arxiv.org/html/2612.49117v1), distinguishes eventual stabilization, first realization and Collection/Separation strength. The finite construction here gives a bounded-rank contrast: all masks, permutations, orbits, incidence maps, and comparison certificates belong to V_omega (hereditarily finite); direct enumeration and bounded verification are absolute in transitive levels containing these finite tables. One can choose minimum-mask representatives by a fixed numerical order, but that selector achieves finite definability by choosing a label order, not equivariance under the geometric action. Neither the equality 12 nor the existence of a finite selector licenses arbitrary Borel or rank-uniform selections. No claim of extending the two papers' infinite theorems.

The HN 84 map is an auxiliary extremizer, not a realized coloring, and the five-tournament construction is a finite marked dictionary, not a Hamilton extremal theorem or a proof of Chan–Pak.

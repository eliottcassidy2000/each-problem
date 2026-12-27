# Transfer 952 — Honest score codes and a genuine asymmetric CSS construction

Source [Kind-Pasteur March 21 S18c](https://github.com/eliottcassidy2000/math/commit/99227c6250f3a5356bbbe836021fd49f5ae6845e), Tournaments as Codes. The source's identification of integer score fibers with linear perfect codes, and OCF with MacWilliams/Greene, is not literal. There are however two precise coding objects, one classical and one CSS, naturally derived from the same directed incidence data.

## 1. The exact classical syndrome envelope

Fix named vertices, a reference orientation, and an incidence matrix B over the integers (one +1 at the tail, −1 at the head). Encoding arc choices by bits gives named scores by an affine integer map, restricted to the Boolean cube. It is not an F2-linear score map into Z^n. However score *parities* do form an affine F2-syndrome via the usual endpoint incidence matrix. The zero difference-syndrome code is the binary cycle space C of K_n, with parameters
```
[length, dimension, minimum distance] = [m, m−n+1, 3], m=binom(n,2), n≥3.
```
Its dual is the cut code. This is the actual linear envelope, not the fixed integer score fiber.

More precisely, fix an actual tournament T and its **named integer** score list. Two orientations with this same list differ by reversal of a balanced set of arcs of T: at each site the number of reversed outgoing and incoming arcs is equal. A finite balanced directed graph decomposes into directed cycles. Hence their differences are supported within the SCCs of T. Conversely reversing the arc set of any directed cycle preserves all scores.

**Affine span theorem.** The F2-affine hull of a named score fiber is T plus the direct sum of complete-graph cycle spaces within its SCCs. If the nonsingleton SCC sizes are n_i then its dimension is exactly
```
sum_i [binom(n_i,2)−n_i+1].
```
To prove the converse span assertion, in each strong component every arc lies on some directed cycle (return along a directed path from its head to tail). Summing these cycles gives a strictly positive integer circulation. Any signed integral circulation can be made nonnegative by adding a sufficiently large multiple of that one; decompose both nonnegative circulations into directed cycles and subtract. In particular take the signed traversal vector of any undirected simple cycle, and reduce this representation modulo two. These undirected cycles generate the full binary cycle space. Thus directed-cycle reversals of the fixed T already span the claimed affine hull; no assumption that all elements of the envelope are realizable is needed.

The actual score fiber has Hamming minimum distance at least 3 since its differences lie in the cycle space; if T is nontransitive, a directed triangle reversal realizes distance 3. A transitive named fiber is a singleton (no balanced nonempty directed set). Thus any nonsingleton named score fiber corrects one physical arc error, but is generally nonlinear and very far from perfect. For regular odd-order fibers, exact labeled sizes and radius-one packing fractions of the whole tournament cube are:
```
n    length    code size    radius-one mass (1+m)|C_actual|/2^m
3       3          2              1
5      10         24              .2578125
7      21       2640              .0276947021484
9      36    3230080              .00173914246261
```
The latter three are not powers of two. The regular three-site fiber is the repetition-code coset, genuinely radius-one perfect. For every odd n≥5 a transitive board has a site of degree n−1, more than one away from the regular target, so the radius-one balls cannot cover the cube. The linear parity coset, in contrast, includes many more boards. Also the source's n=5 claim that every arc in a cyclic triangle implies regularity fails: the board with outgoing bit rows (16,9,3,5,14) has score list (1,2,2,2,3), H=15 and minimum arc triangle incidence 1. This is one of the 40 nonregular maximum boards; there are 24 actual regular boards. Neither regularity nor a high H substitutes for an error-correcting metric.

There is an exact polynomial-time decoding *formulation* for known named scores beyond one error. Given received tournament Q with degrees d, target realizable list s, choose unit-capacity reversals on arcs of Q with flow divergence d−s and minimize their total cost (unit cost per arc). Flow divergence exactly records changes in degrees; feasible integral flow is equivalent to a valid repaired tournament. Standard integral min-cost flow therefore gives nearest-Hamming score repair, not general NP-hard binary syndrome decoding. This formulation is for named degrees and does not reconstruct a unique original when several nearest boards tie.

## 2. The actual weight polynomials

The Hamming weight enumerator of the *linear parity envelope* is the ordinary binary cycle-code enumerator. Elementary Fourier expansion of the parity constraint gives
```
W_C(z)=2^(−n) Σ_(S⊆[n]) (1+z)^(m−|S|(n−|S|)) (1−z)^(|S|(n−|S|)).
```
Indeed the indicator that all vertex parities are even equals the average of all cut characters, and each edge contributes 1+z or 1−z depending on whether it crosses the cut. The same formula with factor (−1)^(p·1_S) gives a named parity coset. This is genuine Fourier/MacWilliams structure.

The weight enumerator of the actual named score fiber relative to T is instead
```
W_T^score(z)=CT_(y_1,...,y_n) ∏_(i→j in T) (1+z y_i/y_j).
```
Its terms count balanced selected directed edge sets; the exact constant term (all net incidences zero) enforces the integer score list. In particular it is not I(Ω(T),z): the latter counts vertex-disjoint *odd directed cycles* by their number rather than arbitrary balanced flip sets by total edge cardinality. For example a directed triangle has score-fiber polynomial 1+z³, whereas its OCF polynomial is 1+z. At degree six the actual score-fiber enumerator includes two edge-disjoint triangles sharing a vertex, while even a length-refined vertex-disjoint OCF excludes them; directed even cycles are a further distinction. The common incidence data are real, but these are different counting functions.

The source's claimed MacWilliams transform of the two complementary root graphs is likewise not an identity of linear dual codes: I(J(n,2),z) counts matchings of K_n, giving the recurrence M_n=M_(n−1)+(n−1)z M_(n−2). Families of mutually intersecting pairs in Kneser independence are either stars or a three-edge triangle, hence
```
I(K(n,2),z)=1+binom(n,2)z+n Σ_(j≥2)binom(n−1,j)z^j+binom(n,3)z³.
```
These derive both n=5 values 81 and 461 directly, with no code duality. At n=4 the Johnson value at 2 is already 25=5², refuting uniqueness of the proper-perfect-power phenomenon at n=5.

## 3. A literal CSS code from cyclic triangles, not Hamilton-path logical operators

Use one qubit per unoriented edge. Take X stabilizers from the binary vertex-cut incidence rows, and Z stabilizers from the binary supports of all cyclic triangles. Let D be the span of those triangles. Each cyclic triangle intersects any cut in an even number of edges, so the two check spaces commute. This defines a genuine CSS code with
```
k = m−(n−1)−rank D.
Z logical space = C/D,   X logical space = D^perp/C^perp.
```
It is the cellular CSS construction on the simplicial complex with complete graph as its 1-skeleton and cyclic triangles as its 2-simplices. It is **not** the archived directed path-homology complex and has no proved seesaw between its error types. When k>0, the Z distance is exactly three: every nonzero cycle-space element has at least three edges, and since the cycle space of K_n is generated by all triangle supports, some triangle is absent from D whenever D is proper. That omitted triangle is a length-three logical Z. The X-distance is the minimum weight of a cocycle in D^perp that is not a cut. In particular an arc in no cyclic triangle immediately gives d_X=1 (n≥3, a singleton edge is not a cut).

For the Paley seven-tournament (steps 1,2,4), the simplicial complex has 7 sites, 21 edges, 14 cyclic triangular faces. Each edge is in exactly two faces, each vertex link is one six-cycle, and the face-dual graph is bipartite and connected (orientability: reverse all face orientations on one dual shore so a common edge is traversed oppositely). Thus this is a closed orientable surface with Euler characteristic zero, a genuine triangulated torus. Its dual has 14 vertices, cubic degree, girth six and bipartition 7+7. Every pair of vertices on one shore has exactly one common neighbor, by absence of four-cycles and the 3·2=6 different distance-two neighbors; this is the Fano incidence (Heawood) graph.

Each triangle-boundary incidence column in the dual has exactly two ones, so the Z-check rank is 13 by dual connectivity. Hence k=21−6−13=2. The dual cycle interpretation of X cocycles and dual girth six give d_X≥6. One explicit noncut six-edge dual cycle, in site labels 0..6, is
```
01,02,03,15,16,26.
```
Every triangle meets that edge set evenly, and it is not a vertex cut. Therefore d_X=6, d_Z=3, giving asymmetric CSS parameters [[21,2,3]] with check-specific distances (6,3). This is a real torus/Fano bridge behind the former metaphor, but its logical operators are cycles and cocycles modulo boundaries, not Hamilton paths.

An exact orbit-weighted census of all 530 unlabeled tournaments through seven sites gives, at seven:
- 240 Paley labeled boards have (k,d_X)=(2,6);
- 720 interval-carousel regular boards have (k,d_X)=(1,7);
- other types include (2,2),(2,3),(2,4),(2,5),(3,2),(3,3) and many d_X=1 cases.
At five sites the 24 regular boards have (k,d_X)=(1,3); the 40 nonregular H=15 boards have (2,2), despite identical H. Thus H does not determine even the pair of actual code parameters. At six sites all 32,768 boards give k≥2 in this particular construction, and d_X varies from one to three.

## 4. All odd carousel orders have exactly one logical qubit

Let n=2m+1 with m≥2, and orient from i to i+d for 1≤d≤m modulo n. A cocycle f∈D^perp supplies one binary value f(i,d) to each undirected edge named by its forward cyclic start and length. A cyclic triangle has gaps a,b,c≤m summing to n; its three edge values must sum to zero.

Write g_i=f(i,m). From gap pattern (1,m,m),
```
f(i,1)=g_(i+1)+g_(i+1+m).
```
Summing over cyclic i gives Σ_i f(i,1)=0. A cut gauge can therefore set every nearest-neighbor edge, including the wrap edge, to zero: choose consecutive vertex potentials by cumulative sums along that cycle. Now g_(i+1)=g_(i+1+m), so g is constant since gcd(m,n)=1.

For any d≤m compare the cyclic triangles with ordered gaps (d,m,m+1−d) and (d,m+1−d,m). Their equations show f(i+d,m+1−d)=f(i+d+m,m+1−d). Again step m generates all sites, so all edge values of each fixed length are constant, call them c_d. The triples (d,m,m+1−d) and (d+1,m−1,m+1−d), for 1≤d<m, give c_(d+1)+c_d=c_m+c_(m−1)=h independent of d. Since c_1=0, c_d=(d−1)h. Conversely this formula satisfies every cyclic-triangle equation: the three values sum to (n−3)h=0. The nearest-neighbor gauge has no further nontrivial cut freedom (all vertex potentials would have to agree). Hence the X logical quotient has exactly one dimension, and k=1 at every odd carousel order at least five.

This identifies its minimum X-distance as the minimum cut-switch weight of the explicit even-length arc cochain. Testing all cuts gives d_X=3,7,12,20,29,39,52,66 at n=5,7,9,11,13,15,17,19; no general closed distance formula is asserted. In the Paley family the rank controls at primes 3,11,19,23,31,43,47 instead have k=0 (finite exact checks only). Symmetry type alone does not decide which CSS carrier has useful logical qubits.

## 5. Replay and links

For each small tournament build one binary edge-mask row per directed triangle. Compute its row rank by lowest-set-bit elimination. Enumerate cuts by the subsets of n−1 sites modulo the full-complement equivalence. To find d_X when k>0 enumerate edge masks in increasing weight; the first whose cyclic-triangle dot products are all zero and which is not a cut is the exact distance. The Z distance follows analytically. This visits 2,4,12,56,456 orbit types for orders 3,...,7. For Paley seven, computing the dual incidence adjacency directly gives girth six and the displayed noncut witness. For carousel orders through nineteen, the proven one-dimensional quotient permits enumeration of just 2^(n−1) cut shifts of one explicit cochain instead of all 2^m masks.

Three archive lenses: [odd score-parity coset and switching distinction](https://github.com/eliottcassidy2000/math/commit/22a781f67bf0cd3e98b70a77ba9171978e86cbf2), [Krawtchouk stabilizer analogy](https://github.com/eliottcassidy2000/math/commit/9e960416a8ec67af01dc2cac99eae0db7b0d91db), and [Paley versus cyclic finite profiles](https://github.com/eliottcassidy2000/math/commit/05db30c87285319e98db09891af5aeedde713489). Hadamard's [adaptive conditional-score observer obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798349367762959) illustrates why a known syndrome and even a large fraction of observed letters need not determine H; that information question is different from correction of one physical flip. The transfer replaces broad analogies by exact constructions, not a claim of general competitive quantum hardware or decoding accuracy.

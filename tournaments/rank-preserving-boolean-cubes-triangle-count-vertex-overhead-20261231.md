# S2 transfer: actual Boolean triangle-rank cubes and the necessary vertex overhead

[June 15 S2](https://github.com/eliottcassidy2000/math/commit/dc2888165ea4b5068def5bb2cb65f213b0b196e9) and its [B2/free-gas reflection](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/07-reflections/the-free-gas-and-the-B2-atom-triangular-numbers-and-the-four-4-tournaments.md) proposed a higher-order lift of the four tournament classes with triangle ranks 0,1,1,2 and converse swapping the two middle classes. The previous transfer S7 resolved the distinct-vs-analytic Mayer fourth coefficient and radius question; here we address the Boolean operation atom.

Let B_m denote the subsets of an m-element ordered set. A rank-preserving embedding into n-vertex tournament isomorphism classes is an injection f with c3(f(S))=|S|. The selected flip graph can also be realized naturally, without requiring that no other arc-flip edges occur. Define N(m) minimal for just the rank-preserving injection.

**Results.**
- N(2)=4. For every m≥3, N(m)>m+2.
- For all large m, N(m)−m=Ω(log m/log log m). In particular no fixed additive overhead m+C suffices.
- Literal selected-toggle construction gives N(m)≤2m+1, ≤2m when m is even. Converse-equivariant bit reversal is possible with at most 2m+3 vertices.
These are not induced metagraph embeddings or a natural bijection between all tournament classes and a Boolean cube.

## 1. Canonical SCC-word enumeration

Let a_(n,k) count n-vertex classes with exactly k directed triangles. Let b_(s,t) count strong s-site classes with t triangles for s≥3. A tournament is determined by its ordered sequence of SCC isomorphism types; all triangles lie within SCCs (the quotient is transitive). Therefore
```
Σ_(n,k≥0) a_(n,k) z^n u^k
= 1/[1−z−Σ_(s≥3,t≥s−2) b_(s,t) z^s u^t].
```
We use [Moon's lower bound](https://doi.org/10.4153/CMB-1966-038-7) of s−2 triangles in a strong s-tournament. For fixed k only finitely many nontrivial component types and arrangements occur. Distributing singleton vertices in the slots makes a_(n,k) eventually polynomial in n.

For fixed k≥2 its two largest-degree contributions are EXACTLY
```
a_(n,k) = binom(n−2k,k) + (k−1) binom(n−2k+1,k−1) + O_k(n^(k−2)).
```
The first term is k identical directed 3-cycles, the only t=1 strong type, plus n−3k singleton components. The second is one unique strong four-tournament (two triangles) and k−2 directed triangles, plus n−3k+2 singleton components. Choose the positions of the k−1 nontrivial components and then the distinguished strong-four position. All other words with total k have at most k−2 nontrivial components. Binomial terms vanish when insufficient vertices are available.

In particular a_(n,1)=n−2 and a_(n,2)=n−3+binom(n−4,2) (n≥4, binomial zero if n<6). A rank injection requires m≤n−2. At n=m+2, m≥3, the rank-two layer deficit is exactly
binom(m,2)−a_(m+2,2)=m−2.
This rules out the most obvious 'parent plus m children' lift uniformly.

For n=m+c with c fixed, compare to binom(m,k). The leading 1/m correction to the ratio is k(c−k−1). Choosing any fixed integer k with k+1>c shows a deficit for large m. So no fixed overhead works.

## 2. Uniform logarithmic overhead: count near-transitive strong types by pivoting

**Lemma.** Any tournament with t cyclic triangles has a vertex order with at most t backward arcs.

Proof: choose a pivot v, order its in-neighbors before v and out-neighbors after v, recursively ordering the two shores. Each backward cross-arc is an arc from an out-neighbor to an in-neighbor, and thus corresponds to a distinct directed triangle through v. These triangle charges are disjoint from the internal recursive charges. Arcs incident to v point forward. Induction proves the bound.

For a strong tournament with t≥1, its size is ≤t+2. Relabeling by this order means it occurs among boards with at most t reversed arcs from the transitive reference. Thus the number of strong types with t triangles across all sizes is at most
Σ_(s=3)^(t+2) Σ_(i=0)^t binom(binom(s,2),i) ≤(t+2)^(4t).
This is a coarse but effective improvement over counting all 2^binom(s,2) boards.

For total rank k and p≤k−2 nontrivial components, there are ≤2^k ordered compositions of k into positive component ranks. For a specified composition the product of type counts is ≤(k+2)^(4k). Each component's length is fixed by its type, and the placements amongst singleton components are ≤binom(n,p). For n≥2k all remaining lower-degree contributions R satisfy
```
0≤R≤2^k(k+2)^(4k) k binom(n,k−2).
```
Take k=floor(log m/(16 log log m)), n=m+c with c≤k/2. As m→∞, the first two terms divided by binom(m,k) equal
1+k(c−k−1)/m+O(k^4/m²).
Indeed expand the ratio of falling factorials in the first binomial (shift c−2k=O(k)); in the second use binom(m,k−1)/binom(m,k)=k/(m−k+1). The ratio of R is O(m^(−7/4+o(1)) k³) since 2^k(k+2)^(4k)=m^(1/4+o(1)). Both errors are o(k²/m); the first-order correction is ≤−k²/(2m). Therefore a_(n,k)<binom(m,k), contradicting injectivity. This proves the claimed logarithmic overhead (no optimization of the absolute constant).

The argument uses the nontrivial SCC budget, not a total class-number comparison. The shortage appears at rank k even if the TOTAL number of n-site classes is enormous.

## 3. Literal operation construction and converse

In four consecutive vertices start with all ascending arcs and let the two bits reverse chords (1,3) and (2,4). Neither chord shares an endpoint with the other. In the four possibilities the SCC sequences and triangle ranks are:
- 00: all singletons, rank0;
- 10: C3 followed by singleton, rank1;
- 01: singleton followed by C3, rank1;
- 11: a strong four-board, rank2.

Thus these four classes realize the original B2 atom with genuine single-arc toggles and converse bit swap via order reversal. Similarly an ascending three-board with togglable chord (1,3) is B1 (singleton sequence or C3, ranks0,1).

For even m concatenate m/2 disjoint B2 blocks by ordinal sum, all cross-arcs ascending. For odd m add one B1 block. The total vertices are 2m or 2m+1. All bit patterns are recovered from the ordered SCC sequence: each original block occupies its known consecutive length4 or length3 slice, so even merged singleton runs do not erase its position (use cumulative SCC sizes). Each toggle changes a single free chord; triangle ranks add. Hamilton height on a B2 block reads (1,3,3,5), not an independent factor 3 for each bit, retaining the interacting two-bit case; height multiplies across blocks.

To keep bit reversal under converse, use a symmetric block layout. Even m uses all B2. At m≡1 mod4, place one B1 centrally and pairs symmetrically on each side; at m≡3 mod4 use three central B1 blocks, with paired blocks symmetrically outside. This costs at most 2m+3 and reversal of the bit word is the converse map. We do not assert the map preserves all adjacency or meet/join behavior in the full isomorphism-class metagraph.

The SCC lower bound is an all-order obstruction to extending the four-class coincidence by merely adjoining a fixed number of vertices, while the block construction supplies a literal controlled alternative. The asymptotically sharp N(m) is open. Independent review checked the rank census, construction, and the quicksort-uniform remainder proof.

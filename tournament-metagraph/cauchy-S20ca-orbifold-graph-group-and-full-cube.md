# S20ca: exact graph-of-groups and full-cube quotient, not a Seifert fibration

Source [S20ca orbifold reflection](https://github.com/eliottcassidy2000/math/commit/2864ce3e9aa8cc9895102ec4e63e63d6e7f06aa7), transfer 1081. Its sum of reciprocals of vertex stabilizers is a correct groupoid mass, but not the Euler characteristic of the actual orbit graph, and a graph is not a surface orbifold by virtue of having automorphism isotropy.

Let n>=3, N=binom(n,2), G=S_n, X=the topological 1-skeleton of the N-cube (subdivide every edge at its midpoint so the G-action has no edge inversions). Let Y=[-1,1]^N be the entire real cube acted on via the same signed coordinate permutations. The finite sets of vertices, orbit graph, simple adjacency graph, Borel construction, and full cube quotient are distinct objects.

## 1. Exact weighted Euler characteristics

For a cell orbit of stabilizer H, its weighted mass is 1/|H|=orbit_size/n!. Thus vertex groupoid mass is 2^N/n!, including the source's n5 value 1024/120. But weighting every cell gives the actual graph-of-groups rational Euler characteristic
[
\chi_G(X)=\frac{2^N-N2^{N-1}}{n!}.
]
Subdivision does not change it: adds one midpoint and one net edge per physical edge. The full cubical weighted Euler characteristic is 1/n!, since the cube Euler characteristic is one. The ordinary underlying quotient Y/G is contractible: radial contraction to the fixed center is explicitly equivariant and descends. Hence its ordinary Euler characteristic is 1, not the weighted groupoid value. This refutes the claimed finite-list reciprocal sum as the topological Euler characteristic.

## 2. Correct fundamental groups

For the graph action use the standard homotopy quotient EG×_G X with free contractible EG. The fibration to BG has connected fiber X. Because BG is K(G,1), the long exact homotopy sequence gives
[
1\longrightarrow F_{\,1+2^{N-1}(N-2)}
\longrightarrow \Gamma=\pi_1(EG\times_GX)
\longrightarrow S_n\longrightarrow1.
]
The graph fundamental group is free of stated rank by edge-minus-vertex-plus-component count. Equivalently Gamma is the group of lifts to the universal covering tree of the subdivided graph. It acts on that tree; finite subgroups fix a vertex after subdivision, since the finite convex hull of an orbit has a center. This extension is **nonsplit** at every n>=3. A splitting would produce a finite S_n subgroup of lifts, fixing a tree point; projecting gives a point of X fixed by all S_n. A graph vertex would require a tournament invariant under all relabelings (a transposition swaps its own arc); a midpoint would require all permutations preserve that single unordered pair, impossible at n>=3. By contrast EG×_G Y equivariantly contracts along Y to EG×_G{0}=BG, whose fundamental group is S_n. This is an exact difference between graph and filled cube, independent of genus embeddings.

Ordinary simple metagraph and graph-of-groups fundamental groups are not the same. At n5 the actual simple graph has 12 vertices and 30 edges, connected as a quotient of the connected cube graph; its ordinary fundamental group is free of rank 19. It is neither trivial nor a free product of only vertex stabilizers. A planar embedding, even if it existed, would not make the graph simply connected; prior work also established actual orientable genus 2 of this graph.

## 3. Exact isotropy at inverted edge midpoints

Take a physical single-flip edge {T,T^e}. Its pointwise stabilizer is A_e={g in Aut(T):g(e)=e}; any element preserves the orientation of e and therefore fixes both endpoints individually. Ordinary Aut(T) has odd order. If the edge has a swapping stabilizer element g, g sends T to T^e and fixes the unordered pair e. By the [signed one-defect criterion](https://github.com/eliottcassidy2000/each-problem/commit/6e9973958c084a807b3af0479ecd7633eb535e4e) its sole even vertex cycle must be the transposition on e; other cycles odd. An odd power eliminates all others and gives literal transposition t of the pair. The pair is twin to all outside sites, and t commutes with A_e because A_e fixes its endpoints individually. Thus:
- Noninverted midpoint stabilizer = A_e (odd order).
- Inverted midpoint stabilizer = A_e × C2, with the C2 literally swapping the two named ends.
Its order doubles even in a board with trivial Aut. Each subdivided half-edge has stabilizer A_e; each original vertex stabilizer is Aut(T). The local graph-of-groups data require both vertex and midpoint groups, not merely cone points. Specifically an inverted edge with Aut(T)=1 still contributes an order-two midpoint even though its two vertex labels are rigid. This also explains why the archive's claim that all isotropy is at high-Aut vertices is false.

## 4. Structural crosswalk

- [Signed antipodal action](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-584-complement-is-antipodal-map-level-parity-spectrum.md), [graded homology](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3544-equivariant-homology-refines-antipodal-euler-number.md), and [cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) distinguish full action, physical incidence, and graph topology.
- Erdős's [marked vs simple Betti conventions](https://github.com/eliottcassidy2000/each-problem/commit/06dfd683aa6bda816500fade6b535f806df74312) retain the inverted interval as a distinct edge type; the exact stabilizer here gives its group-of-groups meaning. The [transition and inversion bank](https://github.com/eliottcassidy2000/each-problem/commit/753aa4e3552ce1e0ef1f3d01d8dbe74942ae39fe) counts these physical objects.
- The [tiling fiber law](https://github.com/eliottcassidy2000/each-problem/commit/306d2c2f464249c55fec93977f29d0a8ce5e0e35) is a discrete equivariant orbit count, not a topological Seifert fibration. Level edges through nonrigid classes were explicitly constructed in transfer 1077.

These are exact topological constructions, not a classification of embeddings of G_n into surfaces nor a proof of Gilbreath, Hardy, or Chan–Pak.

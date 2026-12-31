# S277: exact word endpoint calculus and finite mask aliases

[Actual S277 archive](https://github.com/eliottcassidy2000/math/commit/333954ed0522730a2735dbbdc5d80407e1fd3ba5) proposes a letter-independent quotient NFA based on unrestricted S_n single-coordinate isotropy. This holds as an existential *one-step* support, not as a composable fixed-word law; two successive identical coordinates return to the same labeled board, even if the one-step existential automaton allows other targets. The exact endpoint operator is a marked-support Fourier transform.

## Affine relabeling and commuting word operators
Use the full orientation cube F₂^N, N=binom(n,2), with label permutation action x↦πx+b_π (edge permutation and orientation sign offset). A literal word of physical coordinate flips has XOR mask H, an undirected simple graph on the n physical sites. For a fixed ordinary tournament class C draw T uniformly over its labeled copies; the endpoint law of this word depends only on the undirected isomorphism type of H. The same holds for converse-merged classes. Its operator on class functions is
K_H f(x)= (1/n!) Σ_π f(x⊕πH).
This follows by transporting the mask along a uniform re-labeling; the affine offsets cancel in the difference. The averaging projection is needed: arbitrary deterministic re-labeling at each intermediate step changes the word experiment. In particular same endpoint mask gives same endpoint law but does not determine intermediate class profiles.

These operators commute and have a simultaneous eigenbasis described exactly as follows. Let χ_S(x)=(−1)^⟨S,x⟩ for support graph S. A relabeling acts on χ_S by permuting S and multiplying by an orientation-dependent sign. The Walsh subspace indexed by the orbit of S has a one-dimensional invariant line iff the sign character of Aut(S) on that support is trivial; otherwise it has none. This follows by transporting one coefficient around the orbit and checking consistency on stabilizers. In the merged case additionally require |S| even because global converse acts by (−1)^|S|. For each admissible S the invariant line has K_H eigenvalue
λ_S(H)= (1/n!) Σ_π (−1)^|S∩πH|.
Indeed each individual χ_S is an eigenfunction of the translation average, and λ is constant on its support orbit. This proves exact diagonalization and the complete alias criterion: two endpoint masks yield identical conditional class-to-class laws iff their eigenvalues agree for every admissible S. The relevant signs are those of the actual edge-support automorphisms, not just Eulerian graph parity.

In merged charts complement masks H and E(K_n)\H always alias, since all admissible support sizes are even. In ordinary charts this identification need not hold, but extra finite aliases occur.

## Explicit first ordinary aliases, and exact finite census
For n=4 the only odd-size admissible support type is the three-edge star. A one-edge support has an endpoint swap reversing its sign; among the 3-edge graphs only the star has trivial sign (triangle transposition and path reversal are odd on their oriented edges); and the five-edge graph has an adjacent twin transposition, again odd. Thus only the star's eigenvalue can distinguish a mask from its complement. For H a single edge, a random star covers this edge with probability 1/2, making eigenvalue zero. For H two adjacent edges, the star centers have overlap sizes 0,1,1,2, also giving zero. Hence both H alias their complements even in ordinary endpoint laws. These are not the same undirected graphs.

An exhaustive integer replay through six sites computed all undirected graph-mask orbit reps by unsigned adjacent vertex transpositions; computed tournament class indices separately by the signed transpositions, plus global complement for merged classes. For each representative h the exact matrix entries are # {x: class(x)=C, class(x⊕h)=D}, among all 2^N masks. Fixed row totals permit comparison directly. Results:
| n | undirected mask classes | distinct ordinary endpoint matrices | distinct merged endpoint matrices |
|---|---:|---:|---:|
|4|11|9|6|
|5|34|33|18|
|6|156|156|78|

Using lexicographic edge bits, the ordinary collisions at n=4 are canonical masks (1,31),(3,15), the two complement pairs described above; at n=5 the sole collision is (7,191). At n=6 ordinary matrices all differ. For merged matrices every equivalence class has at most two undirected mask types and complement pairs already account for the stated counts. Therefore merged equality has exactly the graph/complement ambiguity on these three orders, not asserted at larger sizes. The computation is reproducible by the orbit BFS and matrix integer tally described above; the spectral criterion provides a route for larger n without comparing all tournament class pairs.

## Transfer lenses
[Signed stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) controls which support lines survive; [Krawtchouk projection](https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339) controls the parity-character read; [support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) distinguishes this joint marked bank from first-coordinate totals. A strict-spine word uses a smaller coordinate chart and the label-transitive averaging hypothesis fails there.

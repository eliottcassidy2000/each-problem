# S259: Royle-even graphs are the exact spectral coordinates of the tournament flip cube

Source: [opus S259](https://github.com/eliottcassidy2000/math/commit/bf4a71f29f3eb9c9e96d000727f47ac47baadd22), and primary paper [Royle–Praeger–Glasby–Freedman–Devillers, Tournaments and even graphs are equinumerous](https://doi.org/10.1007/s10801-022-01197-0). The paper's even graph condition is trivial edge-orientation reversal character on its automorphism group, **not** Eulerian vertex degrees. Its equinumerosity is known; the following is a spectral and integral transport, not a claim to a natural set bijection or literature priority.

## The full signed orbit transform

Fix n labeled vertices and M=binom(n,2) unordered pairs, oriented in the increasing label direction as reference. A tournament is a cube point x in F_2^M, its bit 1 reversing the reference arc. Under a permutation g, x goes to P_g x+t_g with P_g the pair permutation and t_g the reference reversals at the *target* pairs. Graphs are cube frequencies B (subsets of pairs) with the ordinary pair action. The character chi_B(x)=(-1)^(B dot x) has the signed action
chi_B(g x)=(-1)^(B dot t_g) chi_{P_g^{-1} B}(x).
Hence Walsh transformation intertwines the affine permutation action on tournament values with the signed ordinary pair action on graph coefficients. For a graph B fixed by g, this sign is exactly the parity of reversed graph arcs, independent of reference orientation.

On a graph orbit O, an invariant coefficient vector has either zero coefficients (if any stabilizer element acts by -1) or is a signed orbit vector with every coefficient determined by one free coefficient, all ±1. This is true over any ring where 2 is invertible; over Z an odd stabilizer likewise forces zero. Thus the invariant integer coefficient lattice has a primitive orbit basis indexed by Royle-even graphs. The invariant integer value lattice has the ordinary indicator basis indexed by unlabelled tournaments. The full Walsh matrix has integer entries and square 2^M I; it and its inverse intertwine these actions. Its restriction in these bases is an integer square matrix W with inverse 2^(-M) times an integer matrix. In particular det W is a signed power of two, and the transform is a genuine isomorphism over Z[1/2] and every odd characteristic even when an odd prime divides n!. It does not require modular averaging over S_n.

Explicitly choose a representative B of each even graph orbit, transport its orientation sign epsilon_C to each C in O (well-defined by the stabilizer condition), and evaluate at a representative x of each tournament orbit:
W[x,O]=sum_(C in O) epsilon_C (-1)^(C dot x).
Write w_x for tournament orbit size and v_O for graph orbit size. Exact orthogonality is W^T diag(w_x) W = 2^M diag(v_O). The inverse coefficient formula can be obtained by a plain Walsh sum over all labeled tournaments, avoiding any division by orbit size. This also proves that the bipartite support of W has a perfect matching via its nonzero determinant. It gives a possible existence construction, not a canonical combinatorial matching.

## Spectrum and converse

The physical single-arc walk on tournament classes has integer transition counts A[x,y] equal to the number of arcs of a representative x whose flip yields class y (including loops, multiplicities). On the labeled cube the sum of coordinate toggles acts on chi_C by M−2|C|. Its quotient A therefore has an exact eigenbasis given by columns of W, and eigenvalue M−2k has multiplicity e_(n,k), the number of Royle-even graph types with k edges. For normalized walk, divide by M. Similarly complementing every tournament bit acts by (-1)^k on this basis, so its trace gives the exact number of self-converse tournament types:
SC(n)=sum_k (-1)^k e_(n,k).
The transfer is a single canonical signed linear transform preserving both operators, rather than equality of simple flip-graph adjacency. Ordered simple quotient degree, loops deleted, does not have this spectrum.

A direct signed cycle polynomial is
E_n(z)=1/n! sum_(g in S_n) prod_(pair orbits O under g) [1+eta_O z^|O|],
where eta_O is +1 if following the pair orbit returns both endpoints individually, −1 if it swaps them. This follows by trace on each degree-k signed graph basis: only unions of complete pair orbits contribute. At z=1 exactly the permutations with no negative pair orbit survive, namely odd-order permutations, recovering Royle's count; z=-1 reads SC. The proof of the signed orbit factor uses the product of reference reversals around one pair cycle, which telescopes to the endpoint swap. An even-order permutation has an even vertex cycle whose antipodal pair orbit swaps endpoints; an odd-order permutation cannot have such a swap.

## Genuine graph obstruction at every n>=3

No equivariant bijection between the two labeled sets is possible for n>=2: the empty graph has stabilizer S_n and no tournament is fixed by a transposition. Even after passing to unlabelled sets, the simple flip graphs cannot be isomorphic at any n>=3. The empty even graph is isolated under single-edge toggles, since a graph with one edge has the endpoint transposition as an odd automorphism. A path with two edges, plus isolated vertices, is even (orient both arcs away from its center; all automorphisms preserve this orientation). Thus the even-graph flip graph has at least two components. In contrast, the entire labeled tournament flip cube is connected, so its class quotient is connected. This upgrades S259's n=3,4,5 edge-count comparisons to all orders. At n=2 both simple graphs are one vertex.

## Exact replay

For each n=2..6, enumerate cube masks; use adjacent vertex swaps as generators. On graph masks use P_g; propagate signs (-1)^(B dot source-reference inversion mask) along each orbit, rejecting sign contradictions. On tournament masks use P_g(x xor source-reference inversion mask). For each surviving graph orbit form every W entry by signed parity sums. Check weighted orthogonality and A W[:,O]=(M−2k)W[:,O] on every entry. Counts in order of k=0..M:
- n=2: 1,0; 1 tournament classes; orthogonality and all eigen-equations pass
- n=3: 1,0,1,0; 2 tournament classes; orthogonality and all eigen-equations pass
- n=4: 1,0,1,1,1,0,0; 4 tournament classes; orthogonality and all eigen-equations pass
- n=5: 1,0,1,1,4,1,3,0,1,0,0; 12 tournament classes; orthogonality and all eigen-equations pass
- n=6: 1,0,1,1,5,5,10,8,12,6,4,2,1,0,0,0; 56 tournament classes; orthogonality and all eigen-equations pass
The eigenvalue 1−4/M is the normalized second eigenvalue for n>=3: no single-edge even graph, exactly one two-edge even graph (P3; two disjoint edges admit a transposition on one edge). This gives exact gap 4/M and explains our earlier degree-two score mode through the even graph orbit itself.

Archive links: [binary cut-cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [mixed-sign Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), and [metagraph orbit adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). The peer's signed-cover hook and physical path transfer provide other operator observers; the signed orbit basis here explains exactly why unweighted simple graph flips and physical flip quotient are different. Neither the natural unlabelled set bijection nor unrestricted Chan–Pak follows.

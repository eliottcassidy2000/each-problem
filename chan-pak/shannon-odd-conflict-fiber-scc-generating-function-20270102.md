# Every odd-cycle conflict fiber reduces to a finite SCC-core bank and an exact block-word enumerator

Extends Nemenyi's edgeless Ω classification and [Oracle S3-final5 source](https://github.com/eliottcassidy2000/math/commit/645a1b02c2ee7f71b35e673ddb612903e6cd41d7). Here Ω has one vertex per directed simple odd cycle, with edges for sharing at least one physical vertex, as in the archive.

## Connected components of Ω are exactly the nonsingleton strong components
Form the directed-triangle intersection graph. Each union C of triangles in a connected component is strongly connected (overlapping strong subgraphs have strong union). Every outside vertex is either above or below each triangle; otherwise a mixed orientation around a triangle produces a new directed triangle sharing two vertices. Overlaps force the direction to agree across all triangles of C. Thus every C is a module, and the vertices on no triangle are singleton modules. The quotient has no cyclic triangle, since one would lift to a triangle crossing its modules, so it is transitive. Hence these are precisely the strong components, including singleton blocks. Every directed odd cycle is trapped in one block, and every nonsingleton block's triangle intersection graph is connected; any other odd cycle in that block meets a triangle because all block vertices lie in triangles. Therefore Ω is exactly the disjoint union of those connected conflict graphs.

Consequently every given connected conflict graph Q with m vertices has a finite strong-core bank: its core order s≤m+2. Indeed the number of directed triangles of a strong s-tournament is at least s−2 by score majorization: the sorted score vector has Σ_{i≤j}d_i≥binom(j,2)+1 for j<s; the vector (1,1,2,…,s−3,s−2,s−2) for s≥4 saturates every bound, hence maximizes Σ binom(d_i,2), giving the result. s=3 is direct. One can further use s−2+floor((s−3)/2) for m, since a strong tournament has a directed cycle of each length 3…s. Elementary extension: if an outside vertex is mixed on a cycle, insert it along a suitable oriented edge. Otherwise split outsiders into those above and below; strongness forces a below-to-above arc. Replace one vertex of the cycle with that ordered pair to grow the cycle by one. This yields all lengths and the stronger core-size cutoff.

## Full enumeration for every finite Ω
Let Q range over the distinct isomorphism types of connected components of Ω, with multiplicities t_Q and r=Σ t_Q. For each Q put F_Q(z)=Σ_{strong U: Ω(U)≅Q} z^|U|, summing ordinary isomorphism classes. This is a finite polynomial by the above bound. Then for fixed Ω the number of ordinary n-site tournament isomorphism classes is the coefficient of z^n in
```
 (r! / ∏_Q t_Q!) · ∏_Q F_Q(z)^t_Q / (1−z)^(r+1).
```
Proof: a tournament is the ordered word of its strong blocks, with all cross arcs forward. Choose the r connected component types' positions (multinomial), choose the corresponding core type at each occurrence, and insert any number of singleton blocks in the r+1 gaps. Order and block type completely determine ordinary isomorphism. For labeled counts replace F_Q by F_Q^lab(z)=Σ z^|U|/|Aut(U)| and multiply the coefficient by n!, since automorphisms preserve the ordered SCC decomposition. For edgeless Ω with m vertices F_{K1}=z³, the formula specializes to binom(n−2m,m) as claimed.

Converse reverses the word and replaces each core by its converse, which preserves Q. Let s_Q=floor(t_Q/2), s=Σs_Q. Put S_Q(z)=Σ z^|U| over self-converse core types in that bank. If more than one t_Q is odd, there is no self-converse word. If exactly one odd type Q0, the self-converse generating function is
(s!/∏s_Q!) · ∏ F_Q(z²)^s_Q · S_Q0(z)/(1−z²)^(s+1).
If all t_Q are even, replace central factor S_Q0 by (1+z) (empty or one singleton center). This counts one arbitrary half-word, with converse determining the second half, so no assumption of self-converse paired cores is needed. Averaging the ordinary and self-converse coefficients gives the exact converse-merged classes. In particular each nonempty fixed Ω has an eventual polynomial fiber count in n of degree r if its core banks are nonempty.

## First connected fibers, exact small census
For m≤6 the strong core size bound including odd cycle lengths reduces to s≤6. Exhaustively enumerated all labeled masks up to s=6 by simultaneous permutation orbit; ordinary strong counts at s=3,4,5,6 are 1,1,6,35. Enumerate each odd cycle by its least label first and permute the remainder. Canonicalize its conflict matrix by all m! permutations for m≤6. The complete core results in this range (m, conflict graph, s, mask reps) are:
* 1, K1, 3, mask 2 (aut=3).
* 2, K2, 4, mask 4.
* 3: no core.
* 4, K4, 5, masks 8 and 10.
* 5, K5, 5, mask 12.
* 6, K6, 5, mask 41.
* 6, K6 minus an edge, 6, mask 83.
Here mask bit 1 means lower label beats higher in lex upper-triangle order. All the displayed cores are self-converse; all except K1 core have trivial automorphism group. The first connected conflict graph with TWO distinct strong core types is already K4, at five vertices. Its entire ordinary tournament fiber at n≥5 is therefore exactly 2(n−4) distinct types, all with H=9 by the odd-cycle packing formula. Labeled count is 2(n−4)n!, converse merged count n−4+[n odd]. The connected K2 fiber has n−3 ordinary types, with exactly one four-site core translated among singleton blocks. The all-size OGF applies just as well to any more complicated connected Ω after its bounded core bank is determined.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). This classifies ordinary conflict-fiber growth by bounded cores; it neither proves general Chan–Pak realization nor claims Ω determines its core type.

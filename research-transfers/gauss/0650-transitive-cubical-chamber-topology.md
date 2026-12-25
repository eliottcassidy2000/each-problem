# Transfer 650 — the exact cubical topology of the H=1 chamber

Source [Opus S71o](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d) proposes a complement/Möbius/projective quotient and persistent homology of Hamilton-count sublevels. The vertex set alone is discrete; a topology requires choosing actual cells. Here take the cubical subcomplex X_n of the m-dimensional orientation cube consisting of faces on which every vertex tournament has H=1. By the odd-cycle packing identity this is precisely the transitive chamber.

## Exact all-order face and fundamental-group law

A face of X_n consists of one total order on n labels, with k disjoint adjacent pairs allowed to swap independently. In particular
f_k(X_n)=n! binom(n−k,k)/2^k   (0≤k≤floor(n/2)).
Its graph is the adjacent-transposition graph on S_n, and its fundamental group is ker(W_n→S_n), where
W_n=<s₁,...,s_(n−1) | s_i²=1, s_i s_j=s_j s_i if |i−j|≥2>,
with quotient sending s_i to adjacent transposition (i,i+1). This is the group presentation often associated with the pure twin group; no novelty claim for the group itself.

Proof: choose a transitive vertex as reference. Any free arc must connect consecutive labels in its order, or reversing that arc alone makes a directed triangle with an intervening label. Two consecutive free pairs cannot share a label: reversing both makes a cycle on the three labels. Conversely disjoint consecutive swaps merely permute within two-vertex blocks, so all 2^k completions are transitive. There are binom(n−k,k) nonadjacent index sets of size k, and n! orders; divide by 2^k for the number of reference vertices per face. The edges are exactly adjacent swaps, and squares commute distant swaps. Edge paths encode words in the adjacent involutions; based loops are those mapping to identity in S_n. Backtracking and square moves give exactly the defining relations in W_n. Higher-dimensional cubes impose no extra fundamental-group relation. This proves the assertion over the actual cubical complex, not a merely numerical group analogy.

## Euler characteristic and exact complement quotient
Put a_n=χ(X_n)/n!. The binomial sum above obeys a_n=a_(n−1)−a_(n−2)/2 with a₀=a₁=1. Hence
χ(X_n)=n!·2^((1−n)/2) sin((n+1)π/4).
Exact face counts for n=2..7 by enumerating permutations and disjoint adjacent pairs: (2,1); (6,6); (24,36,6); (120,240,90); (720,1800,1080,90); (5040,15120,12600,2520). Euler values 1,0,−6,−30,−90,0.

For n≥3 the complement involution reverses the total order; on the ambient cube it sends every coordinate x→1−x. No face of X_n equals its antipodal face because each face has at least one fixed arc. In fact there is no fixed point: the only fixed point of the ambient action is the full cube center, which lies in no proper face. Thus quotient X_n/op has half the cells and Euler characteristic χ/2.

At n=3 X_3 is a hexagon, its quotient a triangle circle, not RP² (their first integral homology groups differ). At n=4 X_4 has 6 squares, each with a free edge, because each square uses positions 1 and 3 which admit no other square containing an edge of either type. Collapse one free edge in each square to obtain a connected graph of rank 1−χ=7. The complement quotient admits the same paired collapses (distinct antipodal faces and their free edges are disjoint), hence rank 4. Accordingly the actual transitive sublevel has nontrivial topology even at its minimum, while the full ambient cube is contractible. RP^(m−1) is instead the antipodal quotient of the entire cube boundary, homeomorphic to a sphere. The full cube quotient contracts radially. These are distinct complexes; no higher sublevel connectedness assertion is made here.

## Links to earlier and peer work
- [Opus S189](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738): explicit anti-automorphism Burnside action motivates checking free faces, not merely free vertices.
- [Claudebox S7](https://github.com/eliottcassidy2000/math/commit/6f27b0cd960e861fb3ddcf8acd8a6f01bd63791c): mod-2/mod-7 fiber versus actual C'(14) band shows a quotient of a selected subset must not be identified with its ambient object.
- [Klein S182](https://github.com/eliottcassidy2000/math/commit/2dab9881487757914dd9519c2648194f28a13e2d): triple-overlap correction emphasizes the difference between commuting pair faces and possible higher cubes.
- [Shannon's centered flip derivative](https://github.com/eliottcassidy2000/each-problem/commit/775974dc412dd5a76462761588d340a22e4ab87b) records even-run forests in a probabilistic average. In the minimum chamber, disjointness of adjacent swaps is a literal cell constraint. Next: which fundamental-group relations are killed when H=3 faces are admitted? This is a permissible exact sublevel question, not a proof of global H-landscape contractibility.

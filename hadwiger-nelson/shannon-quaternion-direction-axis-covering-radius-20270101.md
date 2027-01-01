# Dodecahedral directed-axis choices and the three-flip radius

Source [quaternion simplex](https://github.com/eliottcassidy2000/each-problem/commit/903a5c271d9605a4954091a433f054db78136263) and [Hardy's direction-chamber census](https://app.slack.com/archives/C0CR5PHT4LR/p1798847082330739). This is a new extension of the directional model only, not a statement about the full plane-coloring problem.

Take q0=1, q1,...,q4=(-1+sqrt5 s_i)/4 for pure imaginary sign triples s_i=(+++),(+--),(-+-),(--+). For axis (i,j), i<j choose the sign of Im(q_i^-1 q_j). Normalized axes are ten antipodal pairs of dodecahedron vertices: q0 pairs give four cube diagonals, and pairs i,j>0 give the cyclic coordinate patterns (0,±phi^-1,±phi)/sqrt3, after normalization. For example the first pair has components proportional to (0,1-sqrt5,1+sqrt5). For an arbitrary sign choice orient i→j on bit1, and for a directional chamber take the sign of u·Im(q_i^-1 q_j) on each pair. These arbitrary axis orientations cover the entire ten-bit tournament cube, but most are not directional.

The five signed simplex points have orientation-preserving symmetry A5, acting on both relative Hodge factors by proper rotations (Spin(4) left/right multiplication). Its action on the dodecahedron axes is faithful: the nontrivial kernel is normal in simple A5 and the action on edge labels is nontrivial. Thus the 60 rotations of the dodecahedron are those even relabelings. The full geometric group is A5 × inversion, not S5. Inversion acts by converse on every bit. Burnside: the even relabelings give 1024 + 20*16 + 24*4 fixed choices in total. For an even relabeling followed by inversion to fix a choice, the relabeling has even order (odd order would yield inversion alone). The only candidates are the 15 double transpositions. For each, the two fixed unordered pairs are reversed, so their signs are free; the other eight pairs make four orbits of size two, also each with a free sign. Thus 64 fixed choices each. The geometry has (1024+320+96+960)/120 = 20 orientation orbits, whereas arbitrary relabeling has 12. All these statements concern the abstract associated regular dodecahedron/4-simplex.

Exact directional chamber replay: rescale each axis positively to avoid denominators. For i=0 use N_0j=s_j; for 1<=i<j use N_ij=s_i−s_j−sqrt5(s_i×s_j). Determinants of all 120 triples are nonzero (arithmetic in Z[sqrt5]). Hence any two planes intersect in a line, and the two directions along it have the other eight signs strict. All four local choices for the two incident signs occur. This yields all 92 chambers since each chamber cone has a vertex on the sphere and no triple intersection. The chamber degrees are 5 for the 12 regular masks, 6 for the 20 masks of Hamilton count 15 and nonregular score, and 3 for the 60 of count 13. Sum degrees 360, matching 180 arrangement edges.

For EVERY mask compute its minimum Hamming distance to the chamber set. The exact histogram is {"0":92,"1":380,"2":472,"3":80}, giving covering radius three. More finely, each actual geometric orbit's distance is constant:
mask HamiltonCount orbitSize nearestDirectionalDistance
0 1 60 2
1 1 60 2
2 3 40 3
4 5 120 1
5 3 20 1
6 5 120 2
8 9 60 2
10 9 60 2
12 11 60 1
17 3 40 2
22 3 20 3
24 9 60 1
25 9 60 1
28 11 60 1
40 15 20 3
41 13 60 2
68 13 60 0
69 15 20 0
76 15 12 0
105 15 12 2
Two particularly informative cases are the two geometric regular orbits of size12: one already realizable; the other needs two flips despite having the same unlabeled tournament structure.

Replay pseudocode (arithmetic exact):
1. Build N as above in lexicographic edge order. Represent a+b sqrt5 by integer pair. Multiply via (ac+5bd,ad+bc); compare sign by comparing a^2 with 5 b^2 if signs conflict.
2. For each i<j in 0..9 form v=N_i×N_j. For each k other than i,j verify nonzero v·N_k; repeat for −v. Start mask with these eight signs and set the two remaining bits in all four ways. Deduplicate.
3. For m=0..1023 compute min_{c∈chambers} popcount(m xor c). Enumerate all even permutations of five labels, relabel masks, and add their converses; count smallest representative and list orbit sizes. Count all 120 possible directed Hamilton paths for each representative.
4. Chamber degree is count of one-bit neighbors among the 92 chambers.
This is a finite exact computation, with no floating angle sampling or geometric transport assumptions.

Archive lenses: [canonical parity](https://github.com/eliottcassidy2000/math/commit/169a9a341b3546e1a45fc1b22ba6e09190eb8752), [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [base-independent rapidity and relative comma](https://github.com/eliottcassidy2000/math/commit/aa45aa11b0e5714313816dd48625fc6582bf803c). The marks are meaningful only in the specified coordinate chart; no arbitrary Chan–Pak realization follows from a nearby orientation.

# S281: converse transport is not flat; exact odd relaxation sector

[Actual S281](https://github.com/eliottcassidy2000/math/commit/950405800c2c5e2b5ab8d065555085f752271253) reports perfectly paired NS–NS flows and infers there are no edges mixing the two converse sheets. The pairing law is exact, but the maximal asymmetry and flatness fail already at order six in the full physical arc metagraph. We give literal infinite counterfamilies, a pure twisted 3-cycle, and the sharp odd-sector relaxation rate.

## General two-sheet read
For two distinct nonself-converse merged classes choose ordinary representatives A,B and define weights w_+=w(A,B), w_−=w(A,B^op) on the full labeled physical flip cube. Converse invariance gives matrix [[w_+,w_−],[w_−,w_+]] between the two lifts, exactly. It is diagonal in even/odd coordinates with sum and difference w_++w_−, w_+−w_−. The merged observer reads only the sum. Reversing the representative sheet changes the sign of the difference, and if one endpoint is self-converse the two incident lift weights are indeed equal. Neither property forces one of w_+,w_− to vanish or ensures trivial holonomy when one does vanish.

## Smallest mixed lifts and propagation at every n≥6
Use bit masks on lexicographically ordered unordered pairs, bit1 means smaller→larger. At n=6 take A=18, B=20, B'=26. Flip pair (2,3) in A to get 530, which relabels to B by p=(0,1,3,2,4,5) (p_i is the new label of site i). Flip (0,4) to get B' directly. Converse B relabels to B' via p=(0,5,4,3,2,1). The four masks A,A^op,B,B^op are pairwise nonisomorphic by the following invariant: list each vertex's score and its counts of outgoing neighbors by score, then sort the tuples. Writing each count list as a fixed-length string:
A: 1:001000 1:010000 2:010010 3:021000 4:020110 4:021100
A^op: 1:000100 1:010000 2:020000 3:011010 4:021010 4:021100
B: 1:001000 2:001010 2:011000 2:011000 4:012010 4:013000
B^op: 1:000100 1:010000 3:010110 3:020100 3:020100 4:020200.
Hence both lifts truly occur.

At n=7 take A=5748, B=5236, B'=9457. Flips (1,5) and (3,5) give B and 71284; the latter relabels to B' by (5,6,2,1,0,3,4). Converse B relabels to B' by (0,5,6,4,1,3,2). The same invariant distinguishes all four:
A: 2:0002000 2:0010100 3:0011100 3:0011100 3:0021000 4:0012100 4:0022000
A^op: 2:0001100 2:0011000 3:0011100 3:0011100 3:0021000 4:0013000 4:0021100
B: 2:0002000 2:0011000 3:0010200 3:0011100 3:0012000 4:0021100 4:0022000
B^op: 2:0002000 2:0011000 3:0002100 3:0011100 3:0020100 4:0021100 4:0022000.
Appending a source and a sink to every board preserves this entire witness and commutes with converse up to swapping the two apices. The source and sink are intrinsically unique; removing them recovers the central ordinary class. Thus these two parity founders prove the existence of mixed NS–NS edges at every n≥6.

Exact finite ordinary-class census: at n=3,4,5 there are respectively 0,2,4 nonself-converse ordinary classes and zero mixed edges; at n=6 there are 44 NS ordinary classes and SIX distinct merged NS–NS edges with both lifts; at n=7 there are SEVEN such edges. Computation assigns ordinary labels by BFS under adjacent transpositions (through n=6 all 2^N masks; at n=7 all 456 representatives using exact degree-filtered isomorphism matching for each 21 flips). Thus n=6 is first. Some n=6 weights are unequal but both positive (A=146 to B=148 vs B^op=313 has per-board flip counts 2 and 1).

## Even pure local matchings can have nontrivial holonomy
At n=6 the ordinary sequence 2→4→22→23 consists of NS classes, with 23 converse to 2; their other converse classes are respectively 23,19,18,2. The indicated transitions have respectively 3,1,1 physical flips per representative, and **zero** flips to the alternative target lift at each of the three steps. Explicit flip witnesses are (0,3), (3,5), (0,1) from the successive canonical representatives, checked by the same exact ordinary class census. Thus the three distinct merged classes {2,23}, {4,19}, {18,22} form a triangle all of whose local lift transports are pure yet the circuit returns to the opposite sheet. No consistent global sheet labeling untwists every edge. This refutes the inference “pure subflows imply flat bundle” independently of the mixed edges elsewhere.

## Exact odd converse spectral gap
On the full uniformly labeled physical cube with N=binom(n,2), Walsh degree k has single-flip eigenvalue 1−2k/N. Relabeling invariants at degree one vanish (the unordered-pair stabilizer contains a transposition of its two endpoints, acting on that character by −1). The antisymmetric under converse sector of ordinary class functions consists only of odd Walsh degrees, hence all its eigenvalues ≤1−6/N. For n≥4 the bound is attained: write signed scores s_i=Σ_(j≠i)S_ij. Then Σ_i s_i³ is a nonzero invariant homogeneous degree-three Walsh polynomial, since the linear terms are (3(n−1)−2)Σ_i s_i=0, and the remaining coefficient is 6 per triple of edges sharing their unique center. It is odd under converse. Thus the ordinary full physical walk's exact relaxation gap restricted to converse-odd functions is 6/N, versus 4/N in the centered even sector from [S267](https://github.com/eliottcassidy2000/each-problem/commit/edf1a6b570fd9613e05d976cf67e5213068b5db9). Odd sheet imbalance decays on this quadratic clock. The simple merged graph and strict fixed-spine chart have different operators.

Three roots: [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c). The sign of each difference is a local representative choice; only a cycle product tests true coherent transport.

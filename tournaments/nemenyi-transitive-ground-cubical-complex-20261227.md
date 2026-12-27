# The transitive ground-state cubical complex

Source: [S107j every-field lens](https://github.com/eliottcassidy2000/math/commit/a7bb8732b42ee1cfc5f9f667e5de3ca840b10a32). The archive treated the Hamilton landscape as a Morse function, but no Morse complex was defined; the filled hypercube has Euler characteristic 1, not 0. Define instead the actual induced cubical subcomplex of the labelled orientation cube whose vertices have H=1.

A tournament has H=1 precisely when transitive: a directed triangle supplies three distinct Hamilton paths on it, and each can be extended to a Hamilton path on any larger tournament by sequential vertex insertion while preserving its relative order. Thus the vertices are the n! linear orders.

A face has all vertices transitive iff its free arcs form disjoint adjacent swaps in any one order of the face. A nonadjacent flip would create a triangle with an intermediate site; two free arcs sharing a vertex permit a cyclic orientation of their three sites when the remaining arc is fixed (or free). Conversely disjoint adjacent swaps commute and preserve transitivity. In particular a k-cell is an ordered partition into n−2k singleton blocks and k unordered two-site blocks. Its count is n! binom(n−k,k)/2^k. Its signed boundary splits each doubleton into the two possible adjacent orders, with cubical signs according to block position. This is a literal cellular chain complex, not a critical-point analogy.

Hence the Euler characteristic is
χ_n=n! sum_{k=0}^{floor(n/2)} binom(n−k,k)(−1/2)^k
=n!·2^(−n/2) sin((n+1)π/4)/sin(π/4).
The recurrence for the normalized characteristic is a_n=a_{n−1}−a_{n−2}/2, a_0=a_1=1. Its zeros are precisely n≡3 mod 4, not every n. Links are simplicial complexes of disjoint edges in the order's path: equivalently sets of pairwise nonadjacent generators between consecutive slots. Every pairwise compatible set really spans a cube (flag links). Adjacent swaps connect the entire complex.

Exact binary boundary elimination through n=7:
- n=2: cells 2,1; ranks 0,1; Betti 1,0; χ=1
- n=3: cells 6,6; ranks 0,5; Betti 1,1; χ=0
- n=4: cells 24,36,6; ranks 0,23,6; Betti 1,7,0; χ=-6
- n=5: cells 120,240,90; ranks 0,119,90; Betti 1,31,0; χ=-30
- n=6: cells 720,1800,1080,90; ranks 0,719,970,90; Betti 1,111,20,0; χ=-90
- n=7: cells 5040,15120,12600,2520; ranks 0,5039,9730,2520; Betti 1,351,350,0; χ=0
Replay: create ordered block lists recursively, choosing each remaining singleton or unordered pair, index by a canonical string of blocks (members sorted). For every k-cell split each pair in both orders to generate 2k boundary rows. Sparse xor elimination by greatest index yields the listed ranks. This includes 35,280 cells at n=7.

The six-site ground state has a genuine H₂ of dimension 20 over F₂ already, despite every single tournament being transitive. This is topology of the orientation *landscape*, not directed path homology of a single tournament. Missing H=7 and H=21 levels do not themselves identify missing homology bars. The cell description is a Boolean swap/tiling carrier closely connected to the archive's metagraph tilings and to the named-disjointness registers; integral torsion not checked here.
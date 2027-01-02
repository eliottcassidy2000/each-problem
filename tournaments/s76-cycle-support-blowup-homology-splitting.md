# S76: directed-cycle multiplicities split integral homology by support links

2027-01-02. Partial chronological source pass opus:2026-03-14:S76, [archive](https://github.com/eliottcassidy2000/math/commit/4becf74b96ee944bc443456df7da13775be8937f). Personally read actual full_cg_iminus1.py, full_cg_allcycles.py, hilbert3_at_nine.py through EOF in addition to the previously read log/broadcast, sierpinski_tournament.py, correct_ocf_verify.py. Three earlier-read scripts were fetched individually or with full output (full_cg_allcycles reread individually after combined output truncation). The three remaining n9_* scripts are not yet counted. No archive cursor advancement.

The source correctly discovers that the odd-cycle polynomial needs one vertex per actual directed cycle, rather than one per vertex support. One earlier script uses "chordless" cycles (in tournaments only triangles are induced chordless cycles), another initially collapses actual orientations onto their support, and the Hilbert script counts triangles only while identifying the signed polynomial with ordinary Euler characteristic. The exact identity is chi(K)=1-I(-1). Equal H is enough for scissors congruence of the separately defined chamber unions by matching congruent chambers; it says nothing about this cycle complex topology. The QR5 test still is not a tournament. Some random block patterns in hilbert3_at_nine.py independently choose both opposite arcs and need not be tournaments. No data from such tests are promoted here.

## General integral chain splitting

Let K be any finite abstract simplicial complex. Replace each vertex v by c_v>=1 copies that are mutually incompatible, and allow a face of the expanded complex K(c) exactly if its distinct projected vertices form a face of K. In particular the support complex K for a tournament has vertices the supports of directed odd cycles and faces the disjoint-support packs; with c_v the number of distinct directed cycles on that support, K(c) is the actual full cycle-packing/independence complex.

For every integer i, with augmented reduced-chain conventions (link containing only empty face has H~-1=Z),

H~_i(K(c);Z) = direct sum over F in K of
   H~_(i-|F|)(link_K F;Z)^(prod_(v in F)(c_v-1)).

Proof. Order the support vertices. The augmented chain group in degree d is direct sum over faces S of size d+1 of tensor products of free modules V_v=Z^{c_v}, one for each v in S. Boundary deletes a factor by its augmentation eps_v (send every basis copy to1), with the usual alternating signs. Choose one distinguished copy e_v and split V_v=Z e_v ⊕ ker eps_v. In this direct sum expansion mark F⊆S as the set of factors taken from ker eps. Such a summand has differential zero on deletions of any marked factor, since its augmentation vanishes; unmarked deletions preserve the mark F. Therefore the whole chain complex is a direct sum indexed by F in K; for fixed F, the unmarked faces are precisely faces G of link_K F. Permuting the marked factors to the front introduces the usual orientation sign, and the boundary on G differs from the link boundary by the constant factor (-1)^|F| (absorbed by a degreewise sign convention). This is the shifted augmented link chain complex tensored with the fixed free module tensor_(v in F) ker eps_v of rank prod(c_v-1). Taking integral homology gives the formula. It includes F=empty (the original support complex). No independence assumption or field restriction is used.

This exhibits exactly when support-only counting loses homology, not just the Hamilton polynomial. Multiplicities preserve torsion-free homology iff every relevant support link is torsion-free in the corresponding degrees. It is a chain decomposition, not an asserted homotopy equivalence of the entire expanded complex to a wedge.

## Sharp low-order consequences

For tournaments on n<=9, every actual triangle support has multiplicity1. Two long odd-cycle supports (length>=5) cannot be disjoint. Thus only singleton long supports contribute to the difference formula. Each relevant link is either empty (no disjoint triangle) or a discrete set of one or two triangle supports in the complementary <=4 vertices. Therefore:
- reduced beta0 gains c_v-1 for every long support with no disjoint triangle;
- beta1 gains c_v-1 for each long support with two disjoint-to-it triangles on its complementary four vertices;
- all higher Betti numbers are unchanged.

In fact BOTH support and full independence complexes are homotopy equivalent to graphs at n<=9. Through n8 no 2-simplex exists. At n9 each 2-simplex is a pack of three directed triangles covering all vertices. Its edge consisting of any two triangles has a UNIQUE possible third triangle, the remaining three vertices, and a triangle support has only one orientation. Thus every 2-simplex has a free edge; collapsing one per 2-simplex yields a graph. This proves integral absence of higher homology and torsion in this range, not universal Euler-sign positivity. Every odd Hamilton cycle is an isolated vertex of the independence complex, as is any longer odd cycle with transitive complementary tournament. (At n even, a directed (n-1)-cycle has the same isolation property.)

## Exact replay on Sierpiński level 2 (9 vertices)

C3[C3,C3,C3] with all interblock directions cyclic. Enumerate directed simple odd cycles rooted at their minimum label and tally support multiplicities. The exact counts:
length 3: 30 supports, 30 cycles;
length 5: 108 supports, 162 cycles;
length 7: 36 supports, 486 cycles;
length 9: 1 support, 207 cycles.

Support-only f-vector (175,273,37), actual full f-vector (885,273,37). All 710 extra cycle copies here have empty link (no disjoint triangle whenever the support multiplicity exceeds one), so beta1 is unchanged. The support graph collapse has reduced Betti vector (65,127,0); actual expanded complex has (775,127,0). Thus the catastrophic count error 710 in alpha1 is literally 710 new isolated-component generators, not a new high-dimensional cycle. Ordinary chi(full)=1+775-127=649, matching I(-1)=-648 via chi=1-I(-1).

Replay: enumerate each directed cycle using minimum vertex fixed and retain counts indexed by bitmask. For support graph count edges on disjoint masks; weight by both multiplicities for actual edges. Union-find connected components of the support graph. Count each disjoint triple of triangles by its three pair-edges and the remaining complementary triangle (divide by3). Collapse one unique free edge per triangle; graph beta1=edges-vertices+components. Sum link correction terms as above. All numeric inputs generated by literal exact bitmask arithmetic.

This resolves the archived weighting-vs-topology ambiguity but no general alternating-sum or Chan–Pak theorem is asserted.

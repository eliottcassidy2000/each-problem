# The self-converse spine is neither a tree nor always connected

Transfer 1184. [S20cp](https://github.com/eliottcassidy2000/math/commit/408d817f0bfee4ba761682e2628c5adaaf58a0e7) conjectures the blue self-converse subgraph is a tree. Its code defines blue precisely as an edge with equal SC/NS status, so the SC blue graph is just the induced subgraph on SC classes (unchanged when merging converse pairs). The complete 7- and 8-vertex class banks refute the conjecture.

- n=7: 88 vertices, 174 edges, connected; cycle rank 87. Explicit simple square masks 17→0→32→544→17, lex unordered edge bits.
- n=8: 176 vertices, 319 edges, seven connected components of sizes 8,8,16,16,24,32,72; cycle rank 150. The graph no longer even has a spanning tree. The transitive component has size 32 in the replay ordering.
- At n=8, restrict the physical flips to those preserving at least one common anti-involution of both endpoints. 296 of the 319 simple edges are retained, in 18 components of sizes 4,4,8,8,8,8,8,8,8,8,8,8,8,16,16,16,16,16. 23 simple edges are lost. Of 752 directed physical nonloop flip incidences between SC classes, 660 preserve a common involution at the physical edge; these are not the same units as simple edges. Example edge 67108930→67239954 has no common-involution realization from the first representative. This is independent of which representative is chosen.

## Structural reason for the restricted components

Every automorphism has odd order (a permutation with an even-length cycle would swap an unordered pair under a power, impossibly preserving its arc). An anti-automorphism has square in this odd-order group, so an odd power gives an involution. Any two anti-involutions of one tournament are conjugate by an automorphism: their product g has odd order, and conjugating the first involution by a suitable power of g gives the second. A flip preserves a specified anti-involution iff its unordered pair is fixed, which means that its endpoints are interchanged. Consequently, after transporting labels by these conjugacies, the restricted components are images of cubes on the k=floor(n/2) matched pair edges for a fixed anti-involution and fixed remaining orientations. This is a connected image, not necessarily an injective cube. Conversely every cube path preserves the anti-involution. Non-common-involution edges join these images or add new chords; exactly 23 such edges at 8 leave 7 larger components.

The transitive board has precisely floor((n−1)/2) SC neighbors, at every n≥3. A flip of arc i→j with j−i≥2 creates a unique nontrivial strong component, interval [i,j], with transitive singleton components on either side. The interval subboard is self-converse by reversing its order; the entire board is self-converse iff i=n−1−j. Different lengths give nonisomorphic classes by SCC size. Adjacent flips are loops. For interval length L=j−i+1, Hamilton paths either use the original increasing path, or use j→i; the L−2 intermediate points may independently lie before j or after i in increasing order. Thus H=1+2^(L−2), and the largest jump 2^(n−2) really is all-order, despite the tree failure.

## Finite replay

Use the marked deletion class census of [transfer 1178](https://github.com/eliottcassidy2000/each-problem/commit/57281259feec631dd079c61a3bcc5bc2804ea855), with lab, R7, reps, sig, map, adj. For 7, set reps7=R7, class7(m)=lab[m]; for 8 class8(m)=map.get(sig(m)). For each n, let SC=classes whose complemented mask matches their class. Filter all simple neighbors to SC and BFS the restricted graph. The full degree multiplicity at 7 is {"1":4,"2":1,"3":40,"4":11,"5":20,"6":7,"7":4,"8":1}; at 8 it is {"1":4,"2":6,"3":59,"4":93,"5":11,"6":3}.

For the second graph enumerate the 105 perfect matchings on 8 vertices. For each representative x and matching involution p, with arc bit b(i,j) defined for i<j, require for all i<j
b(i,j) XOR b(min(p(i),p(j)),max(p(i),p(j))) XOR 1[p(i)>p(j)] = 1.
For each successful p retain flips of the four pair edges. Deduplicate target classes and discard self-loops. There are 168 SC classes with one matching witness, eight with three. Check reciprocity on the deduplicated graph, count the edges and BFS. The first graph uses every SC edge regardless of witness. This test distinguishes the orbit of a physical arc from merely having an SC neighbor.

## Cross-topic lenses
- [Prime clean-ruler versus pair-sum dispatch](https://github.com/eliottcassidy2000/math/commit/c3f11d4b92c9adae90a704f95ecaec1106bb3096): an exact inexpensive certificate clears most edges but the residual needs a different mechanism.
- [Seven fixed arcs miss straddling gaps](https://github.com/eliottcassidy2000/math/commit/8946b87d1fa5ec392f05c7722341847ee75fc2bb): a literal local cover may miss boundary-crossing transitions, here the non-common edges.
- [Q50 denominator correction](https://github.com/eliottcassidy2000/math/commit/9d892df22c92745fd696fd185218686a96843811): replace a plausible finite pattern by its structural obstruction.
- Lagrange's current XOR edge-orbit distinction similarly retains paired-sheet parity even after vertex quotienting. Our paired arc remains named until the quotient edge is formed. No tournament homology or Hamilton conjecture is concluded.

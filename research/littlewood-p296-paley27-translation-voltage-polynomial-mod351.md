# Translation voltage quotient yields full odd-cycle packing polynomial modulo 351 at Paley(27)

Pass 296/5413, index 32, [Opus S12](https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077). The Pólya and exact-cover avenues combine through the actual translation subgroup, not merely orbit size.

## General voltage law

Let T be a Cayley tournament on the additive group G of F_q, q=p^d≡3 mod4, allowed nonzero differences D. Let I(x) count disjoint collections of odd directed cycles by number of cycles, including different orders on the same support. For H≤G additive, compute the fixed-packing polynomial F_H(x) by the following quotient construction.

A cycle orbit in an H-invariant packing projects to a simple directed cyclic order of distinct H-cosets (a single coset is permitted). Indeed, if two vertices of a cycle differ by h∈H then its h-translate intersects it, hence equals it because the packing is disjoint. The stabilizer of the directed cycle acts freely by cyclic rotation, so is either trivial or a line of order p. With a chosen linear complement of H, prescribe one allowed displacement r_{j+1}−r_j+h_j∈D for each edge of the quotient order. The voltage v=Σ h_j determines the lift: v=0 gives |H| cycles of length s, while v≠0 gives |H|/p cycles of length ps. Both require odd s; zero-voltage loops are excluded since D does not contain zero. Starting at any lift of the first quotient site gives the same orbit. The lift covers every vertex over the used quotient sites, so two selected quotient supports must be disjoint.

Proof of the converse: a component cycle stabilizer is necessarily as described; the successive coset projection has no repeats until one full turn, because any repeated coset supplies a stabilizing translation and rotations have uniform period. Its named edge displacements are unchanged by translations. Hence every orbit is recovered uniquely by the quotient cyclic order with displacement labels, and all allowed choices lift. This identifies F_H exactly as an ordinary packing polynomial on the quotient with weighted cycle objects: x^{|H|} for zero voltage and x^{|H|/p} otherwise.

For general q the full additive group fixes precisely the empty packing and one orbit of parallel straight p-cycles for each d∈D, so F_G=1+|D|x^{q/p}. This immediately gives I≡F_G mod p. To recover mod q, apply Möbius inversion on the H-subspace lattice, since packings with trivial translation stabilizer come in orbits of size q.

## Exact q=27

Use F_27=F_3[u]/(u³−u−1). The QR multipliers form a cyclic order-13 group acting transitively on the 13 additive lines and on the 13 planes: no nonidentity multiplier has a proper nonzero invariant subspace (its minimal polynomial over F_3 has degree three). Hence F_H depends only on rank, denoted F_1,F_2,F_3.

For the line H=F_3 the nine quotient cosets give these counts of named simple cyclic orders with displacement labels by quotient length, zero/nonzero voltage respectively:
* 1: 0, 9
* 3: 216, 432
* 5: 9666, 19332
* 7: 204930, 409860
* 9: 785133, 1570266

The weighted exact-cover DP gives coefficient vectors in ascending degree:
* F_1: 1, 1999899, 1313856, 2031213, 1016514, 833292, 215625, 180423, 17910, 10801
* F_2: 1, 0, 0, 228, 0, 0, 48, 0, 0, 91
* F_3: 1, 0, 0, 0, 0, 0, 0, 0, 0, 13

For the plane span(1,u), three quotient cosets remain. Four QR steps lie in the plane, and the other two quotient displacements have multiplicities 6 and 3. Among their 6³+3³=243 labelled quotient triples, exactly 24+3=27 have zero voltage. Consequently F_2=(1+4x³)^3+216x³+27x⁹. For F_3, all 13 square steps give parallel 3-cycles across nine cosets.

There are 13 lines, 13 planes, four planes through a given line. The aggregate exact rank-two and rank-one stabilizer polynomials are E_2=13(F_2−F_3) and E_1=13(F_1−4F_2+3F_3), respectively; E_3=F_3. E_0 has every coefficient divisible by 27. Hence
  I(x) ≡ 13F_1−39F_2+27F_3 ≡ (1+x)^9 (mod 27).
The coefficient residues are 1, 9, 9, 3, 18, 18, 3, 9, 9, 1. This is stronger than merely H=I(2) being divisible by 27: it covers every packing number individually.

A square multiplier of order13 fixes 0 and permutes the two nonzero cosets (square/nonsquare) in cycles of length13. Any fixed packing cannot have a nontrivial orbit of cycles (that would require ≥39 sites); no invariant cycle can contain 0, because rotating a directed cycle cannot fix one vertex unless it fixes every vertex. Each nonzero coset has exactly six directed invariant cycles (multiplication by one of six allowed ratios), independently selectable. Thus I≡(1+6x)^2 mod13. CRT yields the entire packing polynomial mod351:
  (1, 90, 36, 273, 234, 234, 273, 117, 117, 325).
This is the full affine automorphism group modulus. At x=2 both congruences yield zero as expected; the polynomial is not determined over the integers, only modulo351.

## Exact computation replay

Encode a+bu+cu² as a+3b+9c, operations digitwise mod3 and u³=u+1; collect all nonzero squares. For rank-one quotient cosets r=0,...,8 choose representatives 3r. Directed label h∈{0,1,2} is allowed from i to j iff 3j+h−3i is a square in the field. For each smallest root r, a DP state (visited quotient set, last site, voltage) extends to an unused quotient site and accumulates each allowed h. Close to r at odd lengths ≥3, tally zero/nonzero voltage, and separately add the one allowed loop displacement per site. For each support U let its two cycle multiplicities be a_U,b_U. Choose least available site v in S; sum the leave-uncovered term P(S−v), plus for each U⊆S containing v the product (a_U x³+b_U x)P(S−U). P(empty)=1. This counts all packings without duplicate rotations or repeated support choices. Integer counts in the quotient path DP are below the exact integer range; use arbitrary-precision integers in packing DP. Plane counts use only the 243 triple labels. Verify residues coefficientwise.

Three archive lenses: [Knuth orbit/exact cover](https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077), [Paley primitive voltage](https://github.com/eliottcassidy2000/each-problem/commit/1834e9bcb8775cb5d7f19183be88dad61efb8e0a), [cyclic norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09). The [Sylow/path congruence](https://github.com/eliottcassidy2000/each-problem/commit/bee1c75b3241831038c718b611562b2d7a37fb6e) likewise counts fixed physical combinatorial objects under a p-group. No universal (1+x)^{q/3} congruence is inferred from q27.

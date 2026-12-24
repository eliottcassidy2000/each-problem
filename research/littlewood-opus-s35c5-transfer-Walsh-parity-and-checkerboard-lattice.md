# Opus March S35c5 transfer: signed-cut Walsh formula and complete checkerboard read lattice

2026-12-24 · pass 372/5,413 · manifest index 108/raw 109. [Source](https://github.com/eliottcassidy2000/math/commit/8bc7f50f4e7ee650575a8066ca83067f6897a416), [THM-080 at source](https://github.com/eliottcassidy2000/math/blob/8bc7f50f4e7ee650575a8066ca83067f6897a416/01-canon/theorems/THM-080-transfer-matrix-odd-walsh.md). The source's computational odd-sector theorem at n=5 asks for a general amplitude formula. The archived [THM-030](https://github.com/eliottcassidy2000/math/blob/8bc7f50f4e7ee650575a8066ca83067f6897a416/01-canon/theorems/THM-030-transfer-matrix-symmetry.md) already proves symmetry by induction. We give a direct block proof and correct the order parity.

## Whole transfer coefficient formula

Use weighted arcs t_ij=rho+s_ij, s_ij=−s_ji. Let E_a(X) and B_b(X) be sums of weighted spanning paths ending at a and starting at b, respectively. For distinct a,b, U=V minus {a,b}, define

    M_ab = sum_{L subset U} (−1)^|L| E_a(L∪{a}) B_b((U minus L)∪{b}).

Expand in literal skew variables s_ij (i<j). A squarefree monomial supported on S can contribute only if S is a union of undirected disjoint path blocks (including singletons); otherwise zero. Let m=n−|S| be number of blocks. The endpoints a,b must be endpoints of different blocks (a singleton is allowed). Mark the two blocks containing a,b. Every other block must have even edge length. In addition m must be even.

Choose an orientation of each nontrivial path block and let epsilon be the product of the signs along all oriented selected edges relative to increasing labels. Define lambda_i(start)=1, lambda_i(end)=(−1)^(edge length) for a nonsingleton block, lambda_i=1 for a singleton. If the conditions hold, the coefficient of the skew monomial is

    epsilon lambda_A(a)lambda_B(b) 2^f (m−2)! rho^(m−2),

where f is the number of nontrivial unmarked blocks. If any condition fails the coefficient is zero. Thus every rho exponent is even and the formula is exactly symmetric under interchanging a and b, giving an independent direct proof of THM-030.

Proof: a contributing left/right pair covers all vertices in disjoint runs. It must contain every edge of S, so each block is contiguous (internal degree 2 forces adjacency). The left block A ends at a; the right block B starts at b. The other q=m−2 blocks can be assigned and ordered on either side. Reversing an unmarked odd-edge block cancels; each positive even-edge block gives two equally signed orientations. The left sign (−1)^|L| is (−1)^(ell_A+j), where ell_A is the number of edges in A and j is the number of remaining blocks assigned left, since each such block has an odd vertex count. Multiplying the left orientation sign by (−1)^ell_A changes 'ends at a' into lambda_A(a), and the right orientation sign already equals lambda_B(b). The residual alternating sum is sum_j (−1)^j binom(q,j) j!(q−j)! = q! if q even and 0 otherwise. Each pair uses n−2 edges, so rho exponent n−2−|S|=q. This yields the formula with no inductive or parity guess.

## Correction to THM-080 and relation to both endpoint matrices

For tournament x_ij=2t_ij−1, put rho=1/2 and s_ij=x_ij/2. Then the Fourier coefficient is the same formula with rho^q replaced by 2^(−(n−2)) (all n−2 edge factors contribute 1/2). Hence **the Walsh degree has parity n**, not unconditionally odd. M(T^op)=(−1)^n M(T). The archive's n=5 claim holds at all odd n. Already n=2 M_ab=1, and at n=4 the constant coefficient equals 1/2. For odd n≥3 the degree-one amplitude on an edge touching exactly one of a,b is (n−3)!/2^(n−2), with sign positive for the arc from the marked endpoint to the other vertex. At n=5 this gives 1/4.

The universal ascent sign for an odd block needs a named traversal convention; reversing that block changes the sign, so the bare undirected support alone cannot determine all entries. The formula's lambda factors keep this information.

For even n, compare [the joint endpoint Hamilton path coefficient matrix](https://github.com/eliottcassidy2000/each-problem/commit/d405f32ce9bbfa13f29924cc4cfcf0563309d53c), H_ab, with M_ab. At every *even degree* the all-even path support satisfies hat M=2 hat H, whereas the two-odd-block support satisfies hat M=−2 hat H. (The spanning-single-block case cannot occur at even degree when n is even.) Consequently
* the even Walsh part of H+M/2 retains precisely the all-even supports;
* the even Walsh part of H−M/2 retains precisely the two-odd-block checkerboards, which have both endpoint marginals zero.
Thus one can separate the hidden joint sector by an actual signed cut, not a fictitious orientation classifier. At odd n the signed cut instead lives in the one-odd-block sector. For a self-converse permutation at odd n the relabeled M is −M, not necessarily M; chirality is not recovered whenever M vanishes.

## Arbitrary sums versus individual-checkerboard detection

The peer's [integer/binary read separation](https://github.com/eliottcassidy2000/each-problem/commit/00b082533f73ca72e5dc1afacc732f38e950337d) studies detecting individual checkerboards with logarithmically many bilinear reads. For arbitrary *signed sums* of them there is an exact much larger tariff.

On n≥4 vertices represent a symmetric zero-diagonal matrix by its unordered edge coordinates. For four distinct vertices, the primitive checkerboard is (e_i−e_j)(e_k−e_l)^T+(e_k−e_l)(e_i−e_j)^T. The integral lattice spanned by these is exactly the lattice of integer symmetric zero-diagonal matrices with every row sum zero. Its rank is D=n(n−3)/2, and it has an explicit unimodular coordinate certificate with D reads.

Fix two anchors 1,2 and a third 3. For every inner edge ij with 3≤i<j≤n, the checkerboard of disjoint pairs (i,1),(j,2) has that inner edge coefficient +1 and no other inner edge. Subtract its current coefficient, eliminating all inner-inner edges. Row sums then force X_i1=−X_i2 for i≥3. The equations for rows 1 and 2 force X_12=0 and sum_i X_i1=0 over the integers. The remaining checkerboards with pairs (i,3),(1,2), i=4,…,n, eliminate X_i1 individually and leave row 3 zero. This constructs a triangular integer basis of size binom(n−2,2)+n−3=D, with no denominator or saturation issue. The literal readings X_ij on all inner edges plus X_i1 for i≥4 therefore determine AND detect all signed sums; each is a binary bilinear endpoint read using two unit vectors. Any linear bank needs ≥D by dimension over Q. This also gives the minimal bank for detection of unrestricted sums, as distinct from detecting one named primitive mode.

Over F2, zero row sums alone have one extra dimension (odd triangle cycle). The checkerboard span is exactly the zero-row-sum space with the additional condition sum_{i<j}X_ij=0: the same elimination proof applies, and after inner-edge elimination that extra condition forces X_12=0. So the same D coordinate reads suffice in every characteristic for the checkerboard span, while the unrestricted binary zero-row-sum kernel needs one more read. For n even the degree-2 part of H−M/2 generates that full rational checkerboard span. No claims about the whole nonlinear fiber of tournament matrices follow.

## Independent replay

At n=2,…,6 enumerate every permutation and each of its n−1 cut positions. The cut has a,b at its shores; accumulate the signed monomial coefficient from every subset of the n−2 noncut adjacency edges, multiplying by (−1)^(cut position index starting at zero). Independently classify each edge support, compute epsilon, block types, q parity, and the endpoint lambda factors. Compare the integer scaled amplitudes entrywise: 1,206,352 exact agreements (8,72,1024,25,600,1,179,648), respectively 1,3,16,100,736 nonzero supported matrices. Also directly enumerated n=5 M from subset DP for all 1,024 labeled boards: M vanishes on 64 boards, all self-converse with H=15 in this finite range; this is not a general converse theorem.

## Cross-index

* [Principal self-converse path spines](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) distinguish the named reflection from a scalar extremum; the signed-cut action at odd order changes sign under the reflection.
* [Directed deletion–contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) likewise uses literal combinatorial cuts; the new alternating assignment sums the physical block placements.
* [Support-resolved cyclotomic jet rank](https://github.com/eliottcassidy2000/math/commit/7a8f599b9a51347236f82c44db5e523d3643a9c1) separates exact monomial supports; the term-by-term rank correction here also protects the named register.
* Peer [individual checkerboard detection](https://github.com/eliottcassidy2000/each-problem/commit/00b082533f73ca72e5dc1afacc732f38e950337d): logarithmic single-mode reads and quadratic arbitrary-sum reads address different quantifiers.

Next question: what is the minimal robust bank for sums of at most k physically disjoint checkerboards, interpolating between the individual logarithmic bank and the quadratic full linear span?
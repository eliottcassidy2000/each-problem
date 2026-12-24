# S250: complete five-vertex named switching inverse

Source: [S250 Ising inverse interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session250_sixteen_20261110/geometry/ISING_INVERSE_INTERFACE.md). Its open finite inverse sign-feasibility is closed here at order five. This is the named switching function, not an unlabeled histogram and not the original 1-5-4-5-1 historical referent.

Use integer coefficients K_ij=8c_ij=6b_ij+q_ij in lexicographic edge order (01,02,03,04,12,13,14,23,24,34). There are exactly 352 distinct vectors among 1024 labelled tournaments; 192 have fiber size two and 160 have fiber size four. All two-fibers are converse pairs. Every four-fiber consists exactly of a tournament, its converse, and both obtained by flipping the three arcs of a distinguished triangle (after a switch this need not be a cyclic module, but it is a switched cyclic module).

## Two explicit orbit representatives and complete feasibility

A: regular cyclic tournament on Z/5, arcs i->i+1,i+2. Its K vector is
(-4,16,16,-4,-4,16,16,-4,16,-4).

B: bit mask 2 on the ten lexicographic edges, bit1 meaning forward, others backward. Its triangle on {0,1,2} is cyclic, and both remaining vertices dominate it. Its K is (-4,-4,-8,8,-4,-8,8,-8,8,-24).

For any permutation p and sign vector s with s_0=1, transform A_ij to s_i s_j A_(p_i,p_j); K transforms by the exact same *symmetric* sign/permutation rule. Thus a proposed K is feasible iff it belongs to the 16*120 images of one of these two displayed K's. The following exhaustive finite group-orbit proof certifies completeness without any assumption about arbitrary n:

    representative   distinct boards   distinct K
    A                384               192
    B                640               160

The two board orbits are disjoint because their absolute K multisets are disjoint: A has five 4 and five 16; B has three 4, six 8, one 24. Their total is 2^10. Distinct coefficient orbit sizes have a short structural explanation: for A the absolute pattern is a pentagon and permutation stabilizer D_10 of order10 preserves the signs, so 1920/10=192; for B the unique 24 edge and complementary 4-triangle yield group S2*S3 of order12, all sign-restorable, so 1920/12=160. For nonzero K on every edge the restoring switch, if it exists, is unique modulo complement. In B the 4-edges all have negative sign and the 24-edge negative sign; swapping 3 and 4 reverses the signs on all six cross edges and is repaired by switching the two-vertex shore. Permuting the three-vertex shore preserves K. Thus the stabilizer counts are exact.

Since the converse is a free involution and preserves all K (each monomial has even degree), every A fiber includes the two converse boards and group equivariance makes their sizes exactly 384/192=2. For B the board with mask 17 is obtained from mask 2 by flipping all three arcs of {0,1,2}; direct substitution in K gives the same vector. Converse gives two more distinct boards. The equivariant fiber size is 640/160=4, proving this is the entire ambiguity; transport by switching and permutation preserves the named three-arc flip.

## Optimal extra reads

In A one arbitrary arc query distinguishes the converse pair. In B select one edge of the distinguished abs(K)=4 triangle and one outside it. Triangle reversal flips the first but not the second; converse flips both. Hence these two queries recover the exact named orientation (and one query is insufficient by counting). If converse is intentionally identified, one query of whether the inside and an outside arc have the same relative sign separates the remaining pair of classes. This is exact symmetry restoration, not Hamilton spectrum coverage.

## Reproducible finite certificate

1. List all 120 permutations of 0..4 and 16 signs with s_0=1.
2. Generate each representative's transformed board, convert its upper triangle to ten-bit integer and insert into a set; sizes 384 and 640.
3. Evaluate K directly by summing the 3 length-two and 6 length-four products for each of 10 pairs; insert into a set, giving 192 and 160.
4. Independent enumeration of all 1024 boards yields 352 coefficient vectors with multiplicity histogram {2:192,4:160}, and mask2/mask17 converse quartet explicitly.

The two orbit-board censuses use 3840 transformations, exact integer arithmetic; the independent mask census uses 1024 boards. This certifies the entire order-five inverse. No extrapolation to n>=6, where four-spin terms occur.

Historical connections: S250 affine Burnside switching stabilizers, S232 named signature stabilizer budget, S240 skew matching converse ambiguity. The first five-vertex pattern has the pentagon geometry but the second hides a three-vertex reversible shore instead, a precise 3+2 information split. This is separate from the user's broader 3->5 Moore analogy.

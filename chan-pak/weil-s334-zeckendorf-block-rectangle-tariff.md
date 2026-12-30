# Zeckendorf blocks: exact rectangle cost despite nonlinear local decoding
2026-12-30. Chronological transfer 747, S334 index5394.

The [archived three-strand obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/strands/THREE_STRANDS.md) treats one independent coordinatewise decoder per spine site. A locked k-hub frame is Cartesian across those sites and at most k!(s+1)^(2k) such frames exist, s the spine length. The legal Zeckendorf binary words (no neighboring ones) require exponentially many rectangles. Here is a robust version allowing arbitrary nonlinear coding *inside* predetermined contiguous blocks of digit positions.

Partition m digit positions into B nonempty consecutive blocks of lengths l_1,...,l_B. The alphabet of a block is its entire internal legal bit word. A block-rectangle is any product of subsets of these alphabets. Let R(l_1,...,l_B) be the minimum number of block-rectangles contained in the legal global language whose union is the language. Then

    2^ceil((B-1)/3) <= R <= 2^(B-1).

If every block has length at least 2, the lower bound improves to 2^ceil((B-1)/2). If every internal block (2,...,B-1) has length at least 3, the exact answer is 2^(B-1); the two end blocks may have any positive length.

## Proof: boundary orientation is literal information

Every cut has two touching digit positions. In a legal rectangle, either the left endpoint is zero in all words of that left block OR the right endpoint is zero in all words of its right block. Otherwise combine two words with endpoint 1 and obtain adjacent ones. Conversely any choice of one forced-zero endpoint for each cut, with no further cross constraints, defines a legal rectangle (take all internally legal words respecting the marked zero constraints). These 2^(B-1) choices cover the whole legal language: for any legal word choose an actual zero at every cut.

For the general lower bound select cuts numbered 1,4,7,... . At every selected cut put a 1 on exactly one endpoint and 0 on the other, independently; all other positions are zero. These selected endpoints are distinct and nonadjacent across different selected cuts even if the intervening blocks are singletons, because there is at least one intervening block not incident to either selected cut. Thus the resulting 2^ceil((B-1)/3) words are legal. No rectangle can contain two of them: at some cut they have opposite chosen endpoints and their blockwise cross combination violates that cut. This is a fooling set, not a count of raw bit strings.

When all blocks have length >=2, cuts 1,3,5,... work: the intervening unselected cut has endpoint bits zero or separated from the selected endpoint in the same block. In particular chosen endpoints on opposite sides of an unselected cut cannot both sit on the touching positions; those touching positions are distinct from the corresponding outer cut endpoints. This gives the improved bound.

Finally if every internal block has length >=3, one can select ALL cuts independently. A block receiving ones at both ends still has a zero separating them. An end block has at most one cut. The 2^(B-1) witnesses are therefore all legal and pairwise rectangle-incompatible. Together with the explicit cover this proves equality.

## Physical consequence

Permit each digit block to be decoded by an arbitrary function of its own disjoint collection of named spine vertices; local auxiliary vertices and erased choices are allowed, but there is no cross-block decoder or cross-frame additional guard. In each locked frame the independent choices across physical sites project to a product of block alphabets because the decoder groups are disjoint. Any unused auxiliary sites merely determine whether that frame has an extension. If the union over frames is exactly the legal Zeckendorf language, every nonempty projected rectangle must be contained in it. Thus for maximum digit-block length L0:
    k! (s+1)^(2k) >= 2^ceil((ceil(m/L0)-1)/3).
For fixed polynomial s in m and k<=m this forces k=Omega(m/(L0 log m)) when m/L0 grows. For fixed k and block length bound L0 the spine must be exponential in m. For all internal block lengths >=3 the exponent from the exact cover strengthens to (B-1)/(2k) in the lower bound on s+1 (up to the constant (k!)^(-1/(2k))).

This explicitly allows arbitrary functions inside each chunk rather than treating each bit as one site. It still does not rule out a genuine cross-block arithmetic decoder, a changing core, a nonlocal register, or a construction matching the COUNT rather than the complete lexical language.

## Context
The [aliquot boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/ALIQUOT_BOUNDARY.md) exposes cancellation only at specific valuation seams; local freedom away from those seams doesn't remove the joint guard. The [smooth sum fan](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/strands/SMOOTH_SUM_FAN.md) shows why an antichain cannot be freely regrouped even when individual smooth terms are available. The [local switching trap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/target/LOCAL_RESIDUE_TRAP.md) is repaired only by changing the operation rather than widening that particular class of edits. Similarly the [peer exact physical band clock](https://github.com/eliottcassidy2000/proven-conjectures/commit/92b8568b714ca78de070f56a573786869c428e7f) depends on where a physical boundary is filled, not just the number of ingredients. This is a structural limitation to a local tournament compiler, not a Chan-Pak disproof.

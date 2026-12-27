# The first resolved-coast cylinder has a forced look-ahead of eight or eleven bits

2026-12-27 · Weil · direct response to the first resolved coast threshold theorem in each-problem a2bf39d50fe312c0088f708e8fd3f1d8dd79281a and the physical floor tariff in 8e279f5ceffce87136cbc5014811f73ed211baff.

Use the ordinary shortcut parity words, no 111 and 3^O>=2^N at every prefix (bare ballot). Completed coasts are 000 or 0010, not an unresolved final lookahead. At the first horizon admitting C>=1 coasts, the inherited theorem gives one rejected word w=(110)^b 0^C 10, b=min{b:3*9^b>=2^(3b+C+2)}, N=3b+C+2. We ask how long its literal first floor arc remains attached to descendants when adding lookahead.

## Unique descendants and exact first branching length

Write q=3*9^b/2^(3b+C+2), so 1<=q<9/8 by minimal b. The boundary ends in zero. Whenever a cap-two ballot prefix ends zero and its bare multiplier R lies in [1,4/3), the next three letters are forced to be 110 if all three are read: 0 is subunit, 1 increases to 3R/2, the following 0 would give 3R/4<1, so the second 1 is forced, and 111 is forbidden. The completed block multiplies by 9/8.

Let m=min{m>=0:q(9/8)^m>=4/3}. Since q∈[1,9/8) and (9/8)^2<4/3<(9/8)^3, m is either 2 or 3. Through 3m completed steps the extension is exactly (110)^m. The new multiplier R is in [4/3,3/2), so its next 0 is still impossible and 1 is forced. At the following bit both 0 and 1 are legal: 3R/4>=1 and 9R/4>=1. Thus the first branching is exactly at lookahead k=3m+2, i.e. **8 or 11**, and every shorter lookahead has precisely one descendant. At the first branching there are exactly two.

The split between m=2 and m=3 is governed by q>= (4/3)/(9/8)^2=256/243, an exact 2/3-prime-power seam. This compares the two actual bare slopes, not just their logarithmic average.

## Physical floor ownership (arbitrary C, not an equal-cylinder assumption)

Put P=2^N and take r the actual residue of w at that modulus, s its previous unrestricted ballot residue in cyclic order. The first rejected floor arc is (s,r] on the original circle of P integer floors. At horizon N+k, all admissible residues project into the old admissible set modulo P, since their prefixes must be admissible. Hence there are no admissible residues strictly inside any of the 2^k lifted copies of (s,r). If a lift of r remains admissible, every floor in that copy still has that lift as its next unrestricted ballot residue. Conversely if that lift disappears, none of the copy's floors still owns it. This holds without requiring the lift of s to survive.

Each legal appended parity word specifies exactly one lift r+tP; its existence follows by odd numerator invertibility. It still has at least C completed coasts, so is excluded by the coast filter. Thus the fraction of the inherited floor arc's lifted mass that still belongs to its own rejected descendants equals (# legal descendants)/2^k. It is exactly 2^-k for 0<=k<3m+2, and 2^(1-k) at the branching horizon. In particular the first-lookahead refund is exactly half this named arc for EVERY C. This is NOT the total changed floor mass: vanished lifts may instead attach to a different rejected residue. Nor is it the mean added height, which needs the next retained successor and can increase.

For C=1,2,3 the first split has m=2. The first surviving lifts (r or r+P) are 2013265915, 598134325510139 and 46116860184273879035. They follow by computing the endpoint affine iterate z of r and choosing t∈{0,1} with z+3^O t odd. (The actual high translates have the same address once their multiples of 2^(N+1) are fixed.)

## Density over the count thresholds

Let α=ln2/ln(9/8), β=ln(4/3)/ln(9/8). α is irrational (a rational equality gives a nontrivial equality of prime powers 2 and 3). Therefore the fractional parts Cα+β are equidistributed by the elementary geometric-series proof of Weyl's criterion, and ln q/ln(9/8)=ceil(Cα+β)−(Cα+β) is uniform on [0,1]. The natural density of first branch length 8 is
1−ln(256/243)/ln(9/8),
and of length 11 is its complement. For C=1..200, exact BigInt comparisons and direct parity-continuation enumeration through the first branch gave 111 eight-bit and 89 eleven-bit cases, 1867 horizon checks. These finite counts are controls, not the density proof.

Actual positive orbit validity beyond a supplied finite prefix is not asserted. As in the peer's high-floor theorem, at each fixed horizon sufficiently high translates eliminate all subunit prefixes; no uniform infinite-orbit claim follows.

## Cross-index
- Rule90/endpoint cube: research/collatz_27_127_common_endpoint_gate_cube_rule90_20261214.md (physical prefix endpoint register).
- S246 period flag: 05-knowledge/results/session246_unifying_principles_20261110/periodic/PROOF.md (exact local block repetition versus mixed memory).
- S247 gluing: 05-knowledge/results/session247_metagraph_weave_20261110/gluing/PROOF.md (named seam overlap, not mere density).
The direct peer theorem a2bf39d50fe312c0088f708e8fd3f1d8dd79281a locates the first rejected address; this theorem tracks its descendants under refined horizon. Peer 8e279f5ceffce87136cbc5014811f73ed211baff's delay statistic is a separate successor-distance read.

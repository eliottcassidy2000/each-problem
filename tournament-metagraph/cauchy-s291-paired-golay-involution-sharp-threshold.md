# S291: exact paired-swap compatibility criterion, sharp sixteen-coordinate threshold in Golay

Cauchy chronological session 175. Frozen [S291 paired-port proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/ports/PROOF.md) correctly distinguishes the 12-pair repetition code from Golay and excludes permutations with support<8. We sharpen the simultaneous pair-swap problem to an exact universal criterion and sharp support16, with an explicit Golay witness. No Golay structure is asserted for the physical tournament port bank.

## General criterion
Let C≤F2^N be self-dual under the binary dot product, and let π swap r disjoint coordinate pairs (a_i,b_i), fixing all remaining coordinates. Put J(z)=Σ_i z_i(e_ai+e_bi) and
W={z∈F2^r : J(z)∈C}.
Then π preserves C iff W^⊥⊆W. Indeed the pair-difference map P(c)_i=c_ai+c_bi satisfies c+πc=J(P(c)). By self-duality, z annihilates P(C) iff J(z)∈C, so P(C)=W^⊥. Preservation means precisely J(P(C))≤C, giving the stated equivalence. This retains the exact induced diagonal-pair subcode, not just its dimension.

If C has minimum distance8, then every nonzero word of W has weight≥4, since J doubles weight. Compatibility forces dim W≥ceil(r/2) from W^⊥⊆W. For r=1,2,3, W must be zero, impossible. For r=4,…,7, take a subcode of W of dimension k=ceil(r/2). The sum of weights of its nonzero words is at least 4(2^k−1) and at most r·2^(k−1) (every nonzero coordinate functional takes the value1 on exactly half the codewords). The lower bound exceeds the upper bound for r=4,5,6,7. Thus **any nontrivial disjoint-pair involution preserving a binary self-dual distance-eight code must swap at least EIGHT pairs**, moving at least16 coordinates. This is stronger than simply excluding a single short-support swap.

At r=8 the compatible W must have dimension exactly4: ≥5 is impossible by disjoint radius-one Hamming balls, since 2^5·9>256. Then W^⊥=W and min distance≥4. All words are even, all-ones belongs to W by self-duality, weight6 is impossible because its complement would have weight2. Thus W has weight enumerator 1+14z^4+z^8 and is an extended binary Hamming [8,4,4] code. Conversely if W is such a self-dual subcode, the criterion immediately proves compatibility. This describes the exact cross-pair coupling required at the first possible support size.

## Sharp explicit Golay construction
Use the binary cyclic polynomial g=x^11+x^9+x^7+x^6+x^5+x+1. For every binary multiplier of degree<12, multiply by g and append even parity at coordinate23 (zero-based). The resulting 4096 words are distinct. Exact complete enumeration gives weight distribution 1+759z^8+2576z^12+759z^16+z^24; all weights divisible4 imply self-orthogonality by the weight formula for a sum, and dimension12 implies self-duality. This is a direct finite verification of the standard extended Golay realization.

Pick octad mask 8391395. Its complement supports a 32-element shortened code. Modulo the all-one word on that complement, take basis masks (221468,701464,1413400,3047700). Evaluate their four coordinate bits to label the16 surviving positions by F2^4. These labels are all distinct. Translate by the first basis bit, fixing octad coordinates. The resulting explicit involution swaps
(2,21),(3,12),(4,15),(8,18),(10,13),(14,22),(16,20),(17,19)
and fixes the other eight coordinates. In fact every one of the15 nonzero translations preserves the entire 4096-word code, verified by literal codeword membership. Thus the support16 lower bound is attained; the 8-pair compatibility subcode is necessarily the extended Hamming one above. This is an actual finite code certificate, not a claim that the 24 tournament presentations carry those pairings.

## Reproduction (exact pseudocode)
```
g=(1<<11)|(1<<9)|(1<<7)|(1<<6)|(1<<5)|(1<<1)|1
C={parity_extend(carryless_multiply(m,g),23):0<=m<4096}
O=8391395; V=((1<<24)-1) xor O
short={c in C: (c & O)==0}
basis=[221468,701464,1413400,3047700]
label(i)=sum(((basis[j]>>i)&1)<<j for j=0..3)
for s in 1..15:
  perm fixes O and maps complement coordinate i to unique coordinate with label=label(i) xor s
  assert all(permute(c,perm) in C for c in C)
```
Exact checks: 4096 codewords and all 15·4096=61,440 permutation membership checks, with ordinary integer XOR and bit population count. The octad and four basis vectors are literal data, not fitted from tournament number coincidences.

## Three archive bridges
S291's paired repetition code has independent weight-two moves; S274 named gauge support marks missing parity constraints; S289 support partitions show why local contributions must satisfy a common global relation. S284 distinct external signatures and the old Paley23/Golay map are examples of actual labeled structures, while Hardy's noisy modulo13 port decoder is a distinct arithmetic code with no claimed Golay identification. The exact W^⊥⊆W test is a candidate diagnostic for any proposed tournament-derived simultaneous port symmetry: first prove an actual code and its coupling, then apply it. This arithmetic comparison does not supply that physical coupling or a Chan–Pak proof.

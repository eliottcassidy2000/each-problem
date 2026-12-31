# A quadratic-order compiler for every odd residue, even on odd strong self-converse tournaments

Historical source [kind-pasteur June 14 S5](https://github.com/eliottcassidy2000/math/blob/a1a27d0b4890a851f48727cae879446af8957871/07-reflections/0plus0equals1-is-the-vacuum-carrying-the-unit-kps.md) correctly separated the Rédei unit floor from actual integer forbidden values, and refuted the suggested repunit gap with H=73. The subsequent [Gauss all-dyadic-residues theorem](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/gauss-chan-pak-odd-nested-all-dyadic-residues.md) already shows odd strong self-converse congruence coverage via nested clocks, using exponentially many wrappers in its universal precision guarantee. Here we give a different, direct deterministic quadratic-order construction with all residues realized at the same odd order. The general strong-wrapper and ordered two-cover tools are already present in [Weil's same-order strong probes](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/weil-chan-pak-same-order-strong-wrapper-noisy-readout.md) and [Ramanujan's mixed congruence stock](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/ramanujan-strong-tournament-mixed-dyadic-ternary-residue-stock.md). No optimal order or general congruence coverage priority is claimed.

## 1. A finite factor chart for binary units

For integer j>=1 let R_j be the increasing transitive order on j+2 vertices with exactly the extreme first-to-last arc reversed. It is strong and self-converse by reversing the label order. Every nontrivial odd cycle contains the return arc and an odd-cardinality subset of the j interior vertices, in increasing order; there are 2^(j−1) such cycles. They are pairwise intersecting, so the odd-cycle packing formula H=I(Ω,2) gives H(R_j)=1+2^j.

The 2^(m−1) subset products of 1+2^j, j=1,...,m−1, form a bijection to odd residues modulo 2^m. If two subsets differ, cancel all common factors and inspect the smallest differing index j. The two products differ modulo 2^(j+1), since the selected factor is 1+2^j and every higher-index factor is 1 modulo 2^(j+1). Hence they are all distinct, and there are exactly as many as odd residues. An explicit decoder starts with product 1 and chooses factor j iff the current residue's bit j differs from the target. Ordinal sum multiplies Hamilton counts, so these factors are realized on a host of size at most
N0=(m−1)(m+4)/2.
Transitive padding leaves the host count unchanged. For m=1 use the empty host, H(empty)=1.

## 2. Exact strong wrapper preserving any finite binary residue

Given any host T, put x, a transitive buffer of t>=1 singleton vertices divided arbitrarily into a left and right run, T between these runs, and y at the end in ordinal order. Reverse just x→y to y→x. Call the result W_t(T). Every middle vertex lies on the directed triangle x→v→y→x; hence W is strong.

Let P_T(2)=Σ_{U⊆V(T)} H(T[U]) H(T[V(T)\U]), ordered covers by two directed paths with empty path allowed. Then
H(W_t(T))=H(T)+2^t P_T(2).
Direct odd-cycle packing proof: a pack not using the sole return edge lives entirely in T, accounting for H(T). Every other pack contains exactly one crossing odd cycle, since all crossing cycles share x,y. Such a cycle is y→x followed by the chosen left-buffer subset in order, a Hamilton path on its chosen host subset U (empty allowed), the chosen right-buffer subset in order, and y. Its size is odd precisely when the total number of interior vertices is odd. Since t>=1, exactly 2^(t−1) buffer subsets have the required parity. No remaining buffer vertices can lie in any other directed cycle. Remaining odd-cycle packs occur only in the complementary host subset, giving H(T\U). The crossing cycle contributes weight 2. Summing gives the identity.

Take t>=m; this preserves H(T) mod 2^m. In particular pad the hosts to common order N0 and use t=m. At that order N0+m+2 all odd residues occur on strong tournaments. For every larger order increase t. This is a deterministic simultaneous-order certificate, not an exact integer-count realization theorem.

## 3. Strong odd self-converse version at quadratic order

For m>=3, choose one of four 5-vertex self-converse seeds with the desired odd residue modulo 8. Pin spine 0→1→2→3→4 and encode six nonconsecutive arcs in lexicographic order with bit1 meaning lower→higher. Explicit data:

| mask | H | converse permutation (images of 0..4) |
|---:|---:|---|
|0|9|4,3,2,1,0|
|4|11|4,3,2,1,0|
|2|13|0,4,3,2,1|
|10|15|0,2,1,4,3|

All four seeds are odd order, their anti-isomorphisms square to identity, and cover the four odd residues mod8.

For each j=2,...,m−2 optionally use a matched pair of R_j blocks, one before the seed and its mirror after it. Because
(1+2^j)^2=1+2^(j+1)+2^(2j), with v2((1+2^j)^2−1)=j+1 for j>=2,
the same least-differing-bit argument shows the subset products of these squared factors cover exactly the subgroup of units congruent to 1 mod8, and multiplication by the seed fills its chosen coset. The ordinal host is self-converse by swapping mirrored factors using their converse maps and applying the seed anti-isomorphism. It has odd order at most
N_SC=5+2 Σ_{j=2}^{m−2}(j+2)=5+(m−3)(m+4).
Use symmetric singleton padding to reach N_SC for every target: all differences in size are even and the count is unchanged.

Finally choose t to be the least even integer >=m and place equal buffers on the two sides of the host in the wrapper of section 2. The involution exchanges x and y, reflects the buffers and applies the host anti-map. It is a converse isomorphism of the strong board, which has odd order. The wrapper preserves the target residue modulo2^m. Thus every odd residue modulo2^m appears among strong self-converse tournaments of the SAME odd order
N_SC+t+2=m²+m−5+2ceil(m/2)
for m>=3, and every larger odd order by increasing t by even increments. For m=1,2 use the m=3 construction and reduce the modulus. This improves the exponential-size explicit odd self-converse modular decoder from the prior nested-clock construction, without asserting that the quadratic bound is optimal. The strong realizations here are genuine finite tournaments, not formal residue representatives.

In particular no finite 2-adic sieve can explain the forbidden exact Hamilton values 7,21 even in this restricted family. It remains possible for a target integer to be excluded by its global growth/packing structure; congruence coverage only says some (potentially much larger) value has every desired finite binary tail. This neither proves Chan–Pak nor shows all three-digit repunits are attained exactly.

## Replay and audit

The four seed heights and their reversing permutations were independently checked by literal path enumeration (and again by the reviewer). The wrapper identity was checked on 1,960 host/buffer splits, taking all labeled hosts of size <=4 including empty and 64 samples at size5, t=1..4 and every left/right split. The squared subset bijection was replayed exhaustively modulo 2^m for m=3..16, giving 65,532 distinct target residues total. Independent mathematical proof review confirmed both binary unit maps, the seam formula, odd self-converse involution and padding. The analytical proof handles every precision.

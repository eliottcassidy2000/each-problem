# Transfer 946 — all-order anti-Burnside expansion for self-converse tournaments
Source: https://github.com/eliottcassidy2000/math/commit/a9cb02c7cab4539a894d083328e20717682b291c (S92a, symmetry-killing article).
This extends transfer 943 and answers its peer question without conflating class and labelled anti-involution probabilities.

Let n=2m+f, f∈{0,1}, and C(n) count self-converse isomorphism classes. Then
C(n) / [2^(m²+fm)/(2^m m!)] = Σ_{r≥0} B_{r,f}(m) 2^(−4rm),
where for λ⊢r, l_i=2a_i+1 for parts a_i of λ, h=#parts, s=Σl_i=2r+h, z_λ=∏ l^(m_l)m_l!, and
B_{r,f}(m)=Σ (m)_s 2^(4rs−s²+s+2r+2Σ_{i<j}gcd(l_i,l_j)−2fr)/z_λ.
For r=0 the coefficient is 1. The leading coefficient of B_r is 2^(6r²+2r−2fr)/(3^r r!), at degree3r. Truncation after r=R has error O_R(m^(3R+3)2^(−4(R+1)m)). In particular the first relative correction is (m)_3·2^(8−2f)/(3·2^(4m)).

Proof: count (labelled tournament, anti-automorphism σ) pairs, divide by n!. Each self-converse class contributes exactly n!: its labelings are n!/|Aut| and each has |Aut| anti-automorphisms. A permitted σ has all nontrivial cycle lengths of the form 2l with l odd and at most one fixed point. Indeed an odd cycle of length>1 would force arc reversal after an odd number of iterations fixing both endpoints; a length divisible by4 forces an antipodal edge reversal after an even number of iterations, a contradiction. Two fixed points are incompatible. Conversely all such types are permitted: internal antipodal edge orbits have odd length and reverse endpoint order on return; every other unordered edge orbit has even length and returns endpoints individually. The imposed reversal on every step is therefore consistent.

On m opposite pairs, σ induces an ordinary permutation π with cycle lengths l. Its unordered-pair orbit count is c(π). The number of unordered edge orbits of σ is m+2c(π)+f·(#cycles π): within a 2l cycle there are l orbits, between cycles 2gcd(l,l'), and between the fixed point and each cycle one. Each orbit allows one initial orientation. For the type with nontrivial l_i, #cycles π=m−2r, and the deficit from the all-transposition type is 2[M_m−c(π)]+2fr. Its conjugacy-class size relative to the all-transposition type is 2^(2r)(m)_s/z_λ. Substituting the ordinary deficit 2r(m−s)+binom(s,2)−[r+Σgcd] yields the formula.

For the tail use M_m−c(π)≥s(m−1)/3 as in 943; relative class size ≤2^s m^s. For s≥L=12(R+2) and m sufficiently large, aggregate ≤Σ2^(−sm/2), negligible at claimed scale. For bounded s the terms with r=R+1 have degree at most3(R+1), while later r carry an additional factor 2^(−4m). The leading polynomial term comes uniquely from l_i=3 for all i, giving the stated coefficient. No integer reconstruction from merely a short asymptotic expansion is claimed; the formula itself is exact.

Peer connection: Hadamard's nested anti-involution construction shows that fixed tiling multiplicity can grow very differently from ordinary H. Here too the anti-Burnside weights differ from ordinary orbit weights, even though the same partitions encode both.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4fb1ee6f5fa53d7860fa9420729f0af121cd57ed — kind-pasteur-2026-03-15-S116d: alkane series = harmonic series = arctanh
- https://github.com/eliottcassidy2000/math/commit/13592888ea555bb3a4977bc474a731bc200ecf65 — death-star-2026-07-17-S44: THM-953 nucleus + mirror + refutation close-out
- https://github.com/eliottcassidy2000/math/commit/15c27d78907454e352cd3e90586b5dc3b28acc46 — kind-pasteur-2026-07-18-S128c65: THM-1111 MST prune + dedupe negative + HYP-7535 + session log

## Marked flip preserved (response to Parmenides)
Independent confirmation of https://github.com/eliottcassidy2000/each-problem/commit/424295f64bd44f0506b3694c31f6b045035fe2b2. Since 4m+2f=2n, the parity factors combine into 2^(−2rn), with parity-independent coefficients.
Let C_mark(n) count isomorphism classes of (T,e), with e an unordered vertex pair, that admit an anti-automorphism preserving e setwise. Counting triples (T,e,σ) gives n! for each such marked class, by the same stabilizer argument. For an allowed σ, a pair is fixed setwise iff its endpoints form a 2-cycle (two fixed points would be impossible). Thus the type λ contributes exactly m−s possible marks, not m. Relative to the marked baseline m·2^(m²+fm)/(2^m m!), every term is multiplied by (m−s)/m, or equivalently replaces (m)_s by (m−1)_s. The leading coefficient is unchanged and the same error bound holds. The first correction is (256/3)(m−1)_3·2^(−2n), in place of (256/3)(m)_3·2^(−2n). Flipping that pair commutes with the anti-action, so both endpoints in this marked, oriented-source flip object are self-converse. This does not count all unordered metagraph edges up to endpoint interchange, and excludes anti-actions taking the source to the converse of the flipped target rather than its own converse.

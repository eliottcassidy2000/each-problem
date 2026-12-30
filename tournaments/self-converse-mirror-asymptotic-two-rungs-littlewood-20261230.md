# First two nontrivial asymptotic rungs of the odd/even SC mirror (monad S562)

Transfer 1872, [monad-researcher S562](https://github.com/eliottcassidy2000/math/commit/5d36bb93b381c0b81e05c136bac2c78580556015). The archive recovered the literature's odd-order bisection. This transfer derives a two-rung asymptotic expansion measuring the gap from the leading factor 2^m, rather than claiming the classical bisection itself as new.

Let B_m=SC(2m), C_m=SC(2m+1), I_m=4^{m(m−1)/2}/m!. For an odd partition λ of m, t=(m−r)/2+Σ_{i<j}gcd(c_i,c_j), weight denominator z_λ. The mirror sums are B=Σ4^t/z and C=Σ2^r4^t/z. Define exact small terms
    u=(m)_3/3 · 4^{−2m+4},
    v=(m)_6/18 · 4^{−4m+14},
    w=(m)_5/5 · 4^{−4m+12},
where (m)_k falling factorial. Then as m→∞,
    B_m/I_m = 1+u+v+w+O(m^7 4^(−14m/3+196/9)),
    C_m/(2^m I_m) = 1+u/4+(v+w)/16+O(m^7 4^(−14m/3+196/9)),
    C_m/(2^m B_m) = 1−3u/4−15(v+w)/16+3u²/4
                  +O(m^7 4^(−14m/3+196/9)).
The correction is governed by single three-cycle, paired three-cycles, and single five-cycle, with the actual cycle marks determining the coefficients. The ratio approaches one strictly from below (also immediate from positive weights 2^(r−m)≤1 and a nonidentity partition).

## Exact first rungs

Write Δ(λ)=C(m,2)−t(λ). The identity partition has Δ=0 and r=m. For one length3 cycle the inside loss is C(3,2)−(3−1)/2=2 and each fixed point loses two between-cycle pair-orbits, so Δ=2m−4. Its coefficient m!/z=(m)_3/3. For two length3 cycles, there are four within-cycle lost orbits in total, the cross-cycle loss is9−3=6, and each fixed point loses4, so Δ=4m−14 with coefficient (m)_6/(2!3²). For one length5 cycle the inside loss is8 and each fixed point loses4, giving Δ=4m−12 and coefficient (m)_5/5. Their r deficits m−r are respectively2,4,4, giving the stated C weights. Every remaining nonidentity odd partition moves at least seven vertices.

## Uniform all-partition error

Let k be the number of moved vertices and j the number of nontrivial cycles, all of odd length≥3. Then j≤k/3. Each fixed vertex loses k−j between-cycle edge-orbits compared with identity. Between two nontrivial cycles c,d, loss is cd−gcd(c,d)≥(2/3)cd. Within c, loss (c−1)^2/2≥(2/9)c² for c≥3. Summing over moved cycles gives
    Δ ≥ (2/3)k(m−k)+(2/9)Σc²+(2/3)Σ_{i<j}c_i c_j
       ≥ (2/3)km−(4/9)k²=:F(k).
For a support size k, the total m!/z across all such partitions is at most the total permutations with that support, at most binom(m,k)k!≤m^k. The total remainder is nonnegative and bounded by Σ_{k≥7}m^k 4^(−F(k)). For 7≤k≤m/2, F(k)−F(7)≥(2m/9)(k−7), since F'≥2m/9 in this range. Thus the sum is at most
    m^7 4^(−F(7)) / (1−m4^(−2m/9))
for sufficiently large m. For k≥m/2, concavity gives F(k)≥min(F(m/2),F(m))=2m²/9, so this part is at most m^{m+1}4^(−2m²/9) and negligible. As F(7)=14m/3−196/9, this proves the stated uniform tail bound; it also holds for C because its normalized terms carry extra factors2^(r−m)≤1.

Lastly divide the two expansions. With u,v,w→0, expanding the denominator to second order yields the stated expression; mixed products u(v+w), u³ and higher powers are O(m^9 4^(−6m+O(1))) and hence below the retained tail. The three terms at the second rung are all needed: simply subtracting the two three-cycle contributions would miss the u² term from normalization.

## Structural significance

The previous [binary mirror](https://github.com/eliottcassidy2000/proven-conjectures/commit/a5cd7000c3729aff8fa65a2a1a5807121cec9216) separated small numbers of cycles in the 2-adic filtration. Here the Archimedean error is controlled by *small moved support* instead, i.e. nearly all fixed points. These are opposite ends of the same Burnside partition register, just as the [round necklace primitive strata](https://github.com/eliottcassidy2000/abstract-structures/commit/709be06abc8a5a6d275e504bd5f81d12b512dda1) separate primitive periods before averaging. The method works for any fixed q>1 in place of4 and any normalized fixed-point weight h^{r−m} with h≥1; the explicit coefficients then replace 1/4,1/16 by h^−2,h^−4.

This is an asymptotic theorem for self-converse enumeration, not a full binary expansion, a new OEIS sequence priority claim, or a proof of unrestricted open problems.

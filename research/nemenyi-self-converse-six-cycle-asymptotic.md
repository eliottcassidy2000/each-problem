# Self-converse tournament count: exact first correction to the anti-involution sector

Archive S90da: https://github.com/eliottcassidy2000/math/commit/c6f262541fa6ccfe8df811c1056952b32fc6bd76. Let s_n count unlabeled self-converse tournaments; write n=2m+ε with ε∈{0,1}. Then

s_n = 2^(m²+εm)/(2^m m!) · [1+(4/3)(m)_3 2^(-4m+6−2ε) + O(m^6 2^(-8m))].

This is a signed Burnside asymptotic, rather than an inference from the n=3,4,5 census.

Sum over permutations α that reverse every arc of a named tournament. Every self-converse isomorphism class contributes n! pairs (T,α): its labeled copies n!/|Aut T| each have exactly |Aut T| anti-isomorphisms. Hence divide by n!. An odd permutation cycle of length≥3 is impossible because its adjacent arc returns after an odd power without swapping endpoints. Two fixed points are impossible, and an even cycle of length 2d is admissible only for odd d: opposite endpoints swap after d powers, requiring odd d. Conversely these conditions are sufficient: on each unordered pair orbit, a return either fixes endpoints after an even number of moves or swaps them after an odd number. Consequently α consists of ε fixed points and even cycles 2d_i with d_i odd and Σd_i=m.

There are d_i free orientation choices in exponent on each internal cycle (one bit per cyclic distance), 2 gcd(d_i,d_j) on each pair of cycles, and ε per even cycle meeting the single fixed point. Therefore the exact sum over odd partitions λ of m is
s_n= Σ_λ 2^(m+2Σ_{i<j}gcd(d_i,d_j)+εk) / ∏_{d odd}(2d)^{a_d}a_d!,
where k is the number of parts and a_d their multiplicities.

The all-one partition contributes the leading displayed term. The partition with one 3 and m−3 ones loses exactly 4m−6+2ε in exponent, and its denominator ratio is 2^3(m)_3/6, producing the first correction. To bound the rest, define δ=m−k (even), t=#nonunit parts, s=sum nonunit parts; s=δ+t≤3δ/2. Using gcd(x,y)≤(x+y)/2, the exponent loss from the leading contribution is at least (2m−s)δ+εδ, and also at least mδ+εδ. For a single partition the denominator ratio is ≤(2m)^s; the number of nonunit patterns with a given s is ≤2^s. For δ=4 this gives O(m^6 2^(-8m+24)), hence the stated O(m^6 2^(-8m)). For 6≤δ≤m/4 use loss≥(13/8)mδ: the resulting geometric bound after the (4m)^(3δ/2) factor is o(m^6 2^(-8m)). For δ>m/4 loss≥m²/4 and the total ratios are bounded by 2^m·2^m m!, negligible as well. All exponents refer to free orientation bits, not independent named tournament score data.

The next-order sector is thus literally one six-cycle in an anti-isomorphism, rather than a pair of unrelated transpositions. In the archive's 3→5 symmetry story the self-converse small-order abundance is a finite effect; the exact signed Burnside deck reveals the asymptotic scale independently from ordinary tournament counting.

# First anti-Burnside correction to self-converse tournament counts

Transfer 1089, [S20ci](https://github.com/eliottcassidy2000/math/commit/e895e97296c2ec0b3a348ae66c09b3423f83197a). The archive integrates the exact anti-Burnside sequence and correctly gives 88 SC classes at order seven. Its central-binomial width prediction is superseded by transfer 1088. The blue fraction is not a random independent endpoint model. This note extracts the first correction to the leading anti-Burnside term.

Put n=2m+e, e=0 or 1, and S_n equal to the number of self-converse isomorphism classes. Then as m grows
`
S_n = [2^(m²+em)/(2^m m!)] *
      [1+(4/3)(m)_3 2^(-4m+6-2e) + O(m^6 2^(-8m))].
`
Here (m)_3=m(m-1)(m-2); the displayed correction is exactly the contribution of one length-six anti-permutation cycle.

## Exact counting and sign
For a permutation sigma, the orientations fixed by sigma composed with converse exist iff every unordered-pair orbit has induced endpoint flip sign equal to (-1)^(orbit length). A vertex cycle of odd length >=3 violates this on its cyclic-neighbor pairs; an even cycle of length 2k violates it on its antipodal pairs unless k is odd. Two fixed vertices also violate it. Conversely these conditions are sufficient: pairs within an even 2k-cycle have k orbits, one antipodal with negative sign and odd length k, the others positive of even length 2k; pairs between two distinct even cycles have even orbit lengths and positive sign. Pairs involving the isolated fixed vertex also have even lengths. So anti-permutation types correspond to partitions lambda of m into odd positive parts with e fixed vertices. For such lambda the number of free orientation bits is
`
F(lambda)=m+2 sum_{i<j} gcd(lambda_i,lambda_j)+e length(lambda).
`
Twisted Burnside counts SC classes by summing fixed boards divided by n!: each SC orbit contributes exactly n! pairs (board, reversing permutation), since reversing permutations form an automorphism coset. Thus
`
S_n = sum_lambda 2^F(lambda) / product_{k odd} ((2k)^a_k a_k!).
`
The baseline all ones is the claimed prefactor. One part 3 and m-3 parts 1 loses 4m-6+2e independent bits and its conjugacy class size ratio to the baseline is (4/3)(m)_3.

## Uniform tail bound
For a nonbaseline partition let s be the total size of the parts >=3, r their count, and d=s-r. Then d is even, s<=3d/2. The loss L=m²+em-F is
`
L = 2d(m-s)+ [s² - s - 2 sum_{i<j, parts>=3} gcd(lambda_i,lambda_j)] + ed.
`
The bracket is nonnegative and >=(2/3)s²-s: each gcd of two nonunit parts is <=lambda_i lambda_j/3. The ratio of the conjugacy-class multiplier to the baseline is at most (2m)^s (drop the nonunit denominator). There are at most 2^s choices of nonunit partitions. For d=4, only partitions of the nonunit bank (5) and (3,3) occur, giving respectively bit losses 8m-20+4e and 8m-24+4e, and ratio O(m^5) and O(m^6). For 6<=d<=m/12, 2d(m-s)>=7dm/4, while the sum of all such multipliers for fixed d is <=(3d/2+1)(4m)^(3d/2). For large m this is at most 2^(dm/4), hence the total relative terms in this interval are bounded by sum_{d>=6 even} 2^(-3dm/2)=O(2^(-9m)). For d>m/12, the bracket alone is Omega(m²) since s>=d, and all multipliers together are at most 2^m(2m)^m times a polynomial factor, negligible. This proves the uniform remainder.

The correction concerns **class enumeration**, not the probability of simultaneous reversing involution marks (those overlaps are counted by the [ring law](https://github.com/eliottcassidy2000/each-problem/commit/f41b360968af6f7c31a52959b56f0f883178c467)). Compare also the [graph/tournament quotient correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798520669830619); here the first noninvolutory anti mark is length six, unlike the first ordinary nontrivial automorphism mark of length three.

Archive lenses: [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [ramified peel](https://github.com/eliottcassidy2000/math/commit/71cdef73700551ba8122594f686ffe342952f002), [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47). Keeping the signed pair orbit rather than just the number of moved vertices is essential.

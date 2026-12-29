# S20br: graded signed Burnside expansion through two moved-pair defects

Source [S20br court-case resolution](https://github.com/eliottcassidy2000/math/commit/d76cbb5789ea223d2b6ac61e33da4916562fe8bf), transfer 1070. Final formula in the source is correct (even cycles contribute zero); its earlier comment/print that only length-two cycles cause zero is not, e.g. the opposite vertices of a length-four cycle are swapped. Transfer 1069 gives exact replay. Here extend Nemenyi's [graded first correction](https://github.com/eliottcassidy2000/each-problem/commit/cb568e1908f17ca4b366d038234a174e6fc2bea7) through the next complete support layer.

Let N=binom(n,2), W_n(z)=sum_k d_k z^k where d_k is dimension of the S_n invariant degree-k Walsh space on signed tournament arc coordinates. A permutation acts on Walsh monomials by signed permutation. For each unordered-pair orbit O of length L with sign s upon returning to the canonical orientation, trace polynomial has factor (1+s z^L): an invariant monomial subset must contain all or none of this orbit. Therefore exactly
W_n(z)=1/n! sum_sigma product_O (1+s_O z^L_O).
The individual trace may have negative coefficients, but W_n has nonnegative integer coefficients. W_n(1)=A000568(n), and W_n(-1)=number of self-converse iso classes, since arc reversal multiplies grade k by (-1)^k and permutes the isomorphism-class basis on invariant functions.

## Second correction

Define
P1=(1+z)^N,
P2=(1-z)(1+z²)^(n-2)(1+z)^binom(n-2,2),
P3=(1+z³)^(n-2)(1+z)^binom(n-3,2),
P22=(1-z)²(1+z²)^(2n-6)(1+z)^binom(n-4,2).
Then for n growing
n! W_n(z)=P1+binom(n,2)P2+2 binom(n,3)P3+3 binom(n,4)P22+E_n(z),
where the coefficient l1 error is O(2^N n^6 2^(-3n)).

P2 is the transposition: one negative antipodal fixed pair, n-2 ordinary two-orbits to external vertices. A 3-cycle has one ordinary 3-orbit inside, n-3 to external vertices. Two disjoint transpositions have two negative fixed pairs, two ordinary 2-orbits between pairs, 2(n-4) ordinary 2-orbits to external vertices. The remaining pairs are fixed with positive sign. Counts are binom(n,2), 2 binom(n,3), and 3 binom(n,4). Their ungraded orbit losses are n-2, 2n-4 and 2n-6 respectively.

Proof of the uniform tail. For any sigma with s moved vertices and c nontrivial cycles, loss in unordered pair-orbit count from pairs between moved and fixed vertices alone is (s-c)(n-s). For support4 not in the displayed bank one has a 4-cycle, s-c=3; support5,6 also has s-c>=3. Each such support class has <=n^s permutations; all these omitted terms therefore total O(2^N n^6 2^(-3n)). For supports 7..13, s-c>=4, and the finite set of support sizes gives O(2^N n^13 2^(-4n)), smaller. For s>=14 use the fact that among pairs having a moved endpoint, at most s/2 are fixed (the internal transposition pairs); all remaining orbits have length at least2. Loss is at least [N-binom(n-s,2)-s/2]/2=s(2n-s-2)/4>=s(n-2)/4. The coefficient l1 norm of each orbit product is <=2^(#orbits). Summing at most n^s permutations of each support size gives a geometric tail ratio n 2^(-(n-2)/4), and tail O(2^N n^14 2^(-7n/2)), also smaller. This proves the claimed bound without combining positive and negative coefficients.

At z=1 both P2 and P22 vanish, whereas the 3-cycle correction is positive. This demonstrates why the ungraded odd-part filter is not a statement on individual Walsh grades. At z=-1 the displayed terms all vanish for n>=6, so the coefficient-l1 error bound alone is not a relative estimate for self-converse counts (use the different anti-type expansion [S20bp](https://github.com/eliottcassidy2000/each-problem/commit/eccf0183d595eb599fb773aace3446990a0ab989)). Likewise Lagrange's mixed graph/tournament fixed cube quotient has a different marked count, not this graded multiplicity.

Three archive lenses: [odd-part shortcut](https://github.com/eliottcassidy2000/math/commit/f206e9290ac67704d0fb83deb95a2a4865a6dd0d), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The explicit correction separates support from signed energy just as [Weil's marked triangle wrapper](https://github.com/eliottcassidy2000/each-problem/commit/ed8f85eb2d726f29b20f9b8e6f6857fccdce5f64) separates finite modular recurrence from all-height selection. No numerical identity or unproved conjecture claimed. Hardy's new Pell family and the four-prime unit-pair theorem are separate exact arithmetic tracks; the signed graded expansion cannot certify their global arithmetic conclusions.

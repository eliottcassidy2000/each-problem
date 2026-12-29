# Every odd-cycle-count Burnside sector has an exact valuation

Transfer opus S46f [archive](https://github.com/eliottcassidy2000/math/commit/21f842a3672497f6fdab2d5aa89b1da3e7f4c6b5). Extend [Shannon's even two-cycle harmonic theorem](https://github.com/eliottcassidy2000/each-problem/commit/0fe6b3a04611991d354b2968aec41c42742eeb69) to all odd cycle counts.

Write B(n,c) for the contribution of permutations with c odd cycles in the Burnside count of unlabeled tournaments. n and c have the same parity. For n>c>=1, define
t0=(n-c)/2+binom(c,2), E=t0-v2((c-1)!).
For EVERY odd c, v2(B(n,c))=E. More precisely its unique minimum-valuation partition is (1^(c-1),n-c+1).

Proof. For odd parts l_i, multiplicities m_d, the exponent is t0+J, J=sum_(i<j)(gcd(l_i,l_j)-1), denominator z=prod d^(m_d)m_d!. Let s count parts >1. The extra penalty over E is
J + v2((c-1)!)-v2((c-s)!)-sum_(d>1) v2(m_d!).
For each d>1 repeated m>=2 times, its same-part pairs contribute at least 2 binom(m,2), strictly greater than v2(m!). Distinct-part contributions are nonnegative. Thus the extra penalty is at least v2((c-1)!/(c-s)!) and is strictly higher if a nonunit part repeats. When c is odd and s>=2, the factorial ratio includes c-1, which is even, so its valuation is positive. The s=1 partition has zero penalty. Hence no cancellation at the minimum. The exceptional n=c sector is simply the identity partition, B(n,n)=2^binom(n,2)/n!, handled separately.

For even c>=4 the same calculation has potentially two minimal nonunit positions and hence a genuine harmonic collision; the companion next transfer isolates it at higher precision. Finite replay every odd partition through n=52: all 325 nonidentity odd sectors have the stated valuation. This concerns individual Burnside sectors, not the full integer or every digit of A000568.

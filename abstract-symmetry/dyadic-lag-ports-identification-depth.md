# Exact all-order lag-mark identifiability on dyadic cyclic clocks

2026-12-29. Extend [Gauss's octal lag-1/lag-3 obstruction](https://github.com/eliottcassidy2000/each-problem/commit/86b1e1a934a988331f444ca841a5104af0e26794) and the [cyclic double-cover obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4d16ed753eb68157f09ce550aaeeb8740a9976a0). Mathematical reciprocal interactions only.

Let N=2^k, k≥3, T be the shift, C=T+T^(-1), J=T^(N/2). Consider K(a,b)=aC+bCJ with a,b distinct real numbers. The second unsigned lag is N/2−1 or equivalently N/2+1. Multiplication by 1+N/2 is an involution swapping the lags and fixing every even site, as well as the root and antipode. It is the unique nontrivial reciprocal-lag swap obtainable by multiplying by an odd unit and requiring its square to preserve unsigned lag 1: an odd square is never −1 mod 8, and the four roots of x²=1 mod 2^k are ±1, ±(1+N/2). Thus the eight-site ambiguity persists at each size only if the second lag changes to the near-antipodal one, not if lag 3 is held fixed.

**All marked power/return observations on a site set P agree under swapping a,b iff P lies in a single parity class.** For a pair of opposite-parity marks with displacement d in base-lag coordinates, the first differing power is exactly
    ℓ=min(dist_N(d,0),dist_N(d+N/2,0)),
where dist is least unsigned circular distance. In particular at N=8 every opposite-parity pair distinguishes at depth one.

Proof: P_±=(I±J)/2. On P_+ the action is (a+b)C, and on P_- it is (a−b)C, negated by swap. Consequently even powers agree globally. On odd powers the exact matrix difference is
    K(a,b)^ℓ−K(b,a)^ℓ=(a−b)^ℓ C^ℓ(I−J).
For even d both terms vanish at odd ℓ. For odd d their shortest walk lengths are odd and unequal, since equality occurs only at d=±N/4, both even. At the smaller length one term is a positive integer walk count and the other zero. At all earlier lengths both are zero. This proves the claimed sharp depth and the complete marked-set classification. Any additional reciprocal even-lag couplings are fixed by the swapping permutation, so marks of one parity remain blind even there; the exact detection depth asserted above is only for the two-coupling model.

## Fixed lag 3 and general odd lag
For N≥16, keeping actual lag 3 gives a different model a(T+T^(-1))+b(T^3+T^(-3)). Already the root's fourth return distinguishes a and b for nonnegative a≠b both positive: no wrap since 4·3<N; balanced returns have symmetric weights, but the additional eight walks (+1,+1,+1,−3) and reversals contribute 8a³b, with no converse b³a. Thus
    (K(a,b)^4−K(b,a)^4)_(0,0)=8ab(a²−b²).
The first three return observations agree. The eight-cycle equality is exactly the extra wrap 3+3+3−1=8.

More generally use odd unit lag s with least unsigned representative 1<s<N/2, and let t be the least unsigned representative of its inverse mod N. If s≠t, the formal bivariate return polynomials distinguish the swapped coefficient assignment at order min(s,t)+1 or earlier. Indeed if s<t the coefficient of a^s b is 2(s+1) from exactly s identical unit steps opposed by one s-step; the coefficient of a b^s is zero since an admissible signed sum of s copies of s would have to equal ±1 modulo N and hence its signed multiplicity have magnitude at least t. If t<s exchange the lag coordinates. The argument identifies a formal polynomial difference; at special real weights other terms may cancel, so this by itself is a generic identification theorem. If N>s(s+1) there is no wrap at any depth ≤s+1 and the first difference is exactly 2(s+1)ab(a^(s−1)−b^(s−1)), nonzero for positive distinct weights. For dyadic N, s=t is equivalent to the reciprocal near-antipodal case above (excluding trivial equal lags).

This supplies an explicit marked mixed-port horizon separating lag relabeling from true lifting at higher precision; no Bott periodicity or empirical stage-strength inference.

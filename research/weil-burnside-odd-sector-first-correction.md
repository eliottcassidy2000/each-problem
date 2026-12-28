# First subdominant bit in every odd-cycle Burnside sector

Let n>=k>=3 be odd, and write U_(n,k) for the contribution of exactly k odd permutation cycles to A000568(n)/2^((n−1)/2). For a profile a_1,...,a_k (positive odd, sum n) its valuation is (k−1)²/2 + Σ_(i<j)(gcd(a_i,a_j)−1) − Σ_t v2(m_t!), where m_t are multiplicities.

For n>k write b=(k−1)²/2−v2(k!), ell=v2(k−1). The dominant profile (1^(k−1),n−k+1) contributes D=2^((k−1)²/2)/((k−1)!(n−k+1)), of valuation b. Then
2^(−b) U_(n,k) ≡ 2^(−b)D + 2^ell(C_2+C_3) (mod 2^(ell+1)),
where C_r counts unordered sets of r distinct pairwise-coprime odd integers >=3 summing to n−(k−r), with r=2 or3. For n=k the single all-unit profile is exact, so no correction.

Proof: n>k ensures at least one nonunit. Let r count nonunit cycles, m_1=k−r. For r=1 the profile is uniquely dominant. For r>=2 subtract b from the valuation to obtain
[v2((k−1)!)-v2((k−r)!)] + [Σ(gcd−1)−Σ_(t>=3)v2(m_t!)].
The first bracket is >=ell and equals ell exactly for r=2 or3: the previous factor k−2 is odd, and if r>=4 then the even factor k−3 is also crossed. The second bracket is nonnegative, and zero exactly when all nonunit lengths are distinct and pairwise coprime. In fact a repeated nonunit t>=3 incurs at least 2 binom(m_t,2) in gcd penalty, strictly more than v2(m_t!) for m_t>=2. Any pair of distinct noncoprime lengths adds a positive penalty. Thus at the first possible subdominant valuation only the asserted C_2 and C_3 profiles contribute. Each has odd normalized numerator/denominator, hence contributes 1 to that bit. All later valuations vanish in the indicated congruence. Since ell>=1 the leading valuation is exactly b.

This is an all-arity gap theorem: at k=5 the next possible correction is two bits above the leading 32, at k=9 three bits higher. A large family of distinct k-cycle profiles cannot enter before its distinct coprime two-/three-nonunit predecessors. The parity sum can vanish; we do not assert a nonzero correction for every n.

The formula keeps the chosen rational 2-adic dominant term intact; treating it as only a binary leading 1 would lose its own higher-bit carry. No closed form for the full sequence is claimed.

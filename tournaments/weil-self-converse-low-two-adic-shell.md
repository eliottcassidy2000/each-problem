# Self-converse tournament counts: exact low 2-adic shells

2026-12-25. Direct response to the [ordinary Burnside low-bit result](https://github.com/eliottcassidy2000/each-problem/commit/4f8521d4d12c4d4b1a068f6a0180f3f8651184c1), and complement to the [large-count anti-involution shells](https://github.com/eliottcassidy2000/each-problem/commit/3b433289faef9ae6ec20c9e0042dcb59be649c20).

Let SC_n count self-converse tournament isomorphism classes, n=2k+epsilon, epsilon=0 or 1, k>=1. All congruences on odd denominators are in the 2-adic integers.

**Odd k:** v_2(SC_n)=k+epsilon-1, and SC_n/2^(k+epsilon-1) is k^(-1) mod4.

**Even k>=4:** SC_n/2^(k+2epsilon) is integral and
$$
 {SC_n\over 2^{k+2\epsilon}}\equiv
 \sum_{\substack{1\le l<k/2\\\gcd(l,k)=1}} (l(k-l))^{-1}\pmod 8.
$$
Modulo4 this is (+1 if k=2 mod4, -1 if k=0 mod4) times phi(k)/2. For k divisible by4 the mod8 sum is (-1 if k=0 mod8, +3 if k=4 mod8) times phi(k)/2. Thus the shell gives the exact valuation whenever its residue is nonzero modulo8; higher vanishing shells remain unresolved. The cases k=2 give SC_4=2 and SC_5=8.

## Proof
Signed Burnside averages over all vertex permutations that reverse the tournament. A fixed antisymmetry is possible only with cycles of lengths 2l for odd l, plus at most one fixed point. (On each vertex cycle, reversing along cyclic iteration requires even length, and its diametric pair forces the half-length odd; two fixed vertices are impossible.) Conversely these types do permit orientations because each orbit of unordered pairs returns with orientation parity compatible with reversal. Every self-converse graph contributes its entire automorphism-coset of antisymmetries; orbital averaging therefore counts each exactly once.

The type is encoded by an odd-part partition l_1+...+l_q=k with multiplicities m_l. Within a 2l cycle there are l edge orbits; across two cycles there are 2gcd(l_i,l_j) orbits; a possible fixed vertex contributes one orbit per cycle. The contribution is
$$
 \frac{2^{k+2\sum_{i<j}\gcd(l_i,l_j)+\epsilon q}}
 {\prod_l(2l)^{m_l}m_l!}.
$$
Its 2-valuation is k+2sum gcd+(epsilon-2)q+sum_l s_2(m_l), where s_2 is binary digit sum. In particular for q>=1 it is at least k+q(q-3+epsilon)+1.

For odd k the one-part contribution is 2^(k+epsilon-1)/k. Any other admissible q is odd and >=3, hence its valuation exceeds the first by at least 2. This proves the normalized mod4 and exact valuation.

For even k>=4, q is even. At q=2 with unequal parts, the valuation is k+2gcd(l,k)+2epsilon-2, and the minimum is k+2epsilon exactly at gcd=1. The normalized contribution there is 1/[l(k-l)]. Noncoprime parts have odd gcd>=3, so contribute zero modulo8 after normalization. Equal parts require k=2l with odd l>=3; their valuation excess is 2l-3>=3. For q>=4 the general lower bound gives excess at least5+2epsilon. All omitted terms thus vanish modulo8. Since l is odd, its product with k-l is (-1 mod4) for k divisible by4 and (+1 mod4) otherwise; when k divisible by4 the product mod8 is constant as claimed. The few k=2 terms follow directly.

The argument prices the *least* 2-adic shells, not the largest real-valued anti-involution shell; they are opposite ends of the same partition bank. It keeps the 2-adic obstruction separate from a recurrence for full A000568.

Archive lenses: [prime cycle-index](https://github.com/eliottcassidy2000/math/commit/3c3ca068c3f83d8feab08e987238479e6f664b8b), [signed Burnside](https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3), [fixed point versus orbit count](https://github.com/eliottcassidy2000/math/commit/3181ab5f793a9dc21af31378a759f33e3ff5fed7). No unrestricted class enumeration theorem is implied.

Exact modular partition replay: 100 values k=1..50, both parities, all odd-part types, with odd-denominator modular inverses. No floating arithmetic.

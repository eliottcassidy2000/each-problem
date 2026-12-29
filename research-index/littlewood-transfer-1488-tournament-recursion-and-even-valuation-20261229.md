# Transfer 1488: second tournament-count recursion and parity without converse pairing

Source [Opus Apr 4 S14](https://github.com/eliottcassidy2000/math/commit/376455ac23dfa948de5f6c35f4eddb2c985c4f33). The leading corrected recursion is valid, but the converse-pairing explanation of evenness is not: self-converse tournaments exist, including the transitive class.

## 1. Second-order asymptotic recursion
Let A_n=A000568(n), z=2^(−2n+4), a_n=(n)_3/3, b_n=16(n)_5/5+32(n)_6/9. From the independently checked [odd-partition support estimate](https://github.com/eliottcassidy2000/proven-conjectures/commit/c19f47b3249e9f06bca3ce8c8ba6462108f217c8),
A_n = (2^binom(n,2)/n!)[1+a_n z+b_n z²+O(n^9 z³)].
Indeed single3 has deficit2n−4, single5 deficit4n−12, double3 deficit4n−14, and multiplicities (n)_3/3,(n)_5/5,(n)_6/18. For the remaining terms the support-size bound already proved for rooted counts also bounds this unweighted sum. Since z(n−1)=4z(n), division gives
A_n/[A_(n−1)·2^(n−1)/n] =
1 + (a_n−4a_(n−1))z
+ [b_n−16b_(n−1)+16a_(n−1)²−4a_n a_(n−1)] z²
+ O(n^9 z³).
Here the first coefficient is −(n−1)(n−2)(n−4), confirming the archive leading term. The full second correction needs *both* 5-cycle and double3 sectors plus the denominator correction; adding only the 5-cycle is not valid at that order. Arithmetic coefficients are exact; no large-order numeric approximation substitutes for the remainder. This is an asymptotic statement, not a shortcut for arbitrary exact integers.

## 2. Exact odd valuation and first even normalized bits
The odd-cycle-type Burnside partition formula is
A_n=Σ_{(a_1,...,a_k) odd parts} 2^o / (∏_i a_i ∏_t m_t!), with o=(n−k)/2+Σ_(i<j) gcd(a_i,a_j).
Every term is rational with an odd denominator after canceling its power of two; use v2 on these rationals. The sum is an integer. Bound
v2(term)≥(n−k)/2+binom(k,2)−(k−1).
The last bound uses Σ v2(m_t!)≤k−1. Refine at small k by exact multiplicity valuations.

**Odd n:** k is odd. At k=1 there is exactly one term 2^((n−1)/2)/n, of valuation (n−1)/2. At k=3, max denominator valuation is v2(3!)=1, so the contribution valuation is at least (n−3)/2+3−1=(n+1)/2. For k≥5 the displayed general bound is strictly above (n−1)/2. Thus
v2(A_n)=(n−1)/2 for every odd n≥1.
No cancellation at this leading bit is possible.

**Even n≥4:** k2 consists of odd a,b with a+b=n. If a<b, its valuation relative to n/2 is gcd(a,b)−1, nonnegative. If a=b, then a≥3 for even n≥4 where an equal odd pair exists; relative valuation is a−2≥1. At k4 the general bound is n/2+1 at least; k≥6 higher. Hence v2(A_n)≥n/2. The leading bit of A_n/2^(n/2) is precisely the parity of the number of distinct coprime odd pairs summing to n, namely φ(n)/2. Therefore equality v2(A_n)=n/2 holds **iff** n=4 or n=2p^u with p≡3 mod4 an odd prime and u≥1. Proof: writing n=2^t∏p_i^u_i gives v2 φ(n)=t−1+Σv2(p_i−1), equal1 only in these two cases. In particular A_n is even for all n≥3, for a structural 2-adic reason, not a pairing of converse classes.

**Modulo eight, even n≥8:** every k≥4 term vanishes after dividing by 2^(n/2). For k≥6 the general bound gives relative valuation≥7. For k4, if the multiplicity pattern has denominator valuation ≤1 then relative valuation≥3 (six gcd terms). Pattern 2+2 has two different odd sizes a,b, at least one ≥3; sum of gcd terms ≥a+b+4≥8, relative valuation≥8−2−2=4. Pattern4 has common odd a, not1 since n≥8, and relative valuation 6a−5≥13. So only k2 can contribute. Equal a=b gives relative valuation a−2≥3 for n≥8; distinct with gcd1 gives normalized term 1/(ab)≡ab mod8, with gcd3 gives 4/(ab)≡4 mod8, and larger odd gcd vanishes. Thus
A_n / 2^(n/2) ≡ Σ_{odd a<n−a, gcd(a,n)=1} a(n−a) + 4·#{odd a<n−a : gcd(a,n)=3} (mod8).
The second count is φ(n/3)/2 if 3|n (necessarily n/3 even≥4 here), zero otherwise. In particular reduction mod4 gives A_n/2^(n/2)≡(−1)^(n/2+1)φ(n)/2 (mod4), because a,b have opposite residues mod4 if n≡0 and the same residues if n≡2. If v2(φ(n))=2, this gives the exact next valuation n/2+1. The formula solves the first three normalized bits at even n; it does NOT claim the value of all remaining bits when these vanish.

Exact small replay of partition sums agrees: n8 normalized residue6, n10 residue6, n12 residue2, n14 residue3 mod8; n4,6 have small separate values1,7. Odd orders n3,5,7,9,11,13,15 have valuation1,2,3,4,5,6,7 exactly.

Three archive lenses: [binary cut/cycle split](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [fractional bit emergence](https://github.com/eliottcassidy2000/math/commit/4eca8a21d5c5881fee9ef5c428402015c6101504), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). Peer [finite-precision odd Burnside core](https://github.com/eliottcassidy2000/each-problem/commit/d3d7bb2176dcb3585482bcb2ea9d89522da17622) retains odd cycle-count sectors; this parity law uses the actual even-order two-part contribution and distinguishes primitive prime-power rungs. No OEIS submission or universal residue pseudorandomness claim.

## Odd normalized three-bit completion

For odd n≥5, divide the Burnside sum by 2^((n−1)/2). The k=1 term is 1/n. At k=3 the relative valuation is Σpair gcd−1−v2(∏m_t!). If one gcd≥3, the sum is at least5 and v2 multiplicity factorials ≤1, so valuation≥3. If all gcds1 and the parts are distinct, the contribution is exactly 4 times an odd unit, hence 4 mod8. If all gcds1 and two parts coincide, that repeated part must be1, giving exactly (1,1,n−2) for n≥5, with relative contribution 2/(n−2). Three equal parts occur here only for n3 if pairwise coprime. All k≥5 sectors vanish modulo8 by the same support bound. Hence, defining τ_n as the number of unordered triples of DISTINCT positive odd, pairwise coprime parts with sum n,
A_n/2^((n−1)/2) ≡ n + 2(n−2) +4τ_n (mod8),
using that every odd unit is its own inverse mod8. In particular this normalized count equals n+2 mod4, exactly. This is a summed odd-order counterpart to the even two-part formula; it retains a genuinely three-part coprimality parity at the third bit, not a claim of random bits. n3 normalization is 1. Direct odd partition replay through n15 confirms.

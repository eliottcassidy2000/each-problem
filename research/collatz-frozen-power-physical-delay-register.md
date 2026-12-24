# Frozen Collatz power classes acquire an exact physical delay

The odd-anchor, odd-power [slope classification](https://github.com/eliottcassidy2000/each-problem/commit/bc058693d14e4d32bea6ce81a4727e51017549ed) compares odd affine rows at a common time. For an even anchor or an even exponent there is a second register:
```
τ_m=m v₂(A)+v₂(m).
```
In particular at anchor A=2 the square and cube agree at the *same physical observation time* in the late-window experiment, but the first and third powers only agree after a two-step time shift. This is about parity reads; it is not literal site equality.

## Exact frozen reduction

Write A=2^u a, a odd, and Y=A+2^n Z with Z Haar. Then Y=2^u(a+2^N Z), N=n−u. For any positive exponent m, the first um steps of Y^m are forced halvings. Put b_m=v₂(m), m_*=m/2^b_m. In the remaining odd-base orbit, Taylor expansion at a fixes the first N+b_m parities to those of a^m because the linear term is a multiple of 2^(N+b_m), and every higher term is divisible by 2^(2N). Assume N≥b_m+g+L for each fixed m under comparison. After N+b_m steps of this remaining orbit, the state modulo 2^(g+L) is
```
T^(N+b_m)(a^m) + m_* a^(m−1) 3^J_(N+b_m)(a^m) Z .
```
The division by 2^(N+b_m) in the common affine iterate is exactly what removes the derivative's extra even factor; the remainder disappears at the stipulated precision. The physical time at entry to this affine row is N+τ_m. The slope is now odd.

For the asymptotic deductions, take a fixed finite exponent bank and assume the finitely many anchor orbits a^m have been checked to reach 1. After replacing Z by 3^floor(N/2)Z, there are only two possible collections of normalized affine polynomials for all sufficiently large N, one per parity of N. Their intercepts are 1 or 2 and all remaining multipliers are constants in Z[1/3]. This makes the fixed-polynomial scope of the [Plasma joint-sign theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/late_parities.tex#L850-L900) applicable to the finite comparisons below.

## The two-register class test

In a read at physical time N+g+ℓ_m, the offset of the m-th normalized row is ℓ_m−τ_m. Two rows can lie in the same fixed-sign class iff
```
ℓ_m−τ_m = ℓ_p−τ_p,
(m_*/p_*) a^(m−p) ∈ 3^Z.
```
The first condition follows because the slope ratio is a 2-adic unit and cannot absorb a nontrivial power of 2. The second is exactly the remaining odd slope test; all intercept differences after rescaling lie in Z[1/3]. For offsets that align and slopes that pass, the [Plasma pair theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L124-L155) gives full-window equality with probability 1−O(g^−1/2) at any L under the precision condition.

If either condition fails, equality goes to zero for every L→∞. If the slopes differ in class, the first r bits of each row are asymptotically independent, so the probability of their match is 2^−r+o(1) at each fixed r. If the slopes pass but the offsets differ by a nonzero integer Δ, the same theorem gives two displaced segments of one fair bit sequence. Demanding equality for r bits imposes r distinct pair equalities between indices at distance |Δ|. Those edges form a forest of chains, so again the probability is exactly 2^−r in the limiting law. Let r tend to infinity after g. This assertion concerns equality, not full independence of two long offset copies.

At A=2 we have a=1, so no anchor-orbit assumption remains. The first power has τ_1=1, the square τ_2=3, and the cube τ_3=3. Their odd exponent parts are 1,1,3, in one odd slope class. Therefore the square and cube match at equal offsets; the first and cube need physical offsets differing by two in the direction of later cube observation. Among distinct *odd* exponents at any even anchor, the same-time delays are all distinct. The globally [unique exceptional odd slope pair](https://github.com/eliottcassidy2000/each-problem/commit/bc058693d14e4d32bea6ce81a4727e51017549ed) still supplies the odd-power slope classification after the clocks are aligned, not before.

## Archive bridges

- [Named return addresses](https://github.com/eliottcassidy2000/math/commit/364127c874fbbcb11002bea878caf45359dde534) distinguish start, exit and displacement readings. Here the exit clock is part of the comparison.
- [Signed-table receipts](https://github.com/eliottcassidy2000/math/commit/b12a90ab7806d1e2d9141a5035d05c3af1571640) retain the actual dyadic prefix before comparing affine states. The ν₂(m) extra frozen steps do exactly that.
- [Missing affine slot](https://github.com/eliottcassidy2000/math/commit/342f0c8753576b7e7ae4e9d0a20673cdbbc02d53) contrasts different quantifiers of separation; here shifted-copy disagreement does not imply independence.
- The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) motivates keeping the offset before projecting to the slope class.

This does not classify all mixed-parity slope collisions; the test applies to a prescribed exponent pair. No positive-orbit convergence conclusion follows.

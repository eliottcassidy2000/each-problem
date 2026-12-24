# Near-transitive endpoint selector: exact dual radix weights and joint real/odd-adic law

Archive rotation 154/5413, Session233 (2026-11-09). [S233 endpoint proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/endpoint/PROOF.md) selects every positive endpoint number in a rigid deletion core, but leaves the response weights unevaluated in general. Here they become a closed dual-radix register, with exact joint modular constraints and independent real limits. Not a complete Hamilton-count realization theorem.

## Exact weight theorem

Let B_n be the transitive tournament on 0,...,n-1 with just the extreme arc reversed, n>=4. Put m=n-2, and define R_i=sum_{S contains i} start_i(B_n[S]) H(B_n-S), allowing empty complementary path. Then
 R_0=2^(n-1)-1, R_(n-1)=1+2^(n-2),
 R_i=2^(m+1-i)+2^i 3^(m-i)-[i=1], 1<=i<=m.               (1)

**Proof.** For an interior i, if S does not contain both extreme vertices then B_n[S] is transitive. Root i starts a Hamilton path iff i is its least vertex, giving 2^(n-1-i) ordinary contributions. The complementary path has weight larger than one only when both extremes are in the complement. Writing S={i} union a subset of the m-i greater interior labels, its extra weight is 2^(n-3-|S beyond i|). Summing gives 2^(i-1)3^(m-i), less one iff i=1 and every greater interior is selected (the complement is the reversed pair, not a strong single-reversal tournament of order >=3).
If S contains both extremes, i can start a Hamilton path only by using the reversed edge. Before that edge is an increasing path starting i and ending n-1; afterwards is an increasing path starting 0. Every chosen lower interior vertex is forced into the latter; every greater chosen interior may go in either. Over all subsets this gives another 2^(i-1)3^(m-i). Together these prove (1). A path starting 0 cannot use the reversal, so any subset containing 0 works except the two-extreme pair. A path starting n-1 is either a singleton or uses the reversal immediately, then all remaining chosen interiors in increasing order. This gives both end formulas.

In the S233 selector, attach root x with incoming interior set epsilon_i=1 and all other vertices outgoing. Set N=sum epsilon_i 2^(i-1), S=sum epsilon_i R_i. Its exact response is
 R_x = 1+2^n+sum_(i=1)^m (1-epsilon_i)R_i.                       (2)
S233's endpoint count is N. Formula (2) is the inherited one-root attachment identity with (1) substituted.

## Joint real law

Take independent fair bits. X_m=N/2^m; Y_m=R_x/3^m. The asymptotic joint law is
 (X_m,Y_m) => (U, sum_(i>=1) eta_i (2/3)^i),
where U is uniform on [0,1], eta_i are independent fair bits, and the entire second random variable is independent of U. This is a scaled Bernoulli convolution at ratio 2/3; neither smoothness nor absolute continuity is needed. Indeed X is read from the high end of the binary word; Y is, uniformly up to O((2/3)^m), the low-end weighted sum of the complementary bits. Truncate both variables to L bits. For m>=2L the two truncated reads are exactly independent; their tails tend uniformly to zero as L→infinity. Removing the inadmissible all-zero N event changes distribution by at most 2^-m.

There is also an exact unconditional covariance:
 Cov(X_m,Y_m) = -[2(2/3)^m-2^(1-m)+m/3^m-6^-m]/4.
Proof: sum the products of the two coefficients of each shared independent bit, taking variance 1/4 and the minus sign in (2). In particular asymptotic independence is not asserted literally at finite depth, and no independence of distinct occupied global Hamilton counts is inferred.

## Odd-adic joint receiver

Let M>=3 be odd and a=v_3(M). Fix both boundary guards (the lowest at least one bit, the highest at least a bits) and leave a contiguous middle interval I⊂{2,...,m-a} of L unfixed fair bits. Work in (Z/M)^2 with coordinate pair (N,S), which is an affine translate of (N,R_x). The middle register converges in total variation to the uniform law on exactly the following subgroup, translated by the fixed contribution:
 - if 3 does not divide M, the full (Z/M)^2;
 - otherwise H={ (u,v):v≡2^(m+2)u mod3 }.
More precisely the TV error is at most (M²/2) cos(π/M)^floor(L/3). There is exactly one obstruction bit of phase data at 3 (a three-valued congruence), not an independent obstruction at every 3-adic level.

**Proof.** The middle contribution of bit i is v_i=(2^(i-1),R_i) mod M, with first coordinate a unit. Any three consecutive middle vectors span the stated additive subgroup. For a prime p>=5 dividing M, divide each vector by its first coordinate; slope s_i=2^(m+2) (1/4)^i + 2·3^m (1/3)^i mod p. If both consecutive differences vanished, solve the two equations in these two nonzero summands after multiplying by (1/4-1) and (1/3-1). Their Vandermonde determinant is nonzero because 1/4≠1/3, and neither multiplier vanishes. Contradiction. Thus at least one difference is a unit modulo p^e, and the three vectors generate everything there. Modulo 3^a the middle high guard kills its 3^(m-i) term; slopes equal 2^(m+2)4^-i, with consecutive differences exactly divisible by 3 but not by 9 (when a>=2), all congruent to 2^(m+2) mod3. Together with the unit first coordinate this generates precisely the stated index-three subgroup. For a=1 the slopes are all equal and the same conclusion holds. Combine by CRT. On that subgroup every nontrivial character detects at least one of every three consecutive vectors; each detected fair bit contributes a Fourier factor of absolute value at most cos(π/M). Fourier inversion and the triangle inequality give the TV bound. In particular the conditional law remains valid in any real observation specified by finitely many boundary bits, with a growing free middle. For M divisible by 3 the *full* unconditioned pair has the exact boundary dependency
 S-2^(m+2)N ≡ 2^m epsilon_m-epsilon_1 (mod3).
This explains why an observer who discards the two named ends cannot generally replace this coset mixture by independent marginal uniform residues. On 2-power moduli sufficiently long fixed boundary guards determine the pair completely, because both terms of every sufficiently interior R_i vanish at that precision. The mechanism is a two-ended bit compiler rather than an all-target Chan–Pak construction.

## Checks
85 literal subset-DP response coordinates at orders 4 through 13; all 508 binary assignments at orders 4 through 10 checked against the closed response. 52,700 three-column determinant/gcd tests over all odd M<=201 and moving middle positions verify exactly gcd(M,3). The spanning argument and convergence estimates are symbolic.

## Cross-session transfer
- [Codex S357 return residue](https://github.com/eliottcassidy2000/math/commit/0395a4b4b04422c69766f1933d3b0fa4458451df) records pre-return additive progression growth; here three consecutive supported vectors generate the exact reachable middle residue subgroup, with Fourier contraction rather than a numerical return estimate.
- [Mac-mini S23 theta relation density](https://github.com/eliottcassidy2000/math/commit/70ddd3249df83d882909d135e7e76dca6d3842d3) finds slow Fourier decay when relations are dense. Here the precise surviving relation at prime 3 must be retained, and all other characters have an explicit geometric rate.
- [Boxeph S137 x49 gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2536-from-boxeph-2026-07-19-boxeph-s137-the-x49-gate-law.md): the seven lifts of a forced mod-7 class separate a fixed low-rung restriction from higher-rung freedom. Here one mod-3 class is pinned by named boundary bits while higher 3-power levels are genuinely free in the middle limit.
- [Shannon S78 height-conditioned F1 distribution](https://github.com/eliottcassidy2000/each-problem/commit/a3ae16bdc7b7121955d899f5e8162ee2edeaed13) retains a shared boundary mark across heights. Our independent real limits plus exact conditional odd-adic receiver offer a complementary two-radix model. These statements are representations, not count occupancy.

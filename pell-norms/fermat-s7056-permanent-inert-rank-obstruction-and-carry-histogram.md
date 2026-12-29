# S7056: a strictly increasing inert-prime obstruction and the exact signed carry fiber histogram

Source: all five core notes in [overnight_norm_and_selector_20261207](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/overnight_norm_and_selector_20261207), pinned 7aa86d85. The earlier norm address sieve proved density zero by allowing correction primes; its four-port selector gave exact individual-digit carry tests. Here neither a correction prime nor a lost fiber multiplicity can be discarded. Two independent all-order refinements.

## 1. There is no repair by an inert prime, at ANY index

Use α=3+2√2, α^n=y_n+x_n√2, T_n=4x_n y_n. The pinned source proves the criterion for a norm u²+2v²: for each inert p≡5,7 mod8, with rank ρ_p=min{r≥1:p|x_r} and c_p=v_p(x_(ρ_p)), one needs c_p+v_p(n) even whenever ρ_p|n. It also proves (a) if ℓ prime and ℓ≠1 mod8, ℓ odd, x_ℓ has an inert divisor q of odd valuation, (b) every such q has rank ℓ, because x_1=2, and q≥2ℓ−1>ℓ, and (c) no inert divisor of any y_n. We repeat the key split: (1+√2)^m=A_m+B_m√2 for odd m gives x_m/2=A_mB_m, coprime odd factors. A_m only has primes 1,7 mod8 and B_m only 1,5 mod8. For m≡1,3,5,7 mod8 the A,B residues are respectively (1,1),(7,5),(1,5),(7,1). Thus at any forbidden prime index ℓ, including ℓ=5,7 mod8, at least one inert divisor has odd valuation.

Suppose a passing index n contains any odd prime ℓ≠1 mod8. Choose the largest such ℓ. Its odd-valuation witness q is itself inert, so q≠1 mod8 and q>ℓ. Therefore q cannot divide n. Since ρ_q=ℓ|n, the valuation remains c_q odd. Contradiction. In particular passing n NEVER contains an inert prime, regardless of its exponent. This is strictly stronger than excluding the largest odd prime factor if it fails: a much larger 1-mod-8 factor cannot rescue a smaller forbidden index. Equivalently, follow a witness chain ℓ→q→q' forever; a finite index cannot supply all its strictly increasing correction primes.

Consequences.
- Every passing index has prime factors only 2 and primes 1 mod8.
- If n passes, all divisors of n pass: any inert rank dividing a divisor also divides n; none of the inert primes divides either, so c_p even. Dually, every failed index has ALL its multiples fail (not just multiples avoiding a chosen witness).
- In fact passing indices are precisely the positive integers avoiding all divisibility triggers ρ_p for inert p with odd c_p. Necessity follows above. For sufficiency, absence of these ranks also excludes all forbidden odd prime factors using their witnesses; consequently all inert valuations in the source criterion are even.
- Every inert rank is odd. If p≡7 mod8, split coordinates of α=(1+√2)^2 are squares, so order divides (p−1)/2, odd. If p≡5 mod8, 1+√2 has field norm −1, so α^((p+1)/2)=−1 in F_(p²); thus ρ_p divides odd (p+1)/2. Both are direct local arguments. This explains the dyadic neutrality on the actual rank register.

## 2. Quantitative count and smooth exclusion

Let f(n) indicate integers with all prime factors 2 or 1 mod8, a completely multiplicative indicator. The number of passing indices up to N is at most ∑_(n≤N)f(n). By log n=∑_(p^j|n) log p and the Chebyshev prime-power bound ψ(Y)≪Y,
∑_(n≤N)f(n) log n ≤ C N ∑_(m≤N) f(m)/m.
The reciprocal sum is bounded by 2∏_(p≤N,p≡1 mod8)(1−1/p)^−1 ≪ (log N)^(1/4), by [Williams, Mertens' theorem for arithmetic progressions, JNT 6 (1974), Theorem 1](https://doi.org/10.1016/0022-314X(74)90032-8). Splitting n≤√N off gives O(N/(log N)^(3/4)). The passing trace-value count up to X is therefore O(log X/(log log X)^(3/4)). This is an upper bound on this specific trace family, not Hardy's Gauss-circle error.

Every odd prime ℓ≤100 with ℓ≡1 mod8 has an inert witness p with v_p(x_ℓ)=1: (17,103), (41,302663), (73,2593399), (89,2671), (97,4463). Replay α^ℓ mod p², verifying by trial division to √p; radical residues are 824,68516547277,6087394703735,2687026,19025769, respectively. Hence for ALL positive 100-smooth indices, not merely n≤100, passing iff dyadic. 339 inert primes <5000 independently checked for rank parity and bound. The full non-dyadic question remains open.

## 3. Exact global signed carry multiplicities in a four-port physical layout

Let the pinned ordinal shared-apex model have pairwise coprime ordinary block counts b_i>1, P=∏ b_i, w_i=P/b_i, and nonempty signed half-shift menus D_i⊂[1−b_i,b_i−1] within each fixed four-port fibre. Before choosing new physical layouts the overall shifts are r=∑ w_i d_i. Let m_i be the number of distinct residues in D_i mod b_i, and q_i the number of residues appearing twice (all others appear once). Define
E(z)=∏_i[(m_i−q_i)+q_i z]=∑ E_j z^j.

Then the number of distinct global half-shifts is precisely
E(1)+E'(1)=∏m_i+∑_i q_i∏_(h≠i)m_h,
and the complete histogram is: for each j, E_j residue classes each contain j+1 attainable consecutive P-spaced lifts whose representation counts, with orientation retained, are binomial(j,0),...,binomial(j,j).
In particular the number of distinct global shifts with exactly m representations is ∑_j E_j #{a:0≤a≤j, binom(j,a)=m}. This counts one control for each distinct digit value, not all masks realizing a value.

Proof. CRT uniquely labels a global residue r mod P by d_i mod b_i. The menus fit a two-width centered box so a repeated residue has exactly two values differing by b_i. For a given tuple of allowed residues start at the unique minimal local representative in each menu. Each repeated residue contributes independently +P or0 to the same global lift, producing precisely the binomial family and no other heights. Distinct tuples cannot collide even mod P. Counting tuples grouped by j yields E_j; summing proves both identities. The maximum local multiplicity is central binomial(j,floor(j/2)). The count of residue classes alone misses the slope E'(1). For full thick menus m_i=b_i,q_i=b_i−1; the count exceeds centered-box coverage because it includes exterior lifts. For binary neutral switches q_i=0 and all 2^k shifts unique but coverage remains sparse. The exact fiber law applies to actual physical counts only after the source four-port premise is verified; it cannot produce new thick physical fibers or prescribed baselines.

3000 independent random signed menu enumerations compare complete shift multiplicity maps with this formula. Exact all-order theorem. Connection: the [peer Rule30 agreement law](https://github.com/eliottcassidy2000/each-problem/commit/c840c24f87b8f2f8e3bf51987fd596c401fdeaac) likewise distinguishes fiber cardinality from an address register; and [the modular equal-clock compiler](https://github.com/eliottcassidy2000/each-problem/commit/b4287f199b50828e74e62c58cc6d0218e40019c4) separately needs physical carry steering. No ordinary Collatz descent or unrestricted Chan–Pak coverage follows.

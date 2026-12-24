# S189: every switching-transitive quotient has a fixed mod-16 separator

2026-12-24. **Proved all sizes m≥3, with explicit small coefficient selector and closed energy formula.** Source [S189 Seidel energy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session189_response_frontier_20261104/seidel_energy/PROOF.md) proves general finite dyadic separation and specifically the mod-16 carousel theorem. Extend the latter from alternating switching signs to *every* sign string on a transitive Seidel matrix. The inherited all-cover transfer supplies arbitrary fixed ambient; it is not inferred from a scalar gap.

## 1. Setup and exact sign cube

Fix a physical order 1..m and let S=D T D with T transitive skew (positive above diagonal) and D=diag(d_1,...,d_m), each d_i∈{−1,1}. This describes arbitrary Seidel switching of a transitive tournament, including every odd carousel in its archived zigzag order. For an even subset I with ordered positions j_a define w_a=(-1)^a d_(j_a). The source gives
r_(j_a)=w_a(Σ_{b>a}w_b−Σ_{b<a}w_b).

Set p_l=(-1)^(number of selected positions≤l), p_0=p_m=1. A uniformly random even I makes p_1,...,p_(m−1) independent signs. Selection of i means p_i=−p_(i−1); the i-th contribution to the sum of w is d_i(p_i−p_(i−1))/2. For distinct i,j and m≥3, jointly selecting both imposes two independent sign constraints, so precisely 2^(m−3) subsets qualify. Under this conditional law the shared cubic of the formal geometric profile satisfies

K_ij=[a_i a_j c_i]Δ_Q^g = 8 E(r_i² r_j | i,j selected).

All expectations of the resulting integer sign polynomials are integers (constant group-ring coefficient).

**Crucial mod-two reduction.** Given selection of i,j, write r_i=w_i L_i, where L_i=sum after−sum before is a linear form with integer coefficients in the remaining independent signs, including a constant. Indeed d_l−d_(l+1) is even and endpoint constants are (d_1+d_m)/2. Each selected even-subset r_i is odd: sum of |I|−1 odd signed terms. Squaring L_i in the group algebra of signs over F2 kills cross terms and each sign-square is1. Thus r_i²≡1 as a group-ring element, not merely pointwise. Consequently

K_ij/8 ≡ E(r_j | i,j selected) mod2.                     (★)

This is a stronger simplification than merely knowing r_i odd, because the expectation is over an even number of states.

## 2. Explicit selector

Let t_l=[d_l≠d_(l+1)].

If there is an interior j with t_(j−1)≠t_j, choose any i≠j not adjacent to j. Such i exists for m≥4. Conditional on selecting both, p_(j−1) is a free sign and p_j=−p_(j−1). The other constraint, at i, cannot identify any other sign with p_(j−1), because i is nonadjacent. The after-minus-before form is

L_j=(d_1+d_m)/2 + (d_(j+1)−d_(j−1))p_(j−1)/2
 + Σ_{l>j}(d_l−d_(l+1))p_l/2 − Σ_{l<j−1}(d_l−d_(l+1))p_l/2.

Multiplying by w_j=d_j p_j shows
E r_j = −d_j(d_(j+1)−d_(j−1))/2.
This is ±1 by the choice of j, hence (★) gives K_ij≡8 mod16.

If no such transition exists, all t_l are equal: d is constant or alternating. For constant d or alternating d of odd length, select i=1,j=m; the endpoint computation below shows K_1m≡8 mod16. This also handles m3 irrespective of signs because d_2=d_(m−1). For alternating d of even length m≥4, use j=1,i=3. The constraint p1=−1 fixes w1=−d1, and the further selection i=3 ties p2,p3 but adds no other constant. Thus
E r1=−d1(d_m+d2)/2=±1
because d_m=d2. Again (★) applies.

For completeness, for the two endpoints and m≥3 set
A=d_m+(d2−d_(m−1))/2,
B=−d1+(d2−d_(m−1))/2,
V=Σ_{l=2}^{m−2} t_l.
Then p1=p_(m−1)=−1 and Z=Σ_{l=2}^{m−2}(d_l−d_(l+1))p_l/2 is symmetric with variance V. Direct substitution gives r1² r_m=−d_m(A+Z)²(B+Z). Therefore the **exact** endpoint coefficient is

K_1m=−8d_m[A² B+(2A+B)V].

If d2=d_(m−1), both A,B odd and V even, so K_1m≡8 mod16. This recovers the archived carousel value −8(m−4) and resolves every switching sign string by one of the above cases.

**Corollary:** if all normalized geometric child profiles g hold modulo16, and target child profiles match, this selected shared cubic forces one actual query in the eight-corner cube of its three variables to separate Q from Q^op through every fixed ambient by the inherited all-cover contrast (ΔH,2ΔH,0,...) and odd multiplier. The same profile-dominance paired battery as the source applies to arbitrary target interiors of transitive source children. In particular every such quotient can use unequal TT_N children with N positive multiple4. This is fixed modulus independent of m. Order2 is outside the assertion (its shared coefficients have valuation4; the linear ordered-block theorem handles it).

## 3. Full exact energy from the switch word

Let b=Σ t_l, C=[d1=d_m]. For interior i the conditional mean r_i² given i selected is C+b−2 t_(i−1)t_i, by independence of the sign terms of L_i above with only the i constraint. For i=1 or m it is C+b−2C t_1 or C+b−2C t_(m−1), respectively; this follows by substituting the fixed boundary sign. Each i belongs to exactly 2^(m−2) even subsets. Consequently the original energy is

E(Q)=16[m(C+b)−2(Σ_{l=1}^{m−2} t_l t_(l+1)+C(t_1+t_(m−1)))].

This is an O(m) integer evaluation, valid also m2. Constant d gives 16m; odd alternating d gives 16m(m−2), while even alternating gives 16(m²−3m+4). The explicit selector in §2 is strictly stronger than a high valuation bound on this aggregate.

General transitive geometric-profile threshold can be sharpened directly. TT_N has q2=2^N−2 and q3=3^N−3·2^N+3. To have q_k=g_k modulo2^L for every k requires N≥L and 3^N≡1 modulo2^L. For L≥3, order of3 is exactly 2^(L−2), the full unit-group exponent; for L2 exponent2 and L1 exponent1. These conditions suffice by the surjection expansion for all k: even bases vanish and all odd bases equal1 at N-th power. Thus the smallest valid N is the smallest multiple of 2^max(1,L−2) ≥L for L≥2, and 1 for L1. For L≥4 it is precisely 2^(L−2). For any fixed source whose prime quotients are switching-transitive, inflate each original vertex by TT4; substitution closure of g modulo16 plus the existing highest-node argument detects every nontrivial original-module XOR target of the inflated source. This gives a fourfold explicit inflation rather than the general large energy bound. It is not an uninflated reconstruction or arbitrary pair-of-targets theorem.

## 4. Replay

Enumerate every sign string up to global sign through m=10 (1022 energy tests). For each nonempty even subset compute the literal w-vector formula, sum all r_i², and compare to the closed energy. The 1020 m≥3 endpoint cubic checks agree exactly; all 1020 sign strings have a shared cubic of valuation3. At m2 the two sign strings have minimum shared-cubic valuation4, consistent with the stated exclusion. The all-order selector proof, not finite census, supplies nonvanishing.

The above proof uses the archived inverse for transitive skew and exact group-ring correlation; no rational relaxation, approximate eigenvalue, or sign-only marginal is substituted for the physical profile.

## 5. Cross-links

* S188 original-module highest-node restoration: the new fixed-modulus family fits its physical relabeling restriction exactly, with no assumption of arbitrary new modules.
* S186 tetrahedral tension: the new sign selector reads one genuine shared coordinate rather than trusting aggregate energy; parity squaring leaves exactly the overlap term.
* S169 integral guard lattice and the 5-adic golden splitting issue: all induced inverses stay in one matrix chart, and the binary sign variables effect the needed finite lift without scalar splitting.
* Hadamard's [golden projective clock](https://github.com/eliottcassidy2000/each-problem/commit/202237b9f9f3f584edf4bd24c12c08039600b6ee) likewise preserves a whole operator's action on named registers; Abel's prior S187 complete profile reads are complementary to this local cubic.
* The square-sum reflection seam from S188 and alternating sign word are both actual order-based involutions; the agreement of their binary scales is a design analogy, not a theorem transferring edge legality.

Next seek a fixed low-dimensional sign decomposition for a larger Seidel switching class than transitive; unrestricted prime-nine modules and general named response injectivity remain open.

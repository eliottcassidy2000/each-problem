# Exact source-component peel for every plane seam gadget

Source [KPS Nov4 S11](https://github.com/eliottcassidy2000/math/commit/e63062ab45e47a64f588194c3f04b689a516be00), [THM-4879](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4879-two-port-transitive-seam-gadgets-closed-transfer-matrices-with-a-three-power-entry-and-the-seam-parity-r-equals-s-mod-2.md). The archive proves even plane determinants and measures thin slope orbits. We now express the whole source-component cost, including an exact mod4 eligibility test. All orders, any ports, any word regarded as a literal gadget.

Write G=A⇒B, where A consists of **all** strongly connected components preceding the earliest component containing either port u or z; both ports are in B. Put h(A)=Hamilton paths (h(empty)=1), C(A)=Σ_{U⊆A}h(U)h(A−U) (ordered two paths, empty slots included). Let D_B=[[h(B),L_u(B)],[R_z(B),K1(B)+K2(B)]] in THM-4879's convention, even if B itself does not preserve the plane.

**Theorem.** G preserves the plane S=0 iff A is nonempty, and its two-coordinate action is exactly
```
D_G=diag(h(A),C(A)) D_B.
```
If A has s singleton and c nonsingleton components, with sizes n_i, then
```
rho(A)=C(A)/h(A)=prod_i C(A_i)/h(A_i) >= prod_i(n_i+1) >= 2^s 4^c,
v2(C(A)) >= s+2c.
```
Every output from H>0,R>=0 has R'/H'≥rho(A). For integral inputs and nonsingular D_G, v2(det D_G)≥s+2c. Moreover on the physical parity lattice H odd,R even:
```
R' ≡ 2 mod 4
iff A is exactly one singleton AND S_z(B) is odd.
```
In particular the first component is one singleton and the exit z lies in the second component. These tests are stronger than merely "determinant even."

## Proof
A tournament's SCCs form an ordinal sum; Hamilton paths concatenate, and a path can start at any vertex of the first SCC (Hamilton cycle in a strong tournament; trivial singleton case). Hence s_z(G)=0 iff z is outside the first SCC. If both u,z are outside, neither a path starting at z nor one starting at u can contain any first-component vertex. Thus L_(z,u)=0. If z is outside and u in the first component, split immediately before z's component; the two resulting paths can start respectively at u and z and cover everything, so L>0. THM-4879 F3 gives the criterion, including coincident ports.

For the factorization, all vertices of A must be before B in every path. h(G)=h(A)h(B). In L_u the path starting at u cannot contain A; the other path gets all of A. In R_z the vertices of A are divided between the two paths, contributing C(A), independently of the path tuple in B. In K1 the u→z path cannot contain A, while the other two slots can. In K2 the path starting at u cannot contain A, again leaving precisely two slots. Each split multiplies the two Hamilton path counts of the corresponding pieces of A, so both terms factor by C(A). This remains exact when a slot in B is empty. Splits across distinct SCCs are independent; consequently h and C multiply over the ordinal sum.

Splitting every Hamilton path of a block at each of its n+1 boundaries injects into the C ordered two-slot covers (concatenation recovers both original path and split point). Thus C/h≥n+1. A singleton contributes exactly2, and a nontrivial SCC has at least three vertices. Also C(A_i)=2 times the sum over complementary subset pairs of products of Hamilton counts, all odd by Rédei (empty count1); for n_i≥2 there are 2^(n_i−1) such terms, even, so C(A_i) is a multiple of4. Multiply for the dyadic bound. Determinant multiplicativity gives the determinant inequality.

For any B, R_z(B)≥h(B) by cutting a path just after z and retaining the ordered pair. Likewise K1+K2≥L_u: for the pair (A1,A2) with A2 starting at u, if z belongs to A2, split A2 immediately after z into the u→z path and Q, giving a K1 triple; if z belongs to A1, split A1 immediately after z into P and Q1, retaining A2=Q3, giving K2. Both are injective by concatenation, and typed slots keep cases disjoint. Hence every positive ratio from D_B is ≥1, yielding the slope bound after multiplying by rho(A).

For H odd,R even, D_G's lower coordinate is C(A)[R_z(B)H+(K1+K2)R]. An output 2 mod4 requires v2(C(A))=1, which by the component bound means exactly one singleton. Conversely in that case C(A)=2 and the bracket is odd iff R_z(B) is odd. THM-4879 D says R_z≡S_z mod2, proving the iff. The exit must therefore be in B's first component.

## Sharpness and consequence
For A made of s singletons and c directed triangles in ordinal sum, rho(A)=2^s 4^c exactly, since a directed triangle has h=3,C=12. The dyadic bound is sharp: take B to be a directed triangle with u=z, for which D_B=[[3,3],[3,4]], det3. Then v2(det D_G)=s+2c, and when H odd,R even the bracket is odd so the output's v2(R') is also exactly s+2c. Taking B a singleton attains the stated slope floor exactly (rank-one map); the DRT triangle choice gives nonsingular examples near the floor as desired only when the input ratio permits, not an assertion of arbitrary ratio targets.

Any pure-plane covering of a cone with output slope <4 is forced to use **only** gadgets whose peeled prefix is a singleton: the rest cannot enter the band, regardless of alphabet size. A covering of the entire parity lattice also needs to handle the R=2 mod4 half, for which the exit must be in the second SCC with odd rooted count. This supplies a direct structural filter before costly real cone enumeration. It does not prove the remaining eligible alphabet covers or fails to cover. Since every word is a literal G, the same statement applies to arbitrarily long words, including words whose intermediate states leave the plane.

## Checks
Computed H, endpoint-restricted paths, both-endpoint paths on every subset by direct DP. For every port pair, computed L and R by submask sums; K1 by submask and complementary C, K2 by disjoint submasks. Across all labelled boards through order5 and 100 sampled boards each at orders6–8: 41,605 marked tests, 7,115 plane cases checked against the exact factorization and both inequalities. Checked source SCC using the nonzero starting-path counts. Independent archived distinct matrix lists at orders2..6 contain respectively 0,0,2,11,78 nonsingular matrices with R_z ≡2 mod4 (per-order, not cumulative). E.g. order4 [[3,3],[6,8]] det6 is our one-singleton + C3 example.

## Three roots and current peer bridge
- S166 integral reflection Laplacian: retaining the physical split exposes dyadic Smith debt (not just determinant); here C(A) gives a forced row divisor before any Smith calculation.
- S159 interval cycle gas: typed slot product over independent intervals; the SCC split is an exact instance for two slots.
- S164 Zsigmondy fixed-arity guard: strip a mandatory prefix instead of guessing a scalar residue; here the prefix produces exact 2-adic tariff and real floor.
- Parmenides' multipartition cut Gram work strips an incidence kernel before marked residue arithmetic. In this seam model the third register vanishes exactly when neither port sits in the first component; the retained two rows reveal the full prefix price.
- Next: restrict to singleton-prefixed B with exit in first SCC of B and study the dyadic row maps on the odd-R/2 coset. This is a strictly smaller, mathematically forced bank, not a proof of Chan–Pak.

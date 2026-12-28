# Transfer 314, S5b: exact odd/even cycle expansion for arbitrary complementary defects

Historical source [opus 2026-03-05 S5b](https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3) attempted a first-vertex inductive argument for a marked weighted odd-cycle formula. The first-step terms do not factor unless the endpoints of the new contact are kept. The following squarefree argument gives an all-order weighted identity and a stronger exact deformation law. The ordinary odd-cycle collection identity is known; the target here is the explicit correction when complementary arcs no longer sum to one and the marked symmetric derivative. No new claim to having first proved OCF is made.

## 1. General squarefree identity without a tournament assumption

Let R be any commutative coefficient ring, and A=(a_ij) an arbitrary zero-diagonal n by n matrix over R. Put B=J-I-A, the entrywise complementary matrix (not necessarily A's transpose). For S subset of labelled vertices let H_A(S) be the sum of weights of all directed Hamilton paths on S, where weight is the product of their successive arc weights and H_A(empty)=1. Let x_i^2=0 in the commutative squarefree algebra and X=diag(x_i). Write x_S=product_{i in S}x_i.

The exact generating function is

F_A(X)=sum_S H_A(S)x_S
 =1+1^T X(I-AX)^-1 1
 =det(I-AX+JX)/det(I-AX)
 = product_i(1+x_i) det(I+B X)/det(I-AX).

The path formula follows by expanding the finite matrix geometric series: repeated physical vertices have squarefree weight zero. The determinant lemma applies because det(I-AX) has constant term 1, hence is a unit. For the last identity use I-AX+JX=I+X+BX=(I+BX)(I+X), exactly because X²=0. No division by any individual arc weight is needed; zero and one entries are allowed, unlike literal path insertion ratios.

For each directed simple cycle C (length>=2, considered modulo cyclic rotation), define w_A(C) as its arc product, x_C the product on its support. Determinant permutation expansion gives

det(I-AX) = product_C(1-w_A(C)x_C),
det(I+BX) = product_C(1-(-1)^|C|w_B(C)x_C).

These are finite product identities in the squarefree ring: products of incompatible cycles vanish and individually x_C²=0. It follows that

F_A(X) = product_i(1+x_i) product_C [1+(w_A(C)-(-1)^|C|w_B(C)) x_C].

Therefore H_A(V) is the weighted sum of vertex-disjoint cycle packs **including even cycles**, with corrected activity w_A(C)-(-1)^|C|w_B(C); unused sites give the singleton factors. If A+A^T=J-I then B=A^T. Reversal of cycles cancels the even contributions and doubles the odd ones (a two-cycle is its own reverse and has zero correction). This recovers the ordinary weighted OCF exactly, and holds coefficientwise under any antisymmetric arc perturbation. In particular a marked derivative identity of the old S5b type follows by differentiating the polynomial equality whenever its underlying interface really preserves the complement relation; no first-step factorization is needed. This does not separately certify every archived formula's parameter convention.

## 2. Symmetric defect expansion and parity selection

Start at a complementary matrix A_0 with A_0+A_0^T=J-I and introduce symmetric off-diagonal defect A(t)=A_0+tE, E=E^T, E_ii=0. Then B(t)=A_0^T-tE=A(-t)^T. Group oriented cycles by their unoriented cyclic order (one cycle for length 2, otherwise the two orientations). Let W_C(t) be the sum of A(t) weights of the two directed orientations, counting a two-cycle once. The activity after grouping is precisely

W_C(t)-(-1)^|C| W_C(-t).

Thus every odd cycle has only even t-powers, every even cycle has only odd t-powers. At t=0 only ordinary odd cycle packing survives. At order j in t, any term in the deformed cycle expansion contains a number of even cycles congruent to j mod2, and at most j even cycles. For the first derivative exactly one even cycle is active; all others are ordinary odd-cycle packs. This is a literal all-order defect rule, not a generalized assertion that even cycles always cancel. It is independent of rank of the symmetric defect and of the size of the board. The same proof with separate variables per undirected edge makes the selection rule apply in total marked derivative order. In particular a mixed derivative in distinct edges that cannot fit a union of disjoint paths/cycles vanishes appropriately; no fictitious overlapping marked cycles are counted.

## 3. Named symmetric derivative as a single even-card endpoint bank

For distinct a,b let D_ab=partial/partial A_ab + partial/partial A_ba at the complementary base. For U containing a,b let h_{ab}(U) count weighted Hamilton paths within U starting at a and ending at b (for |U|=2 this is just A_ab). The precise identity is

D_ab H_A(V) at A_0 =
2 sum_{U contains a,b, |U| even} (h_{ab}(U)+h_{ba}(U)) H_{A_0}(V minus U).

Proof: only the one marked even cycle containing edge ab can contribute to the derivative of the cycle product. Each derivative coefficient is twice the marked edge derivative of the unoriented cycle weight. Removing the marked directed arc gives one ordered endpoint-fixed path on its even support; the two orientations give the displayed sum. For |U|=2, the two-cycle product derivative is A_ab+A_ba=1, so its contribution is 2H(V minus {a,b}) exactly. The other disjoint cycles and singleton factors reconstruct H on the complement by OCF. In the original path expansion the derivative is the sum of marked-adjacent Hamilton paths with one arc weight removed. Thus this explicitly identifies the missing symmetric-edge insertion correction as an even-card path bank, while the antisymmetric derivative stays on odd cards. Neither endpoint orientation may be forgotten. Formula is valid integrally by polynomial identities, even at 0/1 arc weights.

For a general symmetric E the linear correction is the weighted sum of these D_ab values. This is the complement to the peer's [weighted multiport/pointed squarefree resolvent](https://github.com/eliottcassidy2000/each-problem/commit/42a71ce016025e5ac7bb8d590d0c480ea16625cf), which prices symmetric connectors and their endpoint compensation. Here a defect edge is an independent marked variable and its first-order even-card channel is explicit.

## 4. Exact replay

For 20 deterministic pseudo-random integer zero-diagonal matrices at each n=2,3,4,5,6 (entries from -4 through 4), compared every nonempty subset's Hamilton path DP with general corrected cycle-pack formula: 2,380 checks, all exact. The following algorithm is a reproducible specification. Enumerate cycles once by fixing the minimum site at the start and permuting any ordered distinct sites larger than it. For each subset U accumulate activity g(U)=sum_{C support U}(w_A(C)-(-1)^|C|w_B(C)). Then G(empty)=1, G(S)=G(S minus {i})+sum_{U subset S includes i, |U|>=2} g(U)G(S minus U), for chosen least site i. Compare with H_A via the usual last-site Hamilton path DP. Since every cycle in a pack is either absent or the unique cycle containing i, this recursion counts the exact formula without orientation-factor ambiguity.

Three archive lenses: [interleaved staircase pair-sum recovery](https://github.com/eliottcassidy2000/math/commit/1038f495ca33ed0db1723e4d891c3cbdbbc130fd) separates literal bits from aggregate score; [pentagon cycle-space decomposition](https://github.com/eliottcassidy2000/math/commit/db5c7ce52974aa1f71820b7de020931f1483317b) distinguishes signed cancellation from physical disjointness; [blue/black parity register](https://github.com/eliottcassidy2000/math/commit/0e9755df2971f7bbd6369b058269455d9b392c85) suggests tracking the parity of the involved cycle components instead of just the total polynomial degree. The squarefree proof establishes the exact physical pack identity; those connections are methodological. No unrestricted Hamilton extremum or Chan-Pak coverage claim.

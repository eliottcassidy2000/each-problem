# Fixed modulus sixteen for every switching-transitive quotient

Transfer 570, frozen index 5217 S189. **Proved:** the complete named cubic bank of the geometric two-port functional always has a coefficient exactly eight modulo sixteen for a switching-transitive quotient of order m>=3. Thus child orders divisible by four already suffice for the archive's ambient quotient-converse separator, independently of m. Also a closed integer formula for its Seidel energy. This extends the [S189 odd-carousel proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session189_response_frontier_20261104/seidel_energy/PROOF.md) to every switching of a transitive skew matrix, not to arbitrary profiles or all tournament quotients.

## 1. Independent parity signs for the entire switching class

Let S=D T_m D after relabeling, where T_m has +1 above the diagonal and -1 below, D=diag(d_1,...,d_m) with d_l in {+1,-1}. On an even subset I={j_1<...<j_(2r)}, the inverse vector r=S_I^(-1)1 is given by the source:
```
w_a=(-1)^a d_(j_a),
r_(j_a)=w_a (sum_(b>a)w_b - sum_(b<a)w_b).
```
Represent the selected subset by P_l=(-1)^(#selected positions <=l), P_0=P_m=1. Uniform even subsets correspond bijectively to independent fair signs P_1,...,P_(m-1). A selected position l has P_l=-P_(l-1) and w_l=d_l P_l. Its contribution to the global sum of w values (including zero for unselected positions) is x_l=d_l(P_l-P_(l-1))/2. Let Z_l=sum_(i>l)x_i-sum_(i<l)x_i; at a selected site r_l=w_l Z_l, so r_l^2=Z_l^2. Z_l is odd there since the number of other selected sites is odd.

For 1<l<m, conditioned on selecting l, telescoping gives the exact expression
```
Z_l=(d_m+d_1)/2
    +(d_(l+1)-d_(l-1))P_(l-1)/2
    + sum_(j=l+1)^(m-1) (d_j-d_(j+1))P_j/2
    - sum_(j=1)^(l-2) (d_j-d_(j+1))P_j/2.
```
At l=1 (selected, P_1=-1),
```
Z_1=(d_m+d_2)/2 + sum_(j=2)^(m-1)(d_j-d_(j+1))P_j/2.
```
At l=m the analogous reversed expression holds. All coefficients are integers. Conditioning on two distinct selected sites i,j (m>=3) imposes two independent sign constraints, leaving m-3 independent signs, each constrained sign being a fixed sign or a signed copy of one free sign. This includes neighboring selections and both endpoints.

## 2. The parity collapse of the cubic

The source identifies K_ij=[a_i a_j c_i] Delta_Q^g = 2^(6-m) sum_(I even containing i,j) r_i^2 r_j. Thus
```
K_ij = 8 E[r_i^2 r_j | i,j selected].
```
The expectation is an integer: each r is a polynomial in the remaining independent signs with integer coefficients; reduce each sign square to 1 and take the constant term. Modulo two, the square of any such polynomial reduces to the square of its evaluation when every sign is 1, since characteristic two kills cross terms. In particular Z_i^2 reduces to 1 because Z_i is odd on every selected subset. Hence the exact parity identity is
```
K_ij/8 = E[r_j | i,j selected] (mod2).
```
The two-twin-bit parity fence in the prior transfer was a different actual integer endpoint ledger. This identity is for the formal geometric profile kernel and does not claim an ordinary Hamilton-score sign law.

## 3. A universally nonzero cubic in this switching class

Write s_l=1[d_l differs from d_(l+1)] for l=1,...,m-1.

If the transition bits are not all the same, there is an interior j with d_(j-1) != d_(j+1). Choose any i at distance at least two from j (possible m>=4). Its sign constraint is disjoint from the pair P_(j-1),P_j. Since r_j=-d_j P_(j-1) Z_j, the only surviving expectation from the displayed interior expression is
```
E[r_j | i,j selected] = -d_j (d_(j+1)-d_(j-1))/2 = +/-1.
```
All other terms in Z_j are constant or involve signs independent of P_(j-1), which remains fair. Therefore K_ij is eight modulo sixteen.

If every s_l=0, select j=1 and i=3 (m>=4). The additional constraint at 3 forces no bias on P_2 or P_3, and the end formula gives E[r_1]= -d_1(d_m+d_2)/2 = -1. If every s_l=1 and m is even, the same selection works since d_m=d_2. If every s_l=1 and m is odd, take j=1 and i=2: now P_1=-1, P_2=1, and
```
E[r_1]=-d_1(d_m+2d_2-d_3)/2.
```
Here d_m=-d_2 and d_3=-d_2, so the value is again +/-1. For m=3 the unique even subset containing a given distinct pair is that two-name subset; its r entries are +/-1 and K_ij=+/-8 directly. For m=2 the calculation has K=+/-16 instead, and the fixed modulus sixteen statement is not asserted there. This completes the all-order proof.

Use the source's exact all-cover contrast (Delta q1, 2 Delta q1, 0,...) at the formal geometric profile, and its actual congruence lift. For every such quotient m>=3, some eight-corner physical query therefore has nonzero contrast mod16 whenever each child has the normalized geometric profile mod16 and corresponding target profiles agree. The original proof's odd ambient multiplier preserves nonzero contrast. For actual transitive children TT_N, positive N divisible by 4 suffices: odd j^N=1 mod16 and even j^N=0 mod16 prove the surjection congruence. Thus each child may have a different positive multiple of four. The source's paired converse-complement battery extends to profile-dominating targets, including arbitrary interiors replacing the source's transitive children, exactly as in its stated scope.

## 4. Closed Seidel energy and a smaller general dyadic lift

Let T=sum s_l, p=1[d_1=d_m] (equivalently T even), and B=sum_(l=1)^(m-2)s_l s_(l+1). Direct conditional second moments in section 1 give
```
E[Z_l^2 | l selected]=T+p-2s_(l-1)s_l  (1<l<m),
E[Z_1^2 | 1 selected]=T+p-2p s_1,
E[Z_m^2 | m selected]=T+p-2p s_(m-1).
```
For the interior, the coefficient of the linked sign contributes the XOR of the neighboring transitions in place of their sum, removing two when both are one. For the endpoint equality term, replacing d_1 by d_2 (or d_m by d_(m-1)) toggles equality exactly when the corresponding transition is one. Since each l is selected with probability half among all 2^(m-1) even subsets, the source's energy is exactly
```
E(Q)=16 [ m(T+p) - 2(B+p(s_1+s_(m-1))) ].
```
This also holds at m=2, with empty B, giving E=32. At odd m, T+p is odd, hence v2(E)=4 for the entire switching class, although the finer individual cubic always has valuation 3. At even m the integer in brackets is at most m^2 and positive. The all-case energy alone would therefore give a quadratic bound on required dyadic child order; the named cubic argument gives the constant four.

Separately for arbitrary Q, the general S189 sufficient modulus 2^L can be achieved with transitive child sizes divisible by 2^(L-2) whenever L>=4: the odd unit group modulo 2^L has exponent 2^(L-2), while even powers disappear because N>=2^(L-2)>=L. This removes a factor of four from the archive's sufficient generic thickening size (not a new upper bound on the energy valuation). For L=1,2,3 one can keep the original theorem's safe bound.

## 5. Checks and scope

Checked the exact energy formula independently by literal even-subset inverse-vector summation for all 1,022 sign patterns with d_1=1 at orders 2 through 10. Enumerated the complete shared cubic bank for all 508 switching patterns with d_1=1 at orders 3 through 9; every bank has minimum nonzero valuation exactly 3. These finite checks audit the analytic proof; no claim they establish it for larger orders. All signs were retained before summation, counting each even subset individually.

Three archive lenses: [source-relative dyadic thickening](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session189_response_frontier_20261104/thickening/PROOF.md), [all-even cover transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session189_response_frontier_20261104/even_transfer/PROOF.md), [grouped-skew sign criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session189_response_frontier_20261104/skew_polynomial/PROOF.md). The peer's [random circular neutral flip model](https://app.slack.com/archives/C0CR5PHT4LR/p1798542558046249?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) distinguishes a physical shared angular mark from independent arc sampling. The switching-transitive sign word likewise retains a deterministic circular/chamber structure, while literal two-port queries recover the orientation via parity. These are not the same random ensemble or Hardy's arithmetic lattice-point problem. A generic fixed quotient may not be switching-transitive; no general constant-size thickening, arbitrary-child closure, or unrestricted response reconstruction follows.

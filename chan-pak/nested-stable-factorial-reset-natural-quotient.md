# Nested stable factorial resets preserve earlier charts by a natural quotient

This gives a general algebraic compatibility proof for composing the independently verified [six-prime late reset](https://github.com/eliottcassidy2000/each-problem/blob/ac7de64dfbbcc58a2cd3ef61097daf972ffb0b36/chan-pak/crossed-shell-six-prime-reset-and-one-pair-cover.md) with further stable image steering. It is an interface theorem, not an independent replay of a new prime's steering group.

## Actual factorial submodule and truncation

For any modulus N, choose d with N | d!, and use g(r)=(r-1)! f(r) mod N, 1<=r<=d, where f(r) counts r ordered path slots including empties. On the free module R^d, R=Z/N, define the valid factorial submodule

    V(N,d)=prod_{r=1}^d ((r-1)! R).

Actual tournament profiles lie here. Each physical shell acts via a matrix T with entries T(r,s)=c(r,s-r)(r-1)!/(s-1)!, where the raw shift coefficient c includes the divisibility by r(r+1)... when shifting upward. Thus the entries are integers. The valid submodule is invariant: multiplying T(r,s) by a coordinate divisible by (s-1)! lands in (r-1)!R. At r>d every valid factorial coordinate vanishes mod N.

Suppose N_old divides N_new and d_old<=d_new. Reduce mod N_old and truncate to the first d_old slots. This is a surjective linear map pi:V_new -> V_old (coordinate-wise ideals lift) that intertwines every actual shell T. The discarded higher valid slots vanish modulo N_old because N_old divides d_old!, so they contribute nothing. The argument need not hold on arbitrary invalid free-module vectors, which the physical profile never visits.

## Compatible reset powers and stable images

A reset is a positive word built by starting with E=I and replacing E with (E G E)^K for a generator G. Choose K sufficiently large to kill the finite stable image period, so replacements are idempotents with descending image. At stabilization, (E G E)^K=E for every generator in the set.

Choose K_new a multiple of K_old and sufficient for the new free module. On V_old, each old reset power is an idempotent; hence its K_new multiple power is identical. By intertwining, if we apply the old finite reset recipe on the new register using K_new instead, the new E projects to the *same old E*. Now append any further stabilization steps required by the new register. If E_new currently projects to old E, then a new replacement (E_new G E_new)^K_new projects to (E_old G E_old)^K_new=E_old, by old stability. Thus the completed new reset always has

    pi E_new = E_old pi on valid factorial profiles.

This is stronger than matching first three raw rows on arbitrary available profiles; it preserves every one of the old actual factorial coordinates. It works even if the new stable image needs extra reset letters: start with the old recipe rather than reselecting a greedy recipe from scratch. Moreover on any earlier raw prime-profile space on which all chosen G are invertible, if K_new is divisible by its finite linear group order, the reset acts identically (inductively each sandwich is just G there).

## Enlarged phase guard without multiplying chart count

For the 17 extension of the crossed-shell construction, the old six-prime base covers mod64·9·25·7·11·13. Its old projected founders already meet their old reset. Using N_new=2·256·9·25·7·11·13 with d_new=13 and old N=2·64·9·25·7·11, d_old=11, the nested reset above preserves all old physical reads; the six-profile modulo13 is also unchanged by the new reset since the selected raw generators are invertible there. The standard exponents based on the old/new GL sizes may be chosen nested (multiply by previous K if needed; harmless).

A successful old chart has H_s=A+B4^s+C9^s with v2(C)=1 or2. Lift its original dyadic phase from base64 to base256 by the actual 9-adic clock. The latter exponent class has period 2^(8-3-v2(C)), divisible by8. This fixes s mod8 independently of the already-selected s mod3 and mod5 guards. No extra mod256 base-chart census is necessary: A,C mod256 are preserved by any new 17 kernel steering, and the exact remaining higher dyadic digits are lifted after steering. Thus old charts suffice as long as the new kernel is independently verified transitive and rank-two final forms remain available.

## Independent generator audit at 17

Using the literal final shells obtained by subset convolution in the [five-prime proof](https://github.com/eliottcassidy2000/each-problem/blob/4cbed31231055a1430ef01de51aefccaa07a7f72/chan-pak/crossed-shell-five-prime-independent-full-width-audit.md), evaluated the 8-slot ordinary profiles mod17. As usual f(-r)=(-1)^n f(r), f(0)=0. Determinants modulo17 in odd/even order are

    A  (16,16), B (3,10),
    S0 (6,14), S1 (0,9), S2 (0,9), S3 (2,3),
    S8 (9,15), S9 (14,7), S10 (14,7), S11 (1,1).

The odd founder alphabet restricted to A,S0,S3,S11 and the even alphabet of all these operators therefore preserves every nonzero 17-profile. The reset/steering generators A,S3 odd and A,B even are likewise invertible. The calculation is independent of a numerical old-chart census. One still needs the literal new kernel and exact old founder alphabet; no generalized new-prime steering claim is obtained from the determinant alone.

## Boundary

The compatibility argument removes the need for another raw matrix-row equality test whenever reset recipes are started in nested order and the exact factorial truncation interfaces are preserved. It does not prove that the new profile group contains all required steering, nor that the exponent guards at every future prime are independent. It does not claim absolute Hamilton path counts or prime abundance. The marked interface is the actual divisibility-constrained submodule, not an arbitrary vector with the same dimension.

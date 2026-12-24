# S92: sharp universal cyclotomic divisibility, at every odd prime power

Rotation 496. [Historical S92 script](https://github.com/eliottcassidy2000/math/commit/24716b78bdee8283478208c700f20842ac8990a0) invokes the older [THM-085 cube-root mod-9 claim](https://github.com/eliottcassidy2000/math/commit/604ead086b406da6b31b6b4f755804548480d5fa). We replace the single threshold with the optimal all-size, all-odd-prime-power valuation. We distinguish arithmetic evaluation from unproved absolute-shtuka gluing.

For an n-site tournament T, let F_T(z)=sum over vertex listings z^(number of forward adjacent arcs), and E_n(z)=F_TT(z). Let p be odd, a>=1, zeta a primitive p^a-th root, lambda=zeta−1, and v_lambda normalized by v_lambda(lambda)=1.

**Theorem.** The exact minimum over all tournaments on n>=1 vertices of v_lambda(F_T(zeta)) is n−R, with R the greatest integer congruent to n modulo 2 not exceeding:
- for a=1: max_{1<=k<=n} s_p(k), the maximum base-p digit sum;
- for a>=2: min(n,p−1).

Thus the maximal rational-prime-power divisor valid for all boards in Z[zeta] is p^floor((n−R)/phi(p^a)). In particular at a=1,p=3 the sharp ordinary 3-adic divisor exponent is
- n even: n/2−floor(log_3(n+1));
- n odd: (n−1)/2−floor(log_3((n+1)/2)).
The logs mean exact integer power cutoffs. Hence mod 27 is universal first at n=9 (the minimum remains >=3 thereafter), and mod 81 first at n=11. Neither follows just from the archived first three Taylor coefficients.

## Universal lower bound

Expanding each adjacent forward factor as 1+(z−1) gives
F_T(z)=sum_{j=0}^{n−1} (n−j)! L_j(T)(z−1)^j,
where L_j is the number of unordered spanning directed path covers with j edges: select the directed components and order the n−j components arbitrarily. Isolated vertices are components. In particular every coefficient of lambda^j has the factor (n−j)!.

The prime-power cyclotomic polynomial Phi_(p^a)(1+X) is Eisenstein at p (constant p, monic of degree D=phi(p^a), all lower coefficients divisible by p by reduction mod p), so v_lambda(p)=D and the residue field is F_p. Put k=n−j. For a=1 Legendre's formula gives
v_lambda((n−j)! lambda^j)=n−k+(p−1)v_p(k!)=n−s_p(k).
For a>=2 the same expression is n−k+D v_p(k!); for k<p it is n−k. For k>=p use t=floor(k/p)>=1, D>=p(p−1), k<=pt+p−1, to obtain at least n−(p−1). Thus on either branch the valuation is at least n minus the displayed bound.

Finally F_T is reciprocal of degree n−1 (listing reversal sends ascents to descents). Multiplying F_T(zeta) by a suitable power of zeta makes it fixed by complex conjugation, because 2 is invertible modulo p^a. Conjugation fixes the residue field and sends lambda to −lambda mod lambda². A nonzero conjugation-fixed value must have even valuation: if the leading unit were at odd valuation, its residue would equal its negative in F_p. Rounding the lower bound up to even gives n−R.

## Sharpness on actual tournaments

At a=1 choose the smallest positive integer m of base-p digit sum R. Greedy filling of least significant digits gives m=(r+1)p^b−1 where R=b(p−1)+r, 0<=r<p−1. This m<=n since the smallest integer for a digit sum grows monotonically and R<=max digit sum attained by some k<=n. Also m congruent to R modulo 2, since p is odd. Every positive k<m has strictly smaller digit sum than R. The Taylor term j=0 of E_m is m! with exact lambda valuation m−R, and every other term has larger valuation; hence E_m(zeta) has valuation exactly m−R. At a>=2 instead take m=R, which is positive and <p (including n<p) and E_m(zeta) is a unit because E_m(1)=m! is a unit. Again (zeta−1)^(n−m) E_m(zeta) has exact valuation n−R.

To turn this into a physical evaluation, use the [exact odd-cycle defect transform](https://github.com/eliottcassidy2000/each-problem/commit/20f841d40a0adb7a4665902ee3a4558b47687994):
F_T(z)=sum_d B_d(T) (z−1)^(2d) E_(n−2d)(z), where B_d sums weights 2^c over disjoint odd-cycle packs of defect d. Define Y_d=lambda^(2d) E_(n−2d)(zeta). Take T_0 transitive and T_d (d>=1) to be a transitive body of order 2d+1 with only the extreme arc reversed, ordinal-padded by n−2d−1 singletons. Every cycle uses the reversed arc. Odd cycles of size 2j+1 are counted by C(2d−1,2j−1), so B_j=2*C(2d−1,2j−1) for 1<=j<=d, B_0=1, no higher terms. The matrix taking the Y_d's to F_{T_d} values is triangular with diagonal 1,2,2,..., a unit determinant at every odd p. Consequently the span over the local ring equals the span of all Y_d's. In particular Y_((n−m)/2) has exact valuation n−R and some physical T_d in this bank achieves the lower bound. No assertion of sharpness for strongly connected tournaments, since the padding is ordinal.

This also supplies a finite witness bank of floor((n−1)/2)+1 tournaments for the universal valuation, rather than enumerating all tournaments.

## Arithmetic replay and connections

Exact Eulerian polynomials via recurrence E(n,k)=(k+1)E(n−1,k)+(n−k)E(n−1,k−1). Substitute z=1+X and reduce modulo Phi_(p^a)(1+X); read v=min_i(D*v_p(coefficient_i)+i), since the summands have distinct residues i modulo D. Compare min_d (2d+v(E_(n−2d))) against n−R. All 600 cases p=3,5,7,11,13,17 and n=1..100 at a=1; all 300 cases p=3,5,7, a=2,3 and n=1..50 agree. The theorem is analytic/algebraic and does not rely on this finite check.

- [Prime-power circumference cyclotomic jet](https://github.com/eliottcassidy2000/math/commit/a58374bd15dfc8a5570f10918febbd463905cc61): named ramified jets are not independent evaluations, so the uniformizer valuation rather than a naive CRT is essential.
- [Visible support-rank cyclotomic jet](https://github.com/eliottcassidy2000/math/commit/7a8f599b9a51347236f82c44db5e523d3643a9c1): support grading separates the exact diagonal test from a dimension analogy.
- [Factorial digit threshold for Pascal slack amplitude](https://github.com/eliottcassidy2000/math/commit/a0a617310d99386b9f06f73943be5875e41f13d2): the first active digit determines sharpness; here Legendre's sum and the first maximum digit register play that role in a completely different arithmetic model.
- [Peer centered cumulant/defect transform](https://github.com/eliottcassidy2000/each-problem/commit/aea521fcf4827a7714fe6c837795dbc685a4e6ae) establishes the real formal series via the same defect coordinates. The present valuation proof keeps the integral physical basis.
- [Atlas clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md) distinguishes root order from integral divisibility.

S92 contains exploratory comparisons, not proofs of numerical coincidences: the spectral Paley construction at 5 or 13 is not the usual Paley tournament, which needs q=3 mod4; an automorphism of order 13 on five sites is impossible since 13 does not divide 5!. These corrections do not assert a new Hamilton extremal theorem. Next ask whether the strong-only or fixed-score valuation minimum changes, and whether there is a similarly sharp mixed-conductor result. No unrestricted Chan–Pak, Gilbreath, or Frobenius descent theorem.

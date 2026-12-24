# S326: full nonempty-cover order persists through NINE base-four splits

Source [S326 slot carry inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session326_exact_source_profiles_20261114/SLOT_CARRY_INVERSE.md). At fixed (n,H,Q2) the arithmetic nonnegative-coefficient relaxation gives split vectors u_j with sum t=(S−G)/3. The source proves a full componentwise nonempty-cover ordering at t=1. We extend the same obstruction through t=9, without requiring that every relaxed response is physically realized.

Let two distinct feasible vectors u,v have the same slack t<=9, indexed by denomination 4^j, j>=1. Write
    P(x)=Σ_j(v_j−u_j)x^(j−1).
Swap u,v if necessary so the leading coefficient of P is positive. P(1)=0; the two slot polynomials differ by
    Q_u(z)−Q_v(z)=2 z^δ (z²−4) P(z²).
Indeed a split of a coin at level j replaces z^(2j) by 4 z^(2j−2); the signs agree with the archive first-split formula. With R(x)=P(x)/(x−1), we get
    Q_u−Q_v=z(z−1)(z−2)g(z),
    g(z)=2z^(δ−1)(z+1)(z+2) R(z²).
Here g is written as a polynomial of z itself (not shifted). Its coefficients after shift z=3 are all nonnegative, with positive leading term, as proved next.

Write R(x)=Σ_{i=0}^d r_i x^i. Coefficients are ascending-index upper cumulative sums of P; r_d>=1. Every negative r_i has |r_i|<=t−1: the total negative mass of P is <=t, but the upper partial sum always includes the positive leading term. Thus for each coefficient of y^s in R((3+y)^2), compare the contribution of the leading r_d(3+y)^(2d) to all lower negative contributions. For s<=2i, binom(2i,s)<=binom(2d,s); multiplying powers of 3 yields relative weight <=9^(i−d). Consequently the ratio lost is <= (t−1)Σ_(j=1)^d 9^(-j) < (t−1)/8 <=1. Terms with s>2i contribute zero. Every coefficient through degree 2d is therefore positive. Multiplication by 2(3+y)^(δ−1)(4+y)(5+y) preserves positivity. This proves g(3+y) has strictly positive coefficients through its degree.

For F_m ordered nonempty m-covers, the falling-factorial extraction gives
    F_m(u)-F_m(v) = m(m−1)(m−2) Δ^(m−3) g(3)  (m>=3).
Since g(3+y) has positive coefficients, the difference is strictly positive for 3<=m<=deg(Q_u−Q_v), zero for larger m; F1,F2 tie. This proves total order in the entire physically interpretable cover response at every slack t<=9. Any common homogeneous context with nonnegative itinerary weights cannot reverse the sign or restore equality after strict separation, just as in S319. There may still be equal full profiles from nonisomorphic cores when u=v.

## The order cannot hold at all slacks: a literal arithmetic crossing at t=14
Take r=4, a=(a0,...,a4)=(0,1,2,3,10), valid bounded greedy digits. Two feasible split vectors (u1,...,u4)=(9,2,0,3) and (v1,...,v4)=(0,2,10,2) both have slack14: each satisfies u_j<=a_j+4u_(j+1) and the corresponding v inequalities. They have identical H and Q2 in the relaxation. Their signed split polynomial is, up to overall sign, P(x)=x^3−10x²+9. At x=9 it is negative, at x=16 positive. Therefore Q3 and Q4 differences are opposite; F3 diff equals Q3 diff and F4 diff=Q4 diff−4Q3 diff also has opposite sign. This gives genuinely incomparable ordered-cover profiles in the nonnegative-coefficient carry cone. It does NOT assert either specific polynomial is realizable by a tournament. Physical constraints such as triangle lower bounds and Busch may eliminate these examples; the distinction between analytic and physical crossing is important. The minimum possible crossing slack in the full feasible cone between 10 and14 is left open here.

Sign check: Q_u−Q_v=2z^δ(z²−4) Σ(v−u) z^(2j−2). Thus if P positive for large x the cover differences point in that same direction. Exact sign is fixed by the leading split polynomial, not by the order of enumeration.

Crosslinks: S319 irreversible cover dominance, S321 four-visit obstruction, S325 binary seam fractal, S317 same-count continuation menu. Nine layers of mathematical slack are still rigid enough that a target-selected native equalizer must change its higher state or leave the low-slack fiber.

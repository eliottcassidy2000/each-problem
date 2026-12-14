# Type II short bank: growing-height rational patches cannot beat the fixed slope

**Claim.** Fix m≥4 and p>mK² prime. For every row 1≤Y≤K suppose there is a reduced signed rational u/v, v>0 and u≠0, with max(|u|,v)≤H and vp≡u mod (mY−1). Choices may depend arbitrarily on Y, K and p, and the menu may contain **every** fraction of that height. If log(2H)=o((log K)^(1/3)), the number of Type II witnesses with smaller scaled denominator Y≤K is at most (1+1/m)K+o(K), uniformly. For m=4 this is the sharp 5K/4 slope under the total labeling hypothesis, not an unconditional bound for #242.

This extends the [finite-menu theorem](https://github.com/eliottcassidy2000/math/blob/c654d72463bc37f8d992a2d77c8c362f4d2110b4/research/erdos_straus_finite_rational_menu_rigidity_20261214.md) with the same [square-divisor rays](https://github.com/eliottcassidy2000/each-problem/blob/d8239f57f0f6e857152efc75a0a60d48b1b4bf89/erdos-242/short-type-ii-rational-bank-square-divisor-rays.md). The [divisor-symmetry atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/713f8e18da3beec7854a74209563f2c82745e54d/concepts/divisor-symmetry-unit-quotient/README.md) isolates the primitive ratio and the quotient as separate marks. The crucial change here is to use one shared modulus to glue labels, then count on the exceptional rows **along each arithmetic ray**, not multiply their density by a maximum row count that grows with H.

## One fixed chart except for small rows or a large prime factor

Put T=max(m,2H²), and choose prime Q in (T,2T] by [Bertrand's postulate](https://www.renyi.hu/~p_erdos/1932-01.pdf). A shared divisor d>T of two row moduli forces the labels equal: d divides their cross determinant, whose absolute value is at most 2H². This uses no inversion of v.

All rows whose modulus is divisible by Q thus share a label ρ. If a row has any divisor d of its modulus in (T,K/Q], it shares ρ: if Q divides d the conclusion is immediate; otherwise CRT supplies a row of index at most Qd≤K whose modulus is divisible by both Q and d. Crucially, the intermediate row has a label too. If D=mY−1>T has no such divisor, it must have a prime factor q>K/(TQ). Otherwise multiply prime factors one at a time, including repetitions, and the first product exceeding T is at most K/Q. Consequently all non-ρ rows have D≤T or D=q e, with e≤mTQ=O_m(H⁴).

In particular there are only O_m(H² + K log(2H)/log K) potentially exceptional rows in the stated regime (the ray bound below with d=1). A direct finite cross-check of the divisor/large-prime dichotomy covered 124,607 rows for m=4,...,8 and H≤12.

## Count witnesses on the exceptional rows

The [Jiang window parametrization](https://arxiv.org/html/2609.09204v1#S6) gives a unique (a,c,h) with Y=ach, gcd(a,c)=1 and va+uc=j(mY−1) on its labeled row. Even if v is not invertible at this row, actual witnesses inject into these candidates, which is all the upper bound needs.

By the square-divisor classification every nonresonant candidate has Y≤B=O_m(H³), uniformly over ALL labels of height H. The rows with D≤T can also be included in this bound after enlarging B. Their contribution, counting actual witnesses rather than summing over label choices, is O_m(H⁹): on each row there are at most Y² choices of (a,c), and the original prime congruence reconstructs at most one witness for each pair.

The remaining candidates lie on rays Y=d z (a coprimality condition on z may be dropped for the exceptional count):
- for quotient zero, d=|u|v, with |u|,v≤H;
- for a square-divisor ray, d=a h or c h, with a h≤H or c h≤H respectively, since its label magnitude or denominator is m a²h or m c²h.

For a fixed ray and D=q e, the prime q satisfies q≤mK/e and e q≡−1 mod (md). This forces e coprime to md. By [Montgomery–Vaughan's Brun–Titchmarsh inequality](https://www.cambridge.org/core/journals/mathematika/article/abs/large-sieve/2B0269C6D6662EED351C6C06AA8D62ED), the number of possibilities is O_m(K/(e φ(md) log K)): indeed e≤O_m(H⁴), d≤H², hence log((mK/e)/(md)) is comparable to log K. Each such prime gives at most one row on this ray. Sum over e to get O_m(K log(2H)/(φ(md) log K)).

Now sum over all possible rays, **including their multiplicity across labels**, since this bounds arbitrary choices of patches. In either family d is a product of two integers ≤H (with at most two signs of square-ray orientation). Using φ(mxy)≥φ(x)φ(y) and sum_(r≤H) 1/φ(r)=O(log(2H)), the total reciprocal-totient weight is O(log²(2H)). For the latter bound, expand r/φ(r)=sum_(b|r) μ²(b)/φ(b); the series sum_b μ²(b)/(bφ(b)) converges by its Euler product. Thus all exceptional rows contribute O_m(H⁹ + K log³(2H)/log K) witnesses.

On the common label the total from its rays, enlarged to the entire window, is bounded by (1+1/m)K+O_m(H): use the exact slope and count the coprime residuals by inclusion–exclusion, whose error summed over a²|Q' is at most sum_(a≤√H) a=O(H) (Q' is the square-ray parameter, not the CRT anchor Q). This yields the claimed uniform bound. The slope is attained by the singleton −m along prime congruence classes, as in the previous note.

**Remaining gap.** There must be a bounded-height rational chart on every row for the CRT gluing step. Sparse holes could hit the linking rows; an arbitrary prime need not produce these low-height labels. The theorem provides a quantitative barrier to one proof strategy, not to existence of a Type II decomposition in the full window.

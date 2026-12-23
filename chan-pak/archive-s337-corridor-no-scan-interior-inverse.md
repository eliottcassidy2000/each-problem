# S337: one valuation decodes the interior of a tribonacci corridor

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/ZERO_CORRIDOR.md). Fix the named corridor q, with positive coefficients (e,f,g). The source scans sum exponents to solve N=e+f(2^a+2^b)+g2^(a+b). The interior has a faster exact inverse and an asymptotic census that counts actual targets rather than parameter pairs.

Normalize 1≤a<b and put L=v₂(f)−v₂(g). If b>L, then

    (N−e)/2^a = f(1+2^(b−a)) + g2^b

has valuation exactly v₂(f): the first summand has that valuation and the second strictly exceeds it. Therefore

    a=v₂(N−e)−v₂(f),
    2^b=(N−e−f2^a)/(f+g2^a).

The power-of-two, order and valuation guards certify the answer in one candidate. This proves injectivity on the guarded off-diagonal subchart for each fixed q; it does not assume distinct q have disjoint target sets. On the diagonal a=b solve the single strictly increasing quadratic in 2^a. In the excluded strip b≤L, each known b gives at most one a by the affine formula. The full inverse at fixed q therefore needs at most max(L,0)+2 candidate tests, independently of target size. All coefficients are tribonacci sequences with positive initial rows, so only O(log N) choices of q remain; a uniform complexity improvement in q would additionally require a valuation bound on f/g.

For fixed q, the distinct count of targets at height at most X is

    (log X)^2 / (4(log 2)^2) + O_q(log X).

Indeed g2^(a+b) ≤ N ≤ (e+2f+g)2^(a+b) and the normalized pairs with a<b fill one half of the exponent triangle up to its diagonal and an O_q(1)-wide edge strip. The guarded interior is injective; the diagonal has O(log X) points and the excluded b strip is finite. Thus ambiguity of the remaining boundaries does not affect the leading count. This extends S336's guarded target decoding, but reads the lower *power of two* itself rather than the other prime exponent.

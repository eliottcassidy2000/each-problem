# Erdős #600: partial doubling and long intervals of large adjacent gaps

Write F_b(n) for the maximum number of edges in a graph of order n in which each edge belongs to 1 through b triangles. Put a_b(n)=F_b(n)/n² and g_b(n)=F_(2b)(n)−F_b(n). The [doubling theorem](https://github.com/eliottcassidy2000/math/blob/81c9dcd4f7ec26b394bf906b37d584aaee8adb1f/research/erdos600_dyadic_scale_averaged_gap_20261214.md) finds nearly quadratic gaps infinitely often on doubling scales. Two changes extend it:

1. For every m≤n≤2m, m≥3, set k=n−m. Then
```
F_(2b)(n) ≥ F_b(m) · [(n/m)²−k(m−k)/(m²(m−1))].
```
2. For every fixed b and every ε>0, on every integer sequence with fixed lower growth factor 1+δ>1 and upper growth factor 2, there are arbitrarily large orders n with g_b(n)>n^(2−ε). In fact there are arbitrarily large intervals of consecutive sizes of length at least n^(1−ε) near n on which the whole gap is ≥(size)^(2−ε). For b=1 the gap is the first adjacent-cap gap of [Erdős #600](https://www.erdosproblems.com/600). For b>1 it is the total across b consecutive caps.

## A fixed-size random partial twin set

Choose a uniform k-subset of the old vertices and replace just its members by two independent twins. Every old edge is now between two nonempty parts and has one or two pages per old page, so no edge loses coverage and the cap is at most 2b. Let I_x indicate the chosen vertices. An old edge xy contributes (1+I_x)(1+I_y) new edges. Its expectation is 1+2k/m+k(k−1)/(m(m−1)), which is exactly the displayed expression. Taking the best subset proves the bound. Equivalently, the larger-cap density at n sees the maximum of the smaller-cap densities throughout [ceil(n/2),n], up to a relative O(1/n) correction, not just at floor(n/2).

Suppose g_b(n_j)≤n_j^(2−ε) eventually on an increasing sequence as above, and apply the inequality with m=n_j and n=n_(j+1). It gives
```
a_b(n_j) − a_b(n_(j+1)) ≤ O(1/n_j) + n_(j+1)^(-ε).
```
Sum along the tail. The Ruzsa–Szemerédi removal bound makes a_b tend to zero for fixed b; the geometric growth makes the right-hand tail O(n_j^(−min(1,ε))). But a_b≥a_1=n^(−o(1)) as a lower bound, by the [Ruzsa–Szemerédi construction from Behrend sets](https://www.renyi.hu/~p_erdos/1987-28.pdf). This is a contradiction. The constants in this argument do not bound how long the first large gap can take to appear.

## Witness sampling spreads one large gap to neighboring orders

For every old edge mark one of its triangle witnesses. Sample a uniform m-subset at order n and keep the union of all chosen witness triangles that survive. Every retained edge still has a triangle, no book grows, and at least the sampled fraction (m)_3/(n)_3 of the old edges survives in expectation. Thus F_c(m)≥[(m)_3/(n)_3]F_c(n) for any cap c and m≤n. Also F_c is nondecreasing by adding isolates. For |h|≤n/4 and n≥8, use these inequalities on the appropriate side of n; they give
```
g_b(n+h) ≥ g_b(n) − 10 |h| F_(2b)(n)/n .
```
For h<0 use the sampling lower bound on F_(2b)(n+h) and monotonicity for F_b. For h>0 use monotonicity for F_(2b) and invert the sampling bound for F_b. The constant 10 follows by bounding the change in (x)_3/(n)_3 over the stated interval, or by expanding the three factors. Therefore the gap remains ≥g_b(n)/2 throughout radius floor(n g_b(n)/(20 F_(2b)(n))). Use the preceding large-gap result with ε/2 and F_(2b)(n)≤n²/2; the radius and the gap both dominate the asserted exponents after absorbing constants.

This is a stability statement for intervals of favorable sizes. It still allows arbitrarily long intervening ranges of bad sizes and does not resolve either #600 assertion. The adjacent-cap fixed-order obstruction and the larger-order volume transfer remain different tests.

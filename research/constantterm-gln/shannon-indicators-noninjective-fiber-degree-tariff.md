# GLN Indicators: polynomial degree cost of a nonunique fiber

Full source read: [Indicators.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Indicators.lean). No Lean kernel replay. The source's sum_ind_uniq and sum_place preserve mass through unique witnesses. Here is a sharp extension for polynomial weights on nonunique fibers.

Let L:F_q^N→F_q^r be a surjective linear map, q a prime power, d=N−r. A polynomial W is an unbiased fiber selector if ∑_(Lx=y) W(x)=1 in F_q for every y. Then its total degree is at least d(q−1), and this is attained. Consequently ∑_x W(x)f(Lx)=∑_y f(y) for any f.

Choose a linear splitting x=S y+K z, z∈F_q^d. For fixed y, a monomial in W(Sy+Kz) sums to zero unless every z exponent is a positive multiple of q−1: the constant sum q=0, and for positive j the power sum is zero unless q−1 divides j, when it is −1. Degree below d(q−1) therefore gives zero, a contradiction. Conversely choose linear ℓ_i extracting z. The weight ∏_i(1−ℓ_i(x)^(q−1)) is the literal z=0 indicator, so its sum in each fiber is one, with degree d(q−1). The lower bound applies even to arbitrary signed polynomial weights, not just indicators.

At the critical degree its coefficient of z_1^(q−1)⋯z_d^(q−1) after splitting is (−1)^d: all other monomials integrate to zero, and any y-dependence on this coefficient would exceed the degree budget. A single mixed coefficient recovers the actual summed register.

For R=Z/p^e and splitting with fiber coordinates restricted to explicit representatives 0,…,p−1, the lower bound follows by reduction mod p and is attained by ∏_i∏_{a=1}^{p−1}(z_i−a)/(−a), which is the exact zero indicator on those representatives since denominators are units. This is not the unrestricted R-valued fiber case.

Compare [joint Kummer precision](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb), [GLN literal slot decoding](https://github.com/eliottcassidy2000/each-problem/commit/acfaf460d320b8ffd3eaef7f3afb6c6c205c841a), and [weighted digit bank](https://github.com/eliottcassidy2000/each-problem/commit/b62d105f358506a80e0385e09b2e5d4708abd648). Degree cost does not by itself imply a circuit or communication lower bound. No global comparator verification.

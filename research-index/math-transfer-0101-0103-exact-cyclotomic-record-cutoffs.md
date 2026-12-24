# Transfer 101–103: exact cyclotomic valuations at record digit sums

- [101, kind-pasteur S39b, literal session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67653): the order-eleven alleged second cyclic doubly regular tournament was not skew. The useful positive trace fact is that a directed closed four-walk in a tournament is a genuine four-cycle: loops and two-cycles are impossible. Do not extend the historical spectral-maximizer claim on the strength of that correction.
- [102, opus S31](https://github.com/eliottcassidy2000/math/commit/0e3faefad1a21ac09581c7d3af0b433784f8529b): the transitive master polynomial is an Eulerian polynomial in the ascent and descent weights, with an EGF giving its tangent specialization.
- [103, opus S32](https://github.com/eliottcassidy2000/math/commit/58b4b2f46cd558e454b6d052eb679f41d22e66e8): the bivariate deformation preserves the full integer forward-edge row. Corrections are palindromic and contribute zero to the total at x=1; their roots need not preserve Eulerian real-rootedness.

## Exactness without a search over tournaments

Let p be odd prime, ζ a primitive pth root, v(1−ζ)=1, and s_p the digit sum. The [packing and falling-factorial calculation](https://github.com/eliottcassidy2000/each-problem/commit/5abeba28b2cbed97570ec980fee976e0459fea02) writes F_T(ζ) as a sum of terms of valuation at least n−s_p(j), with 1≤j≤n; a term belonging to a nonempty odd-cycle packing has j≤n−2. Suppose s_p(n)>s_p(j) for all 1≤j<n. Exactly one term has the smallest valuation, namely j=n from the empty packing, with value n! ζ^(n−1). Therefore for **every** tournament of that order

    v(F_T(ζ)) = n−s_p(n),
    F_T(ζ)/(n! ζ^(n−1)) ≡ 1 mod (1−ζ).

Also v(F_T(ζ)−A_n(ζ))≥n−s_p(n)+2. The nonempty packing contributions give at least +1; the difference of the two palindromic polynomials is again palindromic of the same order, so multiplication by the matching root-of-unity phase makes its value real. Odd ramification valuations are excluded in that fixed field, and n−s_p(n) is even.

The strict record orders are exactly n=b p^a−1, with a≥0 and 2≤b≤p. Indeed, the first integer with digit sum D=(p−1)a+c, 1≤c≤p−1, puts p−1 in all a lower places and c in the next place. This is the smallest number attaining that digit sum because moving a unit of digit weight downward always lowers the integer when there is capacity below. Its value is (c+1)p^a−1. If a digit sum first attains a new maximum, it cannot skip one: consecutive digit sums increase by at most one.

## Infinitely many sharp eventual cutoffs at p=3

For any such ternary record n, with n≥2, set q=(n−s₃(n))/2. Every tournament at n has exact 3-divisibility valuation q for its primitive cube-root evaluation. At order n+1 the digit-sum maximum is unchanged: the record ends in 2 unless a=0 and n=1, and the n=2 case also has a carry. The uniform lower bound is now 2q+1 in the ramified valuation; the real-phase parity rounds it to 2q+2. The unrounded lower bound cannot decrease afterward, since the maximum digit sum grows by at most one per order. Thus the **least eventual order** forcing divisibility by 3^(q+1) is exactly n+1.

Examples (3-exponent, least eventual order): (1,3), (2,6), (3,9), (7,18), (11,27), (24,54), (38,81). The conclusion at each listed cutoff is sharp against every tournament one order earlier, not just a transitive example. Exponents between these certified cutoffs still need a first nonzero block calculation.

The atlas residue-tree entry separates factorial precision from the visible residue. Here the one record-height term cannot alias with a packing correction, giving a uniform leading residue rather than a fixed finite-reader guarantee. The group discussion on simultaneous cyclotomic clocks and Gauss's second-stage valuation provide the useful opposite tests: retaining an exact prime-power layer is not the same as just selecting an order.

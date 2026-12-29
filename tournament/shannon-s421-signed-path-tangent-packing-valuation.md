# S421: exact tangent transform and sharp 2-adic floor of signed Hamilton paths

Source: [S35c10, signed HP permanent](https://github.com/eliottcassidy2000/math/commit/43fc93060744978157d656d0fddb2dc17af5e6e1). This repairs the archived divisibility/conjectural zero behavior for odd orders, rather than claiming ordinary Hamilton count coverage. It uses the standard odd-cycle packing identity H(T)=sum_P 2^|P|, also used in [the peer's graded deck theorem](https://github.com/eliottcassidy2000/each-problem/commit/17e5114881ca96c0b98af33181e1cdb750f98db2).

For n odd, let B be skew adjacency (off-diagonal ±1) and S(T)=sum over all permutations of the product of B on successive edges. For a packing P of disjoint directed odd cycles of length ≥3, let r be its number of cycles and N=n−sum_(C in P)(|C|−1), always odd. Let T_j=j![z^j]tan(z), the positive tangent numbers at odd j. Then

    S(T)=sum_P 2^(r+n−N) (−1)^((N−1)/2) T_N.

Proof: expand B=2A−1 on successive edges and retain n−m selected arcs. They form m directed paths, including singletons, in an unordered spanning path cover. Each cover can be arranged in m! orders; omitted edges have factor −1. Write L_m for the number of such covers. By partitioning the vertices into m blocks and applying the odd-cycle packing identity within each block, a fixed P contributes 2^r times the number of partitions of its collapsed N atoms into m blocks, the Stirling number {N,m}. Thus L_m=sum_P 2^r {N,m}, and S=sum_m (−2)^(n−m)m!L_m. Since n−N is even, the remaining inner sum is the coefficient of 1+tanh(z): indeed its EGF is sum_m ((e^(−2z)−1)/(−2))^m=2/(1+e^(−2z)). This proves the formula. For even n, reversal cancels every term.

## Sharp universal floor

For n≥3 odd put K=floor(log2(n−1)). Then

    min_T v2(S(T)) = n−max(v2(n+1), K−1),

with v2(0)=infinity. In particular for n=2^k−1 the valuation is exactly n−k for EVERY tournament, so these orders admit no zero. At n=3 the directed triangle has S=6. At n=7 the universal valuation is 4, at n=15 it is 11. The notebook's proposed general odd-order zero phenomenon must respect these exclusions.

Proof: v2(T_j)=j−v2(j+1), by the Bernoulli identity T_j=abs(2^(j+1)(2^(j+1)−1) B_(j+1)/(j+1)). For completeness the only Bernoulli valuation needed is v2(B_(2i))=−1: work in Z_(2), induct on i in the recurrence sum_(k=0)^(2i) binom(2i+1,k) B_k=0. Twice B_1 is −1, odd B_k beyond 1 vanish, and the sum of interior even binomial coefficients k=2,...,2i−2 is even, since the sum over all even k equals 2^(2i) and the two omitted endpoints are odd. Thus 2B_(2i) is a 2-adic unit. The packing term has valuation n+r−v2(N+1). The empty pack gives n−v2(n+1); every other pack gives at least n+1−K since N+1≤n−1 and r≥1.

If the empty pack reaches the floor, the transitive board proves sharpness. Otherwise set ell=n−2^K+2 (odd, ≥3). Take a transitive ell-vertex block with just the arc from last to first reversed, and place all remaining vertices as transitive spectators in an ordered join. All cycles in the block use the same return arc, and exactly one has length ell: the increasing path through every interior vertex closed by that arc. All other cycles are shorter. A nonempty packing is precisely one such cycle, and equality in its valuation bound requires N+1=2^K, hence length ell. Its term is uniquely lowest; sharpness follows. For n=2^k−1 the empty term is uniquely lowest regardless of board.

The bit at the universal floor is explicitly the parity of the number c_ell of ell-cycles when the nonempty bound is strictly below the empty bound, 1+c_ell mod 2 if tied, and 1 if the empty bound is strictly below. There can be no contribution from multiple cycles at that floor (r≥2). This is a parity criterion, not a classification of zeros on remaining orders.

## Exact replay

1,233 boards: all labeled orders 1,3,5 and 100 fixed-seed samples at each of 7,9. Compute the signed sum by subset path DP; enumerate simple directed odd cycles (root smallest vertex), then recursively split the least remaining vertex into a singleton or one cycle, accumulating (r,n−N). All transforms and floor tests match. Signed tangent coefficients computed from the integer Stirling recurrence, valuations checked through 61. Sharp witness verified through 61 using the multiplicity binom(ell−2,j−2) of odd j-cycles. The first floors for n=3,5,7,9,11,13,15 are 1,4,4,7,9,11,11.

Three structural lenses (not premises): [Lucas/Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) explain the location of the uniquely protected binary boundary; [disjoint physical triangle supports](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) motivate keeping the collapsed size, not the trace; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) suggests reading the length profile before a signed specialization. Next: classify odd-order zero boards outside the protected residue class and determine whether these signed constraints can sharpen a Chan–Pak construction; neither follows here.

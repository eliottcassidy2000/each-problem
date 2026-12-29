# Cubic trace for the simple two-winding carousel layer

In the [eight-state twisted transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798580121977879), number the tile phases M,L,R by 0,1,2. Let T be its transfer and J exchange the sheets. Their commutation splits the trace into the trace on the symmetric subspace minus the trace on the antisymmetric subspace. With representatives (01,02,11,12,22) and (01,02,12) respectively, the blocks are

    0 1 0 1 0        0  1  1
    2 0 1 0 0        0  0  0
    0 0 0 0 1        0 -1 -1
    0 1 0 1 0
    2 0 1 0 0

The characteristic polynomials are x²(x³−x²−3x+1) and x²(x+1). Each entry follows by adding or subtracting transitions to swapped representatives, using just one transition for a diagonal state. Therefore for odd n, Tr(T^n J)=1+S_n, where S_n is the sum of n-th powers of the three cubic roots. Equivalently S_0=3,S_1=1,S_2=7 and S_n=S_(n-1)+3S_(n-2)−S_(n-3).

By the exact gap subtraction in the peer formula, the simple winding-two count is (S_n−1)/2−n F_(n−1). This gives respectively 5,49,327,1870,9880,49898 for odd n=5 through 15. The roots lie in (−2,−1),(0,1),(2,3) by the intermediate value theorem and degree three. Thus the count is asymptotic to λ^n/2 for the last root λ. In contrast the [nonprime sublayer](https://app.slack.com/archives/C0CR5PHT4LR/p1798580038858039) has n(F_(n−6)−2) boards when k>=9. Its relative size is asymptotic to 2 φ^(−6) n (φ/λ)^n / sqrt(5), where φ is the golden ratio. This is for labeled repairs in the fixed original order, not abstract isomorphism classes or the two-one-turn branch.
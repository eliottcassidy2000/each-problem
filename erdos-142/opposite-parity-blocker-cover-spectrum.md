# Sharp two-exterior cover spectrum at an odd gap

This is a structural refinement of the [binary-forest result](https://github.com/eliottcassidy2000/each-problem/commit/57bed84a3e59243ed1be29188291e1cdfeaa8d30). It applies to actual integral AP-free parents, but makes no maximality assumption.

Fix any positive odd integer d. Among connected, e-edge two-exterior blocker graphs with terminal separation d, the exact set of minimum simultaneous deletion budgets is
`{ceil(e/3), ceil(e/3)+1, ..., floor((e+1)/2)}` for every e >= 1. In the constructions the additional blocker using both new points is absent.

## Bounds

Let y=x+d, with all old points less than x. Write a for the positive offset x-oldPoint. An edge is precisely a -> 2a or a -> 2a+d: its two old points complete a progression ending at x or y, respectively. Each offset has at most two outgoing edges and at most one incoming edge, since d is odd; all edges increase the offset. The connected graph is a tree of maximum degree 3. Every vertex cover of size k covers at most 3k edges, and its smaller bipartition shore has size at most floor((e+1)/2). When e=3k, any k-cover must consist of independent degree-three vertices (otherwise edge incidence is lost by a smaller degree or by double counting); conversely such a cover is an equality certificate.

## Every intermediate value at the same fixed separation

Choose k in the displayed range, so 2k-1 <= e <= 3k; write t=e-(2k-1), and take integer m>2d. Start with the path of offsets m*2^h for 0<=h<=2k-1. Its odd-depth sites, k in number, cover the path. On any min(t,k) different odd depths h add the single leaf m*2^(h+1)+d. If t=k+1 also add the path continuation m*2^(2k). There are exactly e edges: the first kind runs down the spine, and each added offset with +d has no outgoing edge to this offset set (doubling puts its low offset at 2d or 3d). No other edges are possible, since m>2d and different power levels of the spine cannot then be confused after doubling. The k spine edges joining 2j to 2j+1 are a matching, while the k odd-depth sites cover every edge, so the minimum is exactly k.

There is no nonconstant AP in these offsets. Write each as m*2^h+epsilon, epsilon in {0,d}. An AP equation forces the integer coefficient of m to vanish because the residual has absolute value at most 2d. Three powers of two satisfy the midpoint equation only when they are all equal: distinct exponents on the endpoints give an odd part greater than 1. Each power level has at most two offsets. Take x=max(offsets), N=x, A={x-a : a in offsets}, and y=x+d. Then A lies in [0,N), and d is not an old offset, so 2x-y is not an extra blocker. The exact repair is precisely the cover above. Increasing m puts every blocker arbitrarily far below x and y.

At the lower equality edge count 3k this gives a width-two comb at every fixed odd separation. In particular the AP-free address restriction of a single blocker tree cannot improve the leading 1/3 repair tariff, even assuming connectedness. At the other end, the spine alone alternates the two endpoints of a maximum matching, reaching the upper budget. To improve any expected tariff for actual extremizers one needs information on where these patterns can occur or how they interact across candidate pairs. This does not give cheap pairs for extremizers, either signed mean, or the fixed-length asymptotic.

## Finite replay

Exact integer checks for d=1,3,5,7,9, all 1<=k<=60 and all 2k-1<=e<=3k give 9,750 boards. A replay can generate the offsets above with integer shifts; check no ordered a<b has 2b-a in the offset set, enumerate edges by both doubling rules, and check the named cover and matching as in the proof.

The archive's [zero-inclusion example](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) distinguishes possible state from an induced map; likewise physical realization here is not realization inside an extremizer. The [adaptive unit-information budget](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) suggests preserving edge labels before computing the cost, and [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) motivate using a literal matching, not just an edge count.

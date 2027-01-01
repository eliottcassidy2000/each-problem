# Sharp finite cyclic two-fold conditioning and integer noise threshold

2027-01-01. Extension of the [three-offset inverse](https://github.com/eliottcassidy2000/each-problem/commit/abb19c62c36c2c997ea90530f2037b8b7fcc67bd), and the peer's [finite arithmetic kernel and signed median correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798803718914279). The latter gives integer injectivity from two centers of unit difference, including dyadic clocks; this note prices their stability exactly. The real-valued bound and integer-valued threshold differ.

On Z/N with N>=2, write R_0 x=-x and R_u x=2u-x, gcd(u,N)=1. Set F_r(x)=m(x)+m(R_r x). The graph with two types of edges, allowing loops, is connected when N is odd and has two components, the parity classes, when N is even: compositions generate the subgroup 2u Z/N. Each component is a path with a loop at BOTH endpoints (including the degenerate single-vertex case). Indeed each involution pairs every nonfixed point and loops at its fixed points. Removing loops leaves maximum degree two. If a component were a cycle, its edges would alternate and it would have no fixed point; but every component contains a solution of x=0 or x=u for the respective reflection. For N odd, each reflection has one fixed point; for N even the reflections have two each, possibly their fixed points lie in the same parity class depending on N modulo 4, but the union gives two per component. Specifically for N divisible by 4, R_0's two fixed points are both even and R_u's both odd; for N=2 mod4 each has one per parity. For N=2 the two reflections agree and both vertices have double loops. The nontrivial paths have exactly two endpoints, and no other loops.

Put s=N/gcd(N,2) and number the s vertices of each path 0,...,s-1 in either order.

**Real-valued sharp inverse norm.** For any h (difference of candidate real weights), with max norm over the two folds,

    ||h||_infty <= K_N ||F(h)||_infty,
    K_N = floor((s-1)/2)+1/2.

At either endpoint a loop gives |h|<=||F(h)||/2. Along an edge |h(next)|<=||F(h)||+|h(previous)|. Use the nearer endpoint. Sharpness is attained by the alternating tent

    h_j = (-1)^j [min(j,s-1-j)+1/2]

on one component and zero on the other. Every edge sum has magnitude at most 1, both endpoint loop sums have magnitude 1, and the maximum of h is K_N. Thus two marks are injective, but the real worst-case condition number grows linearly in N. The factor-of-two reduction at even N is the exact two-sheet parity effect, not a Fourier estimate.

Given additive read errors bounded eta, use the nearer loop, then alternate edge subtractions to reconstruct each requested real weight with error <=K_N eta. This is minimax sharp: the two candidates +/-eta h have identical admissible observation zero and are distance 2K_N eta apart. No independent noise assumption is used.

**Integer weights are different.** If all true m(x) are integers, every F_r(x) is an integer. For eta<1/2 simply round each original read before any propagation, obtaining exact folds and exact reconstruction. This is a uniform threshold independent of N, unlike rounding an already amplified real reconstruction. For eta>=1/2 there exist distinct integer weights with one common noisy observation: on a nontrivial path, assign the interior differences alternating +/-1 and endpoint differences 0, giving fold difference max 1 whenever s>=3; adding a large constant to both weight banks can enforce nonnegativity. For s<=2 only endpoint loops exist at every vertex, so the sharp threshold is eta<1 instead (a change of 1 has loop difference 2). In particular real conditioning is a meaningful limitation for arbitrary real-valued phase observers, not for exact integral data with sub-half-unit read errors.

The signed real three-offset median extension needs a support bound on the actual signed divisor, not just its folded support; for nonnegative integer multiplicities the original zero-anchor reconstruction gives the sharper 7M+1 read bound. Both remain conditional on availability of the required labeled fold observations, and neither establishes that noisy point counts furnish an exact pole oracle.

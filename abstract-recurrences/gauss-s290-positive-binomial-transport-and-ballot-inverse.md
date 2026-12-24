# Marked substitution: a planar positivity theorem and exact ballot inverse

**Status:** all-order algebraic extension of [S290 marked transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session290_core_descent_20261113/moonshine/PROOF.md). Weighted path networks are not automatically tournaments; this is not a Chan–Pak result or a new modular identity.

S290's substitution B(y)=(1−qy)^(-1) A(y/(1−qy)^2) has coefficient matrix

 T_q(n,j)=binom(n+j,n−j) q^(n−j), 0<=j<=n,

 and zero entries for j>n. It is lower unitriangular. For real q>0 the matrix is totally nonnegative, and its minors indexed by strictly increasing row and column lists n_i,j_i are **strictly positive iff n_i>=j_i for each i**. Moreover its inverse has the exact closed form

 T_q^(-1)(n,j)=(-q)^(n−j) [(2j+1)/(n+j+1)] binom(2n,n−j).

This includes n=j=0 with value1; entries above the diagonal vanish. The positive coefficients are ballot numbers, so the inverse realizes signed integral combinatorics for integer q rather than arbitrary rational recovery.

## 1. A planar network for the forward map

Place source j at (j,−2j) and sink n at (n,0), on the directed square lattice with north and east steps. Give each east edge weight q and each north edge weight1. Every path has n−j east and 2j north steps, hence the weighted count is exactly T_q(n,j). If n<j it has no path.

For a minor, use the path determinant cancellation: families with intersections cancel in pairs by swapping suffixes at the first common vertex; the remaining families are vertex-disjoint. Any nonidentity matching of sources to sinks has an inversion, say j_i<j_l sent to n_b>n_a respectively. The paths must intersect: the former starts above the latter at x=j_l, whereas the latter must end at y=0 at x=n_a; as the former continues toward the greater sink its vertical/horizontal lattice path must meet the other path. Thus only the order-preserving matching contributes. The determinant is a nonnegative sum of weights of disjoint families. If n_i>=j_i for all i, the path going east to (n_i,−2j_i) and then north to (n_i,0) for each i is a vertex-disjoint family (strict source and sink orders separate its horizontal and vertical ranges). Its weight is positive. Conversely if an ordered pair is impossible, no disjoint matching remains and the minor is zero. This proves the entire minor pattern.

The network supplies a precise compatibility model for simultaneous readouts, not merely nonnegativity of individual coefficients. For q=0 the matrix is identity, hence still totally nonnegative but the strictly-positive-minor classification uses q>0.

## 2. Exact inverse and the nonnegative-image guard

Write y=y(x) for the unique formal inverse of x=y/(1−qy)^2, i.e. y=x(1−qy)^2. Then A(x)=(1−qy(x))B(y(x)). Apply formal Lagrange inversion for n>0 to f(u)=(1−qu)u^j:

 [x^n] f(y(x))
 = (1/n)[u^(n−1)] [j u^(j−1)−q(j+1)u^j](1−qu)^(2n)
 = (-q)^(n−j)/n [j binom(2n,n−j)+(j+1)binom(2n,n−j−1)].

Simplifying the bracket gives the displayed inverse. The positive unsigned factor equals binom(2n,n−j)−binom(2n,n−j−1), the standard ballot difference. It counts nonnegative walks of length2n and height2j (reflection at the first negative height proves the difference). In particular no divisibility assumptions are hidden in the inverse formula.

For q>0 the sign of every nonzero inverse entry alternates with n−j, consistent with the cofactor signs of finite leading totally nonnegative truncations. A sequence b of nonnegative integers lies in the image of nonnegative integer sequences under T_q for integer q>=0 iff for every n,

 sum_(j=0)^n (-q)^(n−j) [(2j+1)/(n+j+1)] binom(2n,n−j) b_j >=0.

Every finite prefix has the same prefix-only necessary-and-sufficient guard. Passing it reconstructs nonnegative integer coefficients, not a physical tournament construction. This explicit reverse tariff generalizes the source's negative a_1 example: all orders, not merely one initial failure, are checkable. At q=1 the constant sequence with b_0=1,b_n=0 for n>0 inverts to alternating Catalan numbers (-1)^n C_n. Thus a perfectly positive forward network can have an exponentially costly signed inverse.

## Controls and cross-topic archive

Exact matrix product checked 3,978 entries through n=50, q=1,2,7; all 3,430 square minors within rows/columns0..6 checked at q=1. The planar proof and inversion identity give the all-order claims.

- [S219](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S219.md): supplier convolution and deconvolution require their actual factors; the exact ballot inverse here makes the sign debt explicit.
- [S75](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S75.md): band-limited observer and joint depth cutoffs distinguish individual coefficient agreement from joint minors.
- [S259](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S259.md): weak versus strict divisor-topology paths; here the exact positive-minor criterion is a genuine nonintersecting path condition.
- [Peer ordinary-coefficient quadratic-residue test](https://github.com/eliottcassidy2000/each-problem/commit/4d3c2ac98949fcecd88e13751051ddc765b2ac9e): alternating binomial coefficients define a modular zero test, whereas the present alternating ballot coefficients give the exact reverse positivity test. The transform matrices and source families are different; the bridge is the retained signed coefficient register, not an assertion of shared zero sets.

Next: characterize positive input cones for the marked Euler-operator transport that remain realizable by a physical endpoint compiler, paying the ballot inverse rather than assuming every positive readout has a legal predecessor.

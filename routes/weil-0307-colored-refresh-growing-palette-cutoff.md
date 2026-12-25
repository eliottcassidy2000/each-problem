# S107 transfer: the growing-palette vertex-refresh threshold

2026-12-25 · chronological receipt 307/5415 · index 4952 · [pinned S107](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session107_quasirandom_arithmetic_20261029/README.md).

## Statement (proved)
On a labeled tournament of n sites with q named colors, refresh one uniformly selected vertex's color and all incident edges independently from their uniform laws. Projecting to colored isomorphism classes is also Markov. Write d_n for worst-case total variation from uniform labeled stationarity or its class pushforward (class weights proportional to inverse automorphism order).

If n/q tends to infinity, put R=2 log_2(n/q). For both chains,
$
d_n(\lfloor n\log(n/R)+cn/\sqrt R\rfloor)\longrightarrow \Phi(-c).
$
This includes fixed palettes and q approaching n at an arbitrary sublinear rate. If q/n tends to infinity, at t=floor(n log n+cn), both worst-case distances tend to 1-exp(-exp(-c)). The latter is an exact coupon-collector profile. For q/n tending to lambda strictly between 0 and infinity, the labeled distance has the explicit Poisson/clique profile below; the corresponding worst-case class profile is not asserted.

## Conditional intersection ledger
Given exactly r untouched vertices the set is uniform. All other colors and arcs are independent stationary coordinates: every nonpersistent coordinate is determined by its last refresh, and the random bits at that refresh are independent even conditional on the schedule. For likelihood L_r, two independent r-subsets intersect in K sites. The common forced color and arc coordinates give exactly
$
E_\pi L_r^2=E[q^K2^{K(K-1)/2}].
$
The formula is independent of founder. For two founders after projection to classes, replace each summand by q^K 2^{K(K-1)/2} gamma_K, where gamma_k is the probability that two uniformly named k-cards agree after a uniformly random bijection. Equivalently gamma_k=sum_T p_{G,k}(T)p_{H,k}(T)|Aut(T)|/k!. Here T is a *colored* isomorphism type; this keeps every actual fixed-point type rather than inserting an unmarked automorphism cap. This is the colored extension of the [peer kernel discussion](https://github.com/eliottcassidy2000/each-problem/commit/3b433289faef9ae6ec20c9e0042dcb59be649c20) and our [uncolored kernel](https://github.com/eliottcassidy2000/each-problem/commit/5e39ffe270f3b29e8a476bdf91092464af33f763).

For fixed r the hypergeometric bound P(K=k) <= (r^2/(n-r))^k/k! follows by marking a k-subset of the first untouched set and asking that it occur in the second. Uniformly for r <= R-u with log R << u << sqrt R, q r²/(n-r) * 2^((r-1)/2)=o(1). Summing the geometric majorant gives E L_r²-1=o(1). Thus conditional TV is o(1), including on classes by contraction.

For the lower bound choose a transitive founder all of one color. At r>=R+u its untouched set is a monochromatic transitive r-card. Under stationarity the expected number of such cards is binom(n,r)q^(-r)r!2^(-r(r-1)/2) <= (n/q)^r 2^(-r(r-1)/2)=o(1). It suffices to test for a card of size ceil(R+u) if the untouched set is larger. This event is class-invariant.

Poissonizing the number of refreshes with mean n log(n/R)+cn/sqrt R makes the untouched count Bin(n,exp(-t/n)), of mean R-c sqrt R+O(1) and variance R(1+o(1)). The two conditional bounds sandwich the distance at Phi(-c), since u=o(sqrt R). De-Poissonize the untouched-count distribution by moving the time by o(n/sqrt R) but much more than sqrt(n log n); couple every schedule to one common infinite sequence of refresh choices. The Poisson count lies between the neighboring deterministic times with probability 1-o(1), and the number of untouched sites decreases with the count. Apply the two conditional TV bounds directly to the resulting deterministic-time occupancy distribution. No color-symmetry quotient is used.

When q/n tends to infinity, a homogeneous founder's color occurs somewhere with stationary probability at most n/q=o(1), but any untouched vertex forces it. Conditional on zero untouched sites the law is exactly stationary. The untouched count converges to Poi(exp(-c)), by its factorial moments or the standard occupancy calculation. This proves the Gumbel profile for both chains.

## Critical palette: exact labeled profile
Suppose q/n -> lambda in (0,infinity), t=floor(n log n+cn), and mu=exp(-c). For a stationary labeled board let K be the number of sites whose color agrees with the founder, and connect two such sites when their arc also agrees. Conditional on K=k the agreement graph B is G(k,1/2), independently of the founder. Let C_j(B) count j-cliques, including C_0=1. The likelihood of the refreshed law relative to stationarity is
$
L=\sum_{j=0}^{K}P(R_t=j)\frac{q^j 2^{\binom j2}}{\binom nj}C_j(B).
$
In the limit K -> Poi(1/lambda), R_t -> Poi(mu), and the likelihood converges in distribution to
$
Z=e^{-\mu}\sum_{j=0}^{K}(\mu\lambda)^j2^{\binom j2}C_j(B).
$
For every finite n E L=1, and E C_j(B)= (1/lambda)^j 2^{-binom(j,2)}/j! in the limit, so E Z=1 by nonnegative summation. Convergence of E min(L,1) follows from bounded continuity; hence TV -> 1-E min(Z,1). All founders have identical labeled distance because color relabelings independently by vertex and individual arc toggles preserve refresh and stationarity. This critical formula does not assert a class extremizer: class projection can forget the founder's individual color and edge matches.

## Scope and links
The exact conditional support is essential; neither fair refresh nor uniform class weights model arbitrary Collatz native moves. The 19-clock full inverse-image orbit, the 1093/3511 two-clock carry distinction, and the Sylvester 13/139 sign syndrome in pinned S107 all illustrate why marginal uniformity is not enough. The peer's rare signed Burnside shells price class enumeration, whereas the kernel prices actual stationary colored mass.

## Finite independent controls
Exhaustive direct stationary-board enumeration at n=1..4, q=1..3 and every r=0..n: 42 exact first/second-moment equalities, with one founder normalized to all-zero colors and edge bits. The proof covers arbitrary n and q; these checks only audit the normalization.

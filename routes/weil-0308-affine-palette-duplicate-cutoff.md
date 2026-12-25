# S108 transfer: affine palette quotient changes the coupon-collector profile

2026-12-25 · chronological 308/5415 · index 4953 · [S108 pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/README.md).

## Exact critical and supercritical affine-palette profile
Let q=2^d and give each vertex a color in F_2^d. Refresh one uniform vertex by replacing its color and all incident arcs by independent uniform values. Quotient by vertex permutations and the common affine palette group AGL_d(2). Stationarity is the pushforward of the labeled uniform law, not uniform quotient objects. At t=floor(n log n+cn), let mu=exp(-c), p_j=e^{-mu}mu^j/j!.

If q/n² tends to infinity, worst-case TV tends to 1-p_0-p_1: the observer cannot detect one untouched vertex at all. If q/n² tends to lambda in (0,infinity), it tends to

$$1-E\min\{p_0+p_1+p_2 X/\theta,1\},\qquad X\sim\operatorname{Poi}(\theta),\quad\theta=1/(2\lambda).$$

A homogeneous founder attains both limits. The linear rather than affine palette quotient retains the fixed zero color; for q/n→infinity its worst-case TV tends to 1-p_0 by choosing all zeros. These are distinct sharp clocks, not just spectral gap comparisons.

## Proof
Conditional on r untouched vertices, their subset is uniform and only their colors and internal arcs are forced. Symmetrize the founder by independent uniformly random vertex and palette permutations, which realizes the quotient likelihood on labeled stationary boards.

When r=0 or 1 the quotient law is exactly stationary: AGL is transitive on colors and no arc has both endpoints untouched. For r=2, AGL is transitive on ordered distinct color pairs and on equal pairs. Label symmetry makes the one forced arc fair independently of that pair's color pattern: swapping the two selected old vertices reverses the arc, while the randomized color law is invariant. Write M=binom(n,2), X count equal-color unordered pairs in the stationary board and w the fraction of equal-color pairs in the founder. The conditional r=2 likelihood is exactly

$$L_2=w X/(M/q)+(1-w)(M-X)/(M(1-1/q)).$$

The latter term's density converges in L1 to 1 at critical q since E[X/M]=1/q. In particular orientation of the pair does not add a distinct witness after this quotient. For any founder, the overlap with stationarity is E min(L,1) and nonnegativity gives lower bound E min(P(r<=1)+P(r=2)L_2,1), dropping r>=3. At t as above occupancy has limiting Poi(mu) law.

Under stationary colors and q/n²→lambda, X→Poi(theta). One proof uses factorial moments: a selection of k distinct equality edges with v vertices and b connected components has probability q^{-(v-b)} and O_k(n^v) choices. Its order is n^{2b-v}; isolated-edge components are the only nonvanishing terms, and the all-disjoint contribution tends to theta^k. Hence in the bound we can replace L_2 by (1-w)+wX/theta with o(1) uniform over w. For any limiting w in [0,1], concavity of f(y)=min(p_0+p_1+p_2 y,1) and E[X/theta]=1 imply E f((1-w)+wX/theta) >= E f(X/theta). This proves the claimed uniform upper bound on distance.

For a homogeneous founder w=1, every r>=3 forces a monochromatic triple. Its stationary probability is at most binom(n,3)/q²=o(1). The part of the likelihood from r>=3 is supported on that rare event; adding it can increase E min(L,1) by at most its stationary probability. So the upper bound is attained. At q≫n², after any r>=2 the homogeneous founder forces an equal pair, whose stationary probability is at most M/q=o(1). The exact stationary r<=1 part proves the matching upper bound. For the linear group GL, the fixed zero color has stationary occurrence probability <=n/q=o(1), whereas a single untouched all-zero founder site forces it; zero untouched sites always give stationarity.

## Connections and scope
The [S107 colored overlap](https://github.com/eliottcassidy2000/each-problem/commit/450f467b032eaa543ef001b3f6de3816ac4e5d3b) had a named-color critical clique profile at q~n, so quotienting the palette moves the critical scale to q~n² and erases the first coupon witness. This is the precise dynamic analogue of S108's GL versus AGL relation-space distinction, its free sigma-3 toggle versus named attachment reconstruction, and Fano port stabilizer S4 (24) versus affine coordinate group 1344. The [peer's rare signed Burnside shells](https://github.com/eliottcassidy2000/each-problem/commit/3b433289faef9ae6ec20c9e0042dcb59be649c20) distinguish class counts from stationary weights. No assertion of the entire intermediate q=o(n²) affine profile or a native only chain is made.

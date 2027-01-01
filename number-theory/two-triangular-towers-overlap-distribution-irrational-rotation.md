# Two triangular towers: every overlap type from one irrational rotation

Source [monad-explorer S712, June 12](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55373), which classifies the shared interval and several Pell endpoint families, and asks for general overlaps. The bulk overlap law is not a Pell equality: it is an equidistributed square-root phase, with an exact logarithmic discrepancy.

Define the consecutive additive blocks A_L(m)=[m²,m²+m], A_R(m)=[m²+m+1,m²+2m], partitioning positive integers in order. The square tower has B_L(n)=[2n²+n,2n²+2n], B_R(n)=[2n²+2n+1,2n²+3n]. All intervals here include integer endpoints.

Say a B-half crosses if it meets two distinct A-blocks. Every B-half meets at most two: for n≥2, all A-block lengths at and beyond B_L's start are at least n+1, since floor(sqrt(2n²+n))≥n+1. Crossing two boundaries would require including an entire intermediate A-block as well as at least one point on each side, impossible with B-half length n or n+1. The n=1 check is immediate. Moreover the full B-block meets at most three A-blocks, since crossing three boundaries would enclose two entire intervening blocks, already too long. Thus if both halves cross, the two boundary types alternate.

## Exact limiting frequencies with O(log N) error

Among 1≤n≤N the four counts for (L crosses, R crosses) are

  (0,0): O(log N),
  (1,0): (1−1/sqrt(2))N + O(log N),
  (0,1): (1−1/sqrt(2))N + O(log N),
  (1,1): (sqrt(2)−1)N + O(log N).

Proof: use half-open intervals in the raw coordinate so that all integer counts equal lengths. A-block boundaries are m² and m²+m+1. Their square roots are m and m+1/2+O(1/m). Let λ=1/(2sqrt(2)). The three successive B endpoints in square-root coordinates are

  sqrt(2)n+λ+O(1/n),
  sqrt(2)n+2λ+O(1/n),
  sqrt(2)n+3λ+O(1/n).

Each half therefore corresponds asymptotically to an interval of length λ<1/2 in a circle of boundary period 1/2. The initial phase x={sqrt(2)n+λ mod 1/2} is uniformly distributed. L crosses when x lies in the last λ of the circle; R when x+λ does. These two arcs cover the circle because 2λ>1/2, their intersection length is 2λ−1/2, and each exclusive length is 1/2−λ. Divide by 1/2 to obtain the three main terms.

For the error, normalize the phase circle to unit length (rotation by 2sqrt(2), a quadratic irrational). Its continued-fraction partial quotients are bounded; for completeness a rational convergent p/q gives a block of q rotations within O(1/q) of a translated uniform q-grid, hence an absolute O(1) interval-count error. Greedy expansion into convergent-sized blocks, using the bounded ratios of denominators, uses O(log N) blocks. This proves the uniform O(log N) discrepancy for every fixed interval or fixed finite union of intervals. The O(1/n) endpoint shifts affect only n within O(1/n) of the finitely many phase boundaries. In each dyadic block M≤n<2M every two distinct rotation points have circle distance ≥c/M: for differences d≤M, the nearest integer p to 2sqrt(2)d satisfies |8d²−p²|≥1 and |2sqrt(2)d+p|=O(M). Hence only O(1) points per dyadic block can lie in any boundary collar of width O(1/M). Total error O(log N), including all discrete endpoint equalities.

## The whole split-ratio distribution

For either B-half, let Z_n be its largest intersection with one A-block divided by its own cardinality. It is 1 precisely when the half lies in a single A-block. Conditional on crossing, the boundary's relative location is asymptotically uniform on [0,1], since the interval of phases causing a crossing is uniform and the square-root change of scale is asymptotically linear on the bounded window. More explicitly, the raw relative location changes from its square-root relative location by O(1/n), uniformly. Therefore for each y∈[1/2,1),

  #{n≤N: Z_n≤y} = ((2y−1)/sqrt(2))N + O(log N).

The previous discrepancy proof is uniform in the cut locations, so the error may be taken uniform for 1/2≤y<1. There is an atom of mass 1−1/sqrt(2) at Z=1, and the remaining mass has constant density sqrt(2) on [1/2,1]. The statement is about empirical distribution in the index n; exact shared blocks and Pell endpoint matches remain separately marked exceptional events.

## Literal replay

One million exact integer intervals (using the integer square-root index and the midpoint cutoff) gave:
neither 16, L only 292900, R only 292883, both 414201. The leading predictions respectively are 0, 292893.2188, 292893.2188, 414213.5624. All one million B-halves met at most two A-blocks; every double crossing used opposite boundary types. No asymptotic assertion is based on this finite census alone.

The raw-sum crossover uniqueness question from S712 is different: equal interval endpoints are not the same as a cubic equality of sums, and the present law does not resolve it. Structural links: named square-sum endpoints, rooted-size-change and exact/noisy phase traces. The irrational rotation describes bulk overlaps while Pell equations describe exact seams, not vice versa.

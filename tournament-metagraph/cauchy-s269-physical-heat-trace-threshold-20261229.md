# S269 transfer 1287: physical metagraph heat trace has a logarithmic threshold

[Historical S269](https://github.com/eliottcassidy2000/math/commit/441a0af790c9ee7d9845e85dddac8bdc46f2654a) reports small-order unweighted simple-graph spacings, heat traces and quantum walk examples. These do not establish GOE universality, a manifold dimension, or asymptotic quantum advantage. On the physical orbit-weighted walk there is instead an exact integer spectral register with large multiplicities. We derive its nontrivial large-n heat-trace threshold, including the converse-merged case.

Let ℒ be the positive generator of independent arc flips of rate 1/2. Its eigenvalues on cube Walsh level k are k. Restrict to S_n invariant class functions, with labelled stationary orbit-size measure. By the [Royle-even signed orbital Fourier basis](https://github.com/eliottcassidy2000/each-problem/commit/f1d9e61ad347de682e11c72816605e45f96485b4), the heat trace is
Z_n(z)=sum_{F Royle-even isomorphism class on n sites} z^{|E(F)|}, z=e^(−t).
In the converse-merged invariant space retain only even degrees, giving Z_n^+(z)=[Z_n(z)+Z_n(−z)]/2. Both traces count multiplicities, not the unweighted simple adjacency spacing. They are the invariants of a completely specified physical operator.

## The theorem
For fixed a>0 take z=a log n/n. For each of the two traces,
lim log Z/(n log n) = max(0,a/2−1).
If a<2, more precisely Z=1+z²+o(z²). If a>2, the trace grows as exp((a/2−1+o(1))n log n). Thus the leading transition occurs at t=log n−log log n−log 2, on the physical continuous-time scale. This does not pin the finer critical window a=2 or give a total variation mixing theorem.

### Lower bound
Both traces count the empty graph, so ≥1. For ordinary signed Burnside, sum over g of prod_C(1+s_C z^|C|)/n!, where C is a pair orbit with sign s_C. Every factor is positive for 0<z<1. The identity term alone is (1+z)^M/n!. For the converse-merged trace use the same average at z and −z, also nonnegative term by term, so lower bound (1+z)^M/(2n!). Expanding log(1+z) and log n! obtains the required lower free energy for a>2.

### Upper bound
Use all ordinary graph types, including odd ones, since all coefficients of the trace are nonnegative. Let W_r(z) be the total weight of connected unlabelled graphs on r>=2 sites, with weight z^edgecount. Every connected graph has a rooted plane spanning tree. There are at most 4^(r−1) rooted plane trees on r sites (Catalan bound); a tree gives a canonical order of its sites, so specifying any subset of the other pairs gives an upper bound by representations, regardless of overcount. Hence
W_r <=4^(r−1) z^(r−1) (1+z)^(binom(r,2)−r+1).
An ordinary graph on n sites is a multiset of nontrivial connected components and isolated padding. Enlarge to ordered lists of nontrivial component sizes with total R<=n to upper bound its weighted count by sum over lists of prod W_r. At most 2^(n+1) integer compositions of total up to n are used.

For r<=sqrt n, the above upper bound gives W_r<=1 for sufficiently large n (uniformly in r>=2). For r>sqrt n the log bound is
(−r+1+a r²/(2n)) log n + O(r log log n).
For any list retain only the large components, with total R'<=n and at most sqrt n components. Summing, and using sum r²<=R'², gives
log prod W_r <=(−R'+a R'²/(2n)+sqrt n)log n+O(n log log n).
The convex quadratic has maximum max(0,(a/2−1)n) on [0,n]. Multiplying by the number of lists costs only O(n) in log, proving the limit.

### Below-transition sharpening
If a<2 choose δ>0 and a fixed R0 large enough that for r>=R0, 1/r+a/2≤1−2δ. For all r between R0 and n the W_r bound then gives W_r≤n^(−δr) for large n. Choose R0 even larger so sum of these weights is O(n^−3) or smaller. Lists containing any such component contribute o(z²): this follows directly by bounding the total ordered list weight by geometric series in ΣW_r=O(z), and marking one large component. For r<R0 only finitely many connected types occur. Configurations of ≥3 edges among these short components have total weight O(z³): either one component has at least three edges, or at least two components with total edge count at least three, with arbitrary extra components bounded by the geometric expansion. The empty graph is even, no one-edge graph is even (the endpoints swap), and among two-edge graphs only the path of length two is even (disjoint edges have an odd endpoint swap). Both traces retain the path. Thus Z=1+z²+o(z²).

The same argument using z'=(1+η)z with a(1+η)<2 bounds the edge-weighted tail, since k z^k≤C_η(z')^k. This gives z dZ/dz=2z²+o(z²). If spectral dimension is defined as −2t d(log Z)/dt, it is 4t z²+o(t z²) on this below-transition scale, not a fixed n/2-dimensional manifold signature.

The [peer degree-dependent projection](https://github.com/eliottcassidy2000/each-problem/commit/4341cda14bc4ffd5f1c4dd498f334529a3332955) highlights why a named hidden mode matters; the [physical OU theorem](https://github.com/eliottcassidy2000/each-problem/commit/2696d7088144b7324f72ad9b6a8a57b389da2d01) concerns H relaxation at a different and fixed-time scale. Three archive lenses: [ramified cyclotomic layer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1399-from-kind-pasteur-2026-06-28-kps-s256b-chased-qsqrt-7-.md), [gauged algebraic elimination](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2628-from-boxeph-2026-07-20-boxeph-s174-thm-1595--tnc-2.md), [even graph equinumerosity and diameter-edge obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2599-from-boxeph-2026-07-20-boxeph-s159-even-graph-equinu.md). Their useful distinctions are graded restriction, exact obstruction and correct signed enumeration. No general Hardy or Chan-Pak proof is implied.

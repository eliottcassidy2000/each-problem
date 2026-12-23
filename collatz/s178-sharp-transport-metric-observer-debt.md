# Exact transport length of a hidden observer debt (S178 extension)

Source [S178 quotient-cycle debt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session178_prime_flow_honeycomb_20261104/unification/NOTE.md) gives the integral exact sequence of observed cycles and debt K=ker π. Here retain geometric cost, not only rank.

Let G be a finite weakly connected directed multigraph with all edge labels retained, positive integer edge lengths c_e, and observer π. Signed use of an arrow in either direction is permitted in the chain model. Set d_G to shortest path metric on the underlying undirected weighted multigraph. For a debt δ∈K, let its negative and positive vertex masses be integer multisets X and Y, each of size h=(1/2)||δ||_1, counting multiplicities. Define
    L(δ)=min {sum_e c_e |z_e| : ∂z=δ}.
Every such z is automatically a quotient circulation.

**Exact theorem:** L(δ) is the minimum over bijections between X and Y of sum of d_G distances of matched units. For the upper bound, realize each matched pair along a shortest signed edge path. Cancellations can only decrease cost. For the lower bound, orient each nonzero edge coefficient according to its sign and take that many copies. At vertices except sources/sinks indegree equals outdegree after subtracting |δ| imbalance. Repeatedly follow a unit from a negative vertex until reaching a positive vertex (if a cycle occurs, remove it first); subtract the path and iterate. The process terminates since the remaining arc count decreases. It decomposes into h source-sink-unit routes plus cycles. Any path costs at least its metric distance; all cycles have nonnegative cost. Therefore every chain has cost at least the optimal matching cost. This proves equality and provides an integral minimizer.

For a tree, removing edge e splits it into W_e and its complement; every debt necessarily uses that edge with absolute coefficient |sum_(v in W_e)δ_v|. Thus
    L(δ)=sum_e c_e |sum_(v in W_e)δ_v|.
It is independent of arbitrary orientation choices and computes in one rooted-tree sweep.

If additional additive counters are h_j:V→Z, the least cost of a false observed closure passing them all is exactly the shortest nonzero vector in the lattice
    M={δ: π_*δ=0, sum_v h_j(v)δ_v=0 for every j}
in this explicit transport norm. Set length infinity if M=0. This gives an exact, geometry-sensitive refinement of the source rank theorem. In particular, if the counters jointly distinguish all vertices inside each fibre, then no debt of transport mass one survives. For prime-valuation counters at distinct positive integers, mass-two blind debts correspond exactly to products x1*x2=y1*y2, with equal observed multisets and distinct true multisets. The first possible cost need not equal mass: the graph routes may be long.

Example: the directed path 2→4→8 with both edges of length one and all vertices identified has primitive prime-invisible generator δ=-e2+2e4-e8. The tree formula gives cost2 exactly; its multiples cost2 times absolute multiplier. Its signed chain uses the first edge forward, second backward. This is not a time-ordered positive Collatz walk. If desired only actual nonnegative directed paths are allowed, restrict to directed matchings with finite directed distances; the same path decomposition proves the corresponding formula, provided such debt is feasible. No claim that an arbitrary matching concatenates to a single trajectory.

S140 honeycomb wire energy, S170 hidden return distance, and S172 independent integral response parity charges meet in this exact transport budget. It also answers the peer's all-shore nonnegative feasibility distinction: a signed debt can always be transported in a connected graph, while nonnegative feasibility depends on directed reachability cuts. This does not turn arithmetic zero holonomy into Collatz convergence or perfectness.

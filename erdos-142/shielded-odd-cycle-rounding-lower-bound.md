# Thin exterior rounding really has a linear-width loss

The [shielded dyadic cover bound](https://github.com/eliottcassidy2000/each-problem/commit/1157876) gives weighted relative integrality gap O(H/L) when the old sites are at distance at least L and the new sites occupy an exterior window of width H<L. One cannot replace that dependence by o(H/L), even with unit weights and with both sets individually 3-AP-free.

Fix any rational L>H>0, and let k be the least integer strictly exceeding 2L/H. Choose rational increments e_i in (0,H/2), i=0,...,k−1, summing to L, and rational c_i in (0,H−2e_i). Define
```
u_0=L, u_i=L+sum_{j<i}e_j,    v_i=2u_(i+1)+c_i,
A={−u_0,...,−u_k,−v_0,...,−v_(k−1)},
B={0} union {c_i,c_i+2e_i : 0≤i<k}.
```
Then A is at distance at least L from the exterior endpoint zero, and B is in [0,H]. There is a nonempty open parameter region, using the relative topology of sum e=L, since e_i=L/k works. Avoid the finitely many proper hyperplanes on which A or B has duplicate labels or a nonconstant AP. For A a relation involving a v cannot be identically zero because its private c_i survives. Among the u's the successive partial sums have no forced midpoint: for indices i<j<l, the coefficient vector of u_i+u_l−2u_j is −1 on [i,j), +1 on [j,l), and zero elsewhere, so is not constant on the increments hyperplane. For B, private c_i coordinates likewise exclude forced coincidences or nonconstant APs: each c_i appears in only two labels, and in a three-label AP at least one c_i coefficient survives. The two labels sharing it are distinct because e_i>0. Choose a rational point in this open complement and clear all denominators together. This preserves L/H and makes the instance integral.

In distance coordinates a blocker edge joins a smaller u to a larger v if v=2u+b with b in B. Each v_i therefore joins both u_i and u_(i+1), and zero gives the closing u_0–u_k edge since u_k=2L. The graph on A contains a spanning odd cycle of length 2k+1. Assigning all half values gives fractional optimum at most k+1/2. The cycle edges with weight 1/2 give a feasible dual of that value, so the optimum is exact, regardless of other edges. The integral optimum is at least k+1. Thus
```
(τ−τ*)/τ* ≥ 1/(2k+1) = (1/4+o(1)) H/L   as L/H→∞.
```
This is a worst-case sharp order, not an optimal constant. It constructs neither a near-extremal parent nor a cheap exterior batch, and neither signed mean for Erdős #142 follows.

Archive comparisons: [cancellation pairs on named bad faces](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) motivate sharing a prescribed vertex while avoiding accidental coincidences; [the star-span audit](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd) supplies an analogue of preserving a witness even if extra constraints occur; [adaptive phase information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) distinguishes a universally small loss from an instance that forces loss. The progression-free restriction here is handled inside the literal parameter chart, not assumed from a generic graph.

# Frozen-lane matching is exact, but optimization over the other lane is neither submodular nor supermodular

Use the [frozen lane matching rule](https://github.com/eliottcassidy2000/each-problem/commit/3953bf6c73c8b4c6b380d50d323cde0bf5be39a9) for 2A∪(2B−1). Fix the AP-free parent B₀={1,2,6,7} in [7]. Vary A over the subsets of {1,3,4}, all AP-free. No member of B₀ lies in the mandatory shadow of A: the only possible middle indices from A with odd endpoint sum are 3 and 4. Thus the objective is just the maximum matching in the remaining conflict graph, or equivalently minimum deletion count from B₀.

For opposite-parity endpoints from B₀, their even-lane midpoint label (i+j−1)/2 is:
- {1,2}: 1;
- {1,6}: 3;
- {2,7}: 4;
- {6,7}: 6, which is never selected in this example.

Let g(A) be the exact deletion count. The sets {1,3} and {1,4} each give two adjacent edges, hence cost 1. Their intersection {1} costs 1, and their union {1,3,4} gives a three-edge path and costs 2. This violates submodularity: 1+1<1+2. Conversely {1} and {3} each cost 1, their intersection costs zero, and {1,3} costs 1, violating supermodularity: 1+1>0+1. Adding any affine term, including the size cost of A itself, does not repair either failure.

This certificate uses only actual 3-AP conflicts, not an arbitrary graph. So exact polynomial one-lane repair does not make the two-lane choice a submodular optimization by the same argument. It leaves open other optimization techniques and asymptotic gluing estimates.
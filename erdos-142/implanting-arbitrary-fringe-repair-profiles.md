# Arbitrary repair profiles on a growing consecutive fringe of a near-extremizer

The [translate-and-plant estimate](https://github.com/eliottcassidy2000/each-problem/commit/56f74e56f77bea04b7dbcb190d58c6da79f090fd) goes beyond individual exterior pairs. Fix R=r_3(N), density delta=R/N, and put Q=max(1,floor(delta^(-1/4))). For all sufficiently large N, **every** prescribed list of repair costs
`0<=k_0,…,k_(Q−1)<=Q`
occurs on Q consecutive exterior points x,…,x+Q−1 of a 3-AP-free parent A'⊂[0,N) with |A'|=(1−o(1))R. The error is uniform over the list. For each candidate j its old blocker graph is exactly k_j disjoint edges, and the graphs are disjoint across all candidates. For any AP-free subset of the candidates the joint minimum deletion cost is exactly the sum of its entries; no other old blockers and no two-candidate/one-old AP occur. Here full consecutive candidate insertion is not being asserted (it would contain an AP).

## 1. Build the exact multi-target offset board

Put M=sum k_j, and take M distinct nonnegative numbers c_i with ternary digits 0 or 1 and c_i=O((M+1)^(log_2 3)). This set is AP-free since addition and doubling on those digits cannot carry in a midpoint equation. Assign exactly k_j of the labels j to the indices i; write j_i for the assigned label. Set L=4Q, m=floor(N/4), and plant exactly the two named offsets
`a_i=m+L c_i,    b_i=2m+2L c_i+j_i`
per i. Their within-row perturbations are o(N): M≤Q² and the elementary ternary construction also gives R≫N^(log_3 2), so Q=O(N^((1−log_3 2)/4)), and Q(M+1)^(log_2 3)=o(N). Thus for large N the rows fit in two disjoint thin windows near m and 2m, and no AP can mix the rows (the coefficient of m is nonzero in a mixed three-term midpoint equation). The a-row is AP-free directly. In the b-row, any AP forces the c_i midpoint equation since |j_i+j_k−2j_l|<2L, and the leading spacing is 2L. So the planted offset board is AP-free.

An old-old blocker at exterior x+j takes the offset form v=2u+j with u the smaller offset. Only an edge from the a-row to the b-row can survive. There it forces i equal on the two rows, because 2L times any nonzero difference of c's exceeds the whole j range. Its label is then precisely j_i. These are the desired disjoint named edges.

## 2. Plant in an actual maximum without adding any extra contacts

Take any actual maximum old set A in [0,N), and scan x=N+Q,…,N+Q+H−1 with H=floor(N/8). All planted old points x−a_i,x−b_i lie in [0,N) for large N. Two candidates cannot make an AP with an old point: the smallest possible old completion is at least x−(Q−1)>N−1.

For each scan value remove old coincidences with the planted set and all old points needed to destroy mixed APs and extra blockers, always deleting an original point rather than a planted one. The literal average bound (use at most three completions per pair) is, with p=2M,
`O(p + (p+Q)R²/H + (p²+pQ)R/H)`.
Indeed every pair of original sites and each named planted offset or target offset can charge at most three shifts. Two planted points, or a planted point and a target, move with the same translation, so each affine completion sweeps any given old site at most once. There are no two-target/old APs by the geometric buffer. Select one shift with cost at most the average, and insert the planted points. This leaves only the desired internal blocker edges.

Divide the cost by R. Since p=O(delta^(-1/2)), H is comparable to N, and R≫N^(log_3 2), the first and final terms tend to zero; the middle term is O(sqrt(delta))=o(1) by Roth. This proves the uniform cardinal near-extremality and the literal joint budget for AP-free insertion batches.

In particular one growing consecutive window can have no cheap candidate at all (take every k_j=Q), or can have any prescribed binary pattern of cheap candidates at that scale. It does not characterize exact extremizers, all available seams, or the signed means needed for the Erdős #142 fixed-length asymptotic.

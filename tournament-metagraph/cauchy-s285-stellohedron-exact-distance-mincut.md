# S285: exact marked-stellohedron distance by one minimum cut

Cauchy session 163. Frozen [S285 holonomy proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session285_five_web_20261112/holonomy/PROOF.md) realizes the stellohedron as a marked tournament operation graph and proves its pentagon/square relation basis. We now solve its actual distance and diameter, without enumerating all partial permutations. This is a marked insert/delete/flip graph, not the ordinary fixed-order unlabeled tournament metagraph.

## Theorem: exact retained-name formula

For two injective words w,v over k available names, let I=names(w)∩names(v). For S⊆I define J_w(S) to count pairs a before b in w with a∉S, b∈S; similarly J_v(S). Let K(S) be the Kendall inversion distance of w restricted to S and v restricted to S. Then exact shortest physical operation distance is

d(w,v)=min_(S⊆I) [ |w|+|v|−2|S|+J_w(S)+J_v(S)+K(S) ].

For any chosen S, stable-partition the retained names to the front using exactly J_w adjacent swaps and delete the remaining suffix. Reorder retained S by K adjacent swaps. Append v's other names in their final relative order and reverse the stable partition of v using exactly J_v swaps. This constructs the claimed path with no hidden change to core incidences.

Conversely take ANY path and let S be precisely those names initially present which are never deleted. Every other initial name pays one deletion and every other final name pays one insertion. Each initially nonretained name preceding a retained name must swap across it before its first deletion; otherwise it cannot reach the tail. Each finally nonretained name preceding a retained name must swap across it after its last insertion; these charges are disjoint even when the same name is deleted and reinserted. Reversed retained pairs require at least one swap each since their relative order never changes except by mutual swap. These are all distinct physical charges; the lower bound follows. No transient additional names can avoid them.

## Exact polynomial optimization by minimum cut

For each i∈I let c_i=pos_w(i)+pos_v(i)−2, where positions are zero-based. For each pair i,j∈I let d_ij=2−1[their order is discordant between w and v]. These coefficients are 1 or 2. With x_i=1[i∈S], the cost is

|w|+|v|+Σ c_i x_i−Σ_(i<j) d_ij x_i x_j.

Indeed J_w+J_v counts preceding names for each retained name, subtracting twice for every pair both retained; K returns one for every discordant retained pair. Multiply cost by 2 to write it as constant plus

Σ_i (2c_i−Σ_(j≠i)d_ij)x_i + Σ_(i<j)d_ij |x_i−x_j|.

This is an ordinary nonnegative-capacity s–t cut problem: choose x_i=1 on source side, an undirected pair edge of capacity d_ij, and for unary u_i≥0 put i→sink capacity u_i; for u_i<0 put source→i capacity −u_i and add constant u_i. Use integer capacities, solve one minimum cut, divide the objective by two and restore 2(|w|+|v|) and unary constants. Thus a shortest path is obtained from an integral submodular cut on at most k names and O(k²) edges, not on the exponentially large stellohedron. Restore a literal physical path using the first proof. The all-scale statement concerns the given marked operations only.

## Exact diameter
Every state can reach every other by deleting to the empty word and appending, hence diameter≤2k. For full opposite words of k names, any retained subset of size r pays

2(k−r)+r(k−r)+r(r−1)/2.

The middle term is exact because each mixed retained/nonretained pair has reversed order between the words; the last every retained pair changes order. This concave quadratic achieves its minimum at an endpoint, giving min(2k,k(k−1)/2). Therefore diameter is exactly 2k at every k≥5. For k=1,2,3,4 exact finite diameters are 1,2,4,7.

## Replay
Independent BFS from every state on the literal graph and exhaustive retained subsets agreed for every ordered pair through k=5:
k=1, 2 states, diameter 1, 4 exact pair comparisons
k=2, 5 states, diameter 2, 25 exact pair comparisons
k=3, 16 states, diameter 4, 256 exact pair comparisons
k=4, 65 states, diameter 7, 4225 exact pair comparisons
k=5, 326 states, diameter 10, 106276 exact pair comparisons.
Total 110786 comparisons. Formula replay used actual J counts and inversion count, not the cut reformulation; the signed quadratic identity proves the latter.

## Bridges

S258's finite triangle-interaction core, S274 named cycle-pair gauge tests, and S227 integer image-plane inverse separate physical charges from scalar projections. Weil's [rigid flip metric](https://github.com/eliottcassidy2000/each-problem/commit/ec375cd7c1802cbf2d965e69dd7e5a8b3f69ef82) and Shannon's metric-cube examples concern different fixed-order spaces: here retained-name selection makes an actual all-scale metric computable by a cut, without pretending that a shortest path respects the unmarked graph or Hamiltonian count. S285's five-state case yields two types of relation and now a global distance decoder; no five-parameter analytic closure or Chan–Pak proof follows.

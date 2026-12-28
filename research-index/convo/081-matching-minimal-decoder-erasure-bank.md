# All minimum matching-register decoders, and the sharp one-erasure bank

Corpus passage 81, lines 41109–41683, coverage 36/93. The source gives the pentagon-plus-point decoder for an even tournament, the Chan–Pak atom reduction, and rank/discriminant of the square-sum forest. We classify every minimum edge bank and every minimum one-erasure bank for the source's *signed perfect-matching register*. No Hamilton counts are needed.

## Linear ambiguity and the graph of reads
Let n=2m>=4. Two orientations with identical signed perfect-matching products have binary difference x_ij satisfying sum over every perfect matching x=0. Matching a fixed quartet in three ways (complete the other sites by any matching) yields x_ab+x_cd=x_ac+x_bd=x_ad+x_bc. Fix a root r; these identities imply x_ij=s_i+s_j+c on all pairs: the values x_ij+x_ri+x_rj for nonroot pairs coincide by the quartet identity, then set s_r=0 and s_i=x_ri+c. Conversely the matching sum is exactly sum_i s_i+mc. Thus the register ambiguity is dimension n−1, after imposing sum_i s_i+mc=0 and identifying s with s+1. A bank of named edges F decodes precisely when no nonzero such x vanishes on F.

In a read graph F with k connected components:
* If F has an odd cycle, its x=0 equations force c=0. Spins are constant per component. The remaining parity equation is nontrivial exactly if a component has odd size. Modulo all-ones, the kernel has dimension k−1−[some component odd].
* If F is bipartite, write s_i=t_component+c b_i for a chosen bipartition indicator b. The remaining constraint is sum |component| t_component +(m+sum b_i)c=0. The kernel dimension is k minus its rank (0 or 1). Thus a bipartite graph decodes iff connected and m+sum b_i is odd. The parity is independent of bipartition choice for a connected even-order graph.

This proves the source's odd (n−1)-cycle plus singleton, but it is only one among many optimal banks.

## Exact minimum-size classification
At least n−1 read edges are required by the ambiguity dimension. With exactly n−1 edges the complete list of decoding graphs is:
(A) a spanning tree whose bipartition side size has parity opposite to m;
(B) two odd-order components: a tree and a unicyclic graph whose sole cycle is odd.

Proof: a connected graph with n−1 edges is a tree, so use the bipartite criterion. Disconnected decoders must have exactly two components, both odd, and an odd cycle; the cyclomatic number is exactly one. This yields (B). Conversely both cases satisfy the kernel criterion. The two forms are disjoint. This is a literal integral incidence/information distinction like the two forest marking defects in the source.

Number of labeled minimum banks:
  A_n=(1/2) sum_(1<=a<n, a+m odd) binom(n,a) a^(n−a−1)(n−a)^(a−1)
  B_n=sum_(s odd,3<=s<n) binom(n,s) U_s * tau_tree(n−s)
where tau_tree(k)=k^(k−2) for k>=2, tau_tree(1)=1, and
  U_s=sum_(odd l,3<=l<=s) binom(s,l)(l−1)!/2 * l s^(s−l−1).
For l=s the last factor is 1. The first formula counts bipartite trees by the two shores (matrix-tree on K_(a,n−a)), then divides by two. The second chooses the cyclic component, chooses its cycle and roots a forest at it; the rooted-forest Cayley count is l s^(s−l−1). These are exact counts, not merely existence.

| n | A_n | B_n | total |
|---|---:|---:|---:|
|4|4|4|8|
|6|480|1032|1512|
|8|113408|395776|509184|
|10|46494720|235672320|282167040|
|12|29829292032|205640736768|235470028800|
At n6, 1032 of the 1512 minimum banks are the disconnected odd-cycle type; it is not necessary to use the literal pentagon-plus-point.

## One erasure: sharp size and complete minimum topology
A bank tolerates an arbitrary single erasure iff removing any one read edge still decodes. It needs at least n edges. At n>=6 even, two disjoint odd cycles with total length n already suffice: deleting any edge leaves one odd cycle and one odd tree. Thus n is sharp. At n4 the sharp budget is 6, not 4 or 5: with m=2, c=1 and a two-versus-two spin partition gives a nonzero ambiguity supported exactly on each of the three perfect matchings of K4; tolerating an erasure needs both edges of each. The whole K4 indeed works, by the same kernel test (after any erasure remains connected with an odd cycle).

For n>=6, classify all n-edge banks surviving one erasure:
1. Two disjoint odd cycles.
2. Two odd cycles meeting at exactly one vertex (a figure-eight), plus a singleton.
3. A connected unicyclic graph with an odd cycle, which is possible only if n=0 mod4. At each cycle vertex, the attached rooted block has even size, the cycle-root has an odd number of children, and every nonroot vertex has an even number of children.

Proof. The bank has at most two connected components (a deletion must be type A or B). If disconnected, it has exactly two and no bridge, since deleting a bridge would make three. Each nontrivial component has at least as many edges as vertices. If neither singleton, equality of total edges and vertices forces both components to be cycles; both orders and both cycles must be odd. If one singleton, the remaining component is a connected bridgeless bicyclic simple graph. It is a theta or a figure-eight (suppress degree-two subdivisions). The theta has at least one even cycle, and deletion of an edge on the third arc leaves that even cycle, so fails. A figure-eight works iff both cycles odd.

If connected, n edges means unicyclic. An even cycle cannot have a bridge because deleting the bridge leaves no odd cycle; if no bridges it is the even n-cycle with balanced bipartition m,m and a cycle-edge deletion fails (A). For odd cycle, deleting a bridge must leave two odd components, hence each rooted branch subtree separated at any bridge has odd order. Equivalently every nonroot off-cycle vertex has even number of children. Deletions of consecutive cycle edges change the bipartition parity by exactly the size parity of the intervening attached rooted block; all must qualify as A, so all blocks have even size. Hence every cycle root has odd number of children. Each block has an odd number of vertices at odd depth relative to its root (sum the child counts of its even-depth vertices: the root contributes odd, all others even). As each block has even size, its color-side parity is independent of which side the root falls on. With an odd number of blocks the final tree's bipartition sides are odd. Type A demands m even. Conversely these rules give every bridge and cycle-edge deletion the requisite type, so are sufficient.

This also gives a compact counting species for minimum robust banks. Put C(z)=sum_(odd l>=3) z^l/(2l), T=z cosh(T) for rooted odd-subtree trees, A=z sinh(T) for even cycle-root blocks. The EGF for the n-edge robust banks at even n>=6 is
  C(z)^2/2 + z^6/[8(1−z²)^2] + [retain n divisible by 4] sum_(odd l>=3) A(z)^l/(2l).
The second term counts an isolated site, the marked common vertex, and the unordered pair of cycles through it (each has EGF sum z^(l−1)/2). The third is rooted-tree attachment to an odd cycle, filtered by m even. These are counts of literal read-edge sets, not path-count values.

Direct exhaustive replay at n4,6 enumerates all ambiguity vectors (7,31 nonzero) and all edge subsets (64,32768). Minimum decoders 8,1512; one-erasure optimum n4=6 (one bank) and n6=6 (100 banks, 10 two-triangle components + 90 figure-eights with a singleton). For any larger even n the explicit two odd cycles meet the sharp bound without a finite search.

Three archive lenses: [pentagonal signed matching decoding](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/pfaffian_pentagon_boundary_20261129/DECODING.md) supplies the starting identity; [marked Mac Lane reassociations](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mac_lane_tournament_comparisons_20261208/README.md) distinguishes odd-cycle coherence from numerical equality; [forest edge ownership repair](https://github.com/eliottcassidy2000/each-problem/commit/af84d14ab07165aa26590b689fac216b9f056ab5) keeps actual root placements. Parmenides' eight-state oriented tetrahedral mark likewise repairs a precise symmetry defect, whereas here an additional edge array repairs the whole linear ambiguity. This is a signed matching-register design theorem, not Hamilton-count enumeration or a proof of Chan–Pak.

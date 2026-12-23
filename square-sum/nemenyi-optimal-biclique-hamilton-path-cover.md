# Optimal Hamilton path covers of complete bipartite additive frames

S57 [archive checkpoint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session57_square_sum_magic_paths_20261025/README.md) proves that two paths suffice for the nine cross edges of K3,3, three for K4,4, but two cannot cover the p^2 distinct cross labels for p>=5. The following construction closes the minimum path number for every square biclique size, including composite n (not just the prime-plane classification).

## Theorem

For n>=1, the minimum number of undirected Hamiltonian paths of K_(n,n) whose edge union is the entire biclique is

    k(n)=ceil(n^2/(2n-1))=floor(n/2)+1.

The displayed equality includes n=1. There is an optimal cover in which every edge occurs at most twice. If all n² edge labels are distinct additive values, the same paths cover every label exactly in this edge-cover sense. No integer square-label existence is implied.

The lower bound is immediate from the 2n-1 edges in each Hamiltonian path.

### Ordered difference construction

Name left and right vertices L_x,R_y by Z/n. For each d let M_d be the perfect matching L_x--R_(x+d). These n matchings partition all edges. Two matchings M_d and M_(d+1) form a single Hamiltonian cycle: their alternating walk changes the left index by one, so visits all n. The choice of consecutive differences, not an arbitrary pair, works for composite n too.

**Even n=2r.** Pair differences (2j,2j+1) for j=0,...,r-1. Delete the edge L_(-j)--R_j of M_(2j) from the corresponding cycle. Each broken cycle is now a Hamiltonian path. The r deleted edges form a matching (left labels and right labels are separately distinct). Extend that matching arbitrarily to a perfect matching in the complete biclique. Order its paired vertices and traverse alternately from one matching edge to the next, adding cross edges; this gives one more Hamiltonian path containing all deleted edges. Hence r+1 paths cover every edge.

**Odd n=2r+1.** Keep M_0 aside and pair (2j-1,2j), j=1,...,r. Again delete L_(-j)--R_j from each cycle. In this case all indices -j,j are distinct, covering the 2r nonzero labels. Choose an order on the n matched pairs of M_0 in which -j is immediately followed by j for every j (for instance -1,1,-2,2,...,-r,r,0). Traverse each pair from R_x to L_x, joining consecutive pairs by L_x--R_y. The resulting Hamiltonian path contains M_0 and every removed edge. Thus r+1 paths suffice. For n=1 this is just the sole edge.

The first r paths in either construction have disjoint edges, since they came from disjoint matching pairs. The final path contains each edge at most once, so no edge occurs more than twice.

### Exact overlap debt

Every optimal k(n)-path cover has total repeat multiplicity

    sum_e (multiplicity(e)-1) = k(n)(2n-1)-n².

Our construction attains this with exactly that many edges of multiplicity two and no higher multiplicities. For odd n=2r+1 the debt equals r; for even n=2r it equals 3r-1. In particular K3,3 has one repeated edge, and K4,4 has five repeated edges. For K5,5 the optimum is three paths with two repeated edges; K7,7 takes four with three repeats. This is the optimal generalization of the archive's characteristic-three two-path cover.

The odd construction can be read as a perfect matching plus a disjoint collection of directed pair connectors (the -j,j marks), not just a union-size count. It connects the older nine-clock named-partner memory, the two-sheet incidence boundary in S54, and the modulo-odd multiplication-table additive carrier: the actual consecutive difference and matching index supply the overlap witnesses. These are graph-decomposition results and do not imply the existence of an AP/AP integer magic frame or a new congruent-number solution.

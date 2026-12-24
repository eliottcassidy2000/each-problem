# Transfer 242/5415 — S57 sharp Hamilton path cover of every square-sum K(n,n)

Historical source: [S57 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session57_square_sum_magic_paths_20261025/SYNTHESIS.md). The fixed-plane theorem gives square-sum bicliques at all odd primes, but two paths cease to cover their edge labels beyond 3. This transfer solves the exact minimal all-edge reading budget for the bare carriers, independent of the arithmetic decoration.

**Theorem.** For n>=2 the smallest number of unoriented Hamilton paths in K(n,n) whose union covers all n² edges is floor(n/2)+1. For odd n=2m+1, *every* optimal cover has precisely m edges read twice and no higher multiplicities, and these m edges form a matching. Each site not incident to this duplicate matching is an endpoint exactly once; the others are never endpoints. Every size-m matching can be the duplicate bank. For even n=2m there is an optimal cover with exactly 3m−1 doubled edges forming a linear forest, with no higher multiplicity.

Proof of lower bound: each path reads 2n−1 edges, so ceil(n²/(2n−1))=floor(n/2)+1. The degree identity for odd n in any optimal cover at a vertex v is n+e(v)=2(m+1)-a(v), where e counts excess edge multiplicities at v, a counts path endpoints there. Hence e(v)+a(v)=1. Therefore the duplicates are a simple matching; endpoint sites are exactly its complement. The total excess is (m+1)(4m+1)−(2m+1)²=m.

## Named construction attaining the bound
Write L_x,R_x, x mod n, for the two shores, M_d={L_x R_(x+d): all x}. Adjacent matchings M_d,M_(d+1) form a Hamilton cycle because composing the two shore bijections moves one step around Z/n. Pair M_0,M_1, M_2,M_3, ... , M_(2m−2),M_(2m−1). Delete one edge from each cycle to obtain m Hamilton paths.

Odd n=2m+1: the unpaired matching is M_(-1). For i=1..m cut L_(-i) R_(i−1), belonging to M_(2i−1). These cuts concatenate pairs of matching edges into the m disjoint four-vertex paths
L_i → R_(i−1) → L_(-i) → R_(-i−1).
The remaining block is L_0 → R_(-1). All arrows here denote path order in an undirected graph. Order these m+1 blocks arbitrarily and join consecutive blocks from right endpoint to left endpoint. There are (m+1)! choices for the last unoriented path with this block order (each has unique left-to-right orientation); it uses all unpaired matching edges and all cuts, plus m connectors already read by an earlier path. The connectors join distinct blocks, so neither cuts nor unpaired matching edges recur; each uses two distinct endpoints. This proves the sharp matching and multiplicity statement. The automorphism group S_n×S_n of the bipartite graph is transitive on size-m matchings, giving every prescribed duplicate bank by relabeling.

Even n=2m: cut L_(-i) R_i from M_(2i), i=0..m−1. These m cuts are disjoint. Extend the cut matching to a perfect matching, order its n edges as blocks from left to right, and join all consecutive blocks by cross-edges. There are m! ways to extend and n! block orders for this last path, giving m! n! distinct choices in this construction (the matching consists of the odd-position edges when the path starts at its left endpoint). It contains all cuts. The earlier m paths partition every other edge, so no edge is read above twice. Duplicate support is a subgraph of the final path, hence a linear forest; its size is (m+1)(4m−1)−4m²=3m−1.

For n=1 the trivial one-edge path suffices. This works for composite as well as prime shores. The construction depends on arbitrary indexing of the shore, not on primality or a multiplicative field structure.

## Reproducibility
Every size n=2..101 was constructed explicitly; checked all path lengths, distinct edges, degree profiles, full edge coverage and multiplicities. A Hamilton cycle minus a specified edge is connected; the final path is a concatenation of disjoint spanning blocks. Samples:
```json
[
  {
    "n": 2,
    "paths": 2,
    "dup": 2
  },
  {
    "n": 3,
    "paths": 2,
    "dup": 1
  },
  {
    "n": 4,
    "paths": 3,
    "dup": 5
  },
  {
    "n": 5,
    "paths": 3,
    "dup": 2
  },
  {
    "n": 6,
    "paths": 4,
    "dup": 8
  },
  {
    "n": 7,
    "paths": 4,
    "dup": 3
  },
  {
    "n": 8,
    "paths": 5,
    "dup": 11
  },
  {
    "n": 9,
    "paths": 5,
    "dup": 4
  },
  {
    "n": 10,
    "paths": 6,
    "dup": 14
  },
  {
    "n": 101,
    "paths": 51,
    "dup": 50
  }
]
```
The odd-shore exact bound is not just a total-count inequality: the unavoidable duplication graph has maximum degree one, hence its physical sites and endpoint deficits are explicitly determined. At n=3 it reduces to the archived two-path one-edge overlap; at n=5 there are three paths, exactly two duplicated disjoint edges. At n=27 there are fourteen paths, thirteen duplicates.

## Structural translations
- [S57 decorated K4,4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session57_square_sum_magic_paths_20261025/biclique-bridge/THEOREM.md): distinguish the exact edge labels from bare square-sum adjacency.
- [S57 two-path frame](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session57_square_sum_magic_paths_20261025/two-path-frame/THEOREM.md): the minimal path cover generalizes the inspection protocol, not the missing arithmetic equations.
- [S57 prime-plane frames](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session57_square_sum_magic_paths_20261025/prime-plane-frames/prime_plane_frames.md): apply to any fixed p²-label frame. For odd p each label is on exactly one edge, so the duplicate matching is an exact label read tariff; affine reparameterization vs arbitrary permutation remains distinct.
- Peer [Moore branch detour scaffold](https://github.com/eliottcassidy2000/each-problem/commit/2c9d8f792aa1ccdd200e70a0851bd36af2c15130) keeps a marked cyclic order under detours. Here the paired matchings first make whole cycles and specific cut marks control the overlap before a spanning path joins the pieces. No conditional Moore graph is constructed.

This does not give a magic-square-of-squares witness or a proof of integer K4,4 minimization. The arithmetic decoration remains essential.

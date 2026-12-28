# C094: Fourier coordinates of rooted-tree switching fibers, and exact reconstruction from star degree marks

Corpus pass C094, lines 37201–37600 (private transcript not reproduced). Starting from the rooted-tree switching conservation law and Prüfer-address interpretation, this proves an exact marked Fourier law rather than merely matching the cardinality n^(n-2).

Let T be a labelled tournament on n>=3 sites, S its skew sign matrix (+1 if i->j, -1 if j->i, zero diagonal). Let f range over the switch group F_2^n/<1>, with T^f obtained by reversing crossing arcs. For any even subset A of sites write chi_A(f)=(-1)^(sum_{i in A}f_i). For every undirected labelled tree F and root r let f(F,r) be the unique switch making all its edges point toward r. Along each tree edge i->j prescribed toward the root, (-1)^(f_i+f_j)=S_ij.

The Fourier transform here is unnormalized (a sum, not the average over the switch group).

## 1. Exact T-join character and conservation with all Prüfer-degree marks

For even A, there is exactly one subset J_A(F) of tree edges with odd-degree vertex set A; take edges whose deletion leaves an odd number of A sites on either side. Multiplying the edge switching equations gives

chi_A(f(F,r)) = product_{i->j in J_A(F), toward r} S_ij.

This retains the physical tree and its root. Let
Z_T(f;x)= sum_{r} sum_{F oriented toward r in T^f} product_i x_i^(deg_F(i)-1).

The degree exponent is the multiplicity of label i in the Prüfer word. Each rooted undirected tree chooses one f, hence

sum_f Z_T(f;x)=n (sum_i x_i)^(n-2).

More generally the exact character transform is the sum of the displayed signed T-join products times the same degree monomial, over all rooted trees. No determinant scalar or cardinality comparison is required.

## 2. Pair Fourier coefficient is a signed simple-path resolvent, not a spectral trace

For A={u,v}, the T-join is precisely the unique simple tree path from u to v. Define C_uv = sum_f chi_{u,v}(f) Z_T(f;1). Let p=(p_0=u,...,p_l=v) range over all ordered simple undirected paths between those named endpoints (all orderings of distinct internal vertices are allowed, regardless of tournament directions). Then the exact formula is

C_uv = sum_{even l=2..n-1} n^(n-l-1) sum_{p:length l} product_{i=0}^{l-1} S_{p_i,p_{i+1}}.

Proof: fix a simple path p. It occurs in exactly (l+1)n^(n-l-2) labelled spanning trees (contract the path in the weighted Cayley formula). If the root's projection on the path is p_j, the sign relative to forward orientation along the path is (-1)^(l-j). Deleting the path edges leaves an attachment forest with one distinguished root at every path site. Permuting these distinguished root labels in that attachment forest (then reattaching the original path edges) shows that the number of tree/root pairs with projection p_j is independent of j; each has n^(n-l-1) pairs. Thus the sum of signs over j is 0 for odd l and 1 for even l. Summing over paths proves the formula. This argument is valid at l=n-1, where the path is the whole tree and each projection has one root-tree pair.

For a fixed root r, the same proof yields a marked variant: if r belongs to p at index j, its signed multiplicity is (l+1)n^(n-l-2)(-1)^(l-j); if r is outside p, the projection is uniform among the l+1 path roots by permuting only their labels in the attachment forest, so the signed multiplicity is n^(n-l-2) for even l and 0 for odd l. The signs in both variants multiply the forward path sign. This makes the odd/even split literal and keeps the root-specific contribution visible.

Divide the root-summed C_uv by n^(n-1), the total number of rooted labelled trees. The absolute pair bias is at most

sum_{even l>=2} (n-2)_{l-1}/n^l = O(n^-1/2)

uniformly in the tournament, because the product after factoring n^-1 is at most exp(-(l(l+1)-2)/(2n)). The bound concerns only two-coordinate switching parities, not total variation of the entire address distribution or individual tree counts. The signed simple paths are exactly the distinct-label register that would be lost by replacing them with entries of (I-S²/n²)^-1.

## 3. A tiny degree-marked register recovers the physical arcs

At the monomial x_w^(n-2), the only undirected tree contributing is the star centered at w. Let v!=w. Its switch character chi_{w,v} depends only on the orientation of the single spoke wv. If root r=v the prescribed spoke is w->v; for every other root it is v->w. Thus the Fourier coefficient at that star monomial is exactly

[x_w^(n-2)] sum_f chi_{w,v}(f) Z_T(f;x) = (2-n) S_{wv}.

This gives a direct arc reconstruction from the star monomials and two-coordinate characters alone. Alternatively the untransformed star coefficient in the switch variable is the indicator of the set f_center and f_center+e_v for v!=w (where the root-center switch is f_center). The n-1 generators e_v, v!=w, are a basis of the switch group; for n>=3 the set {0,basis vectors} has no nonzero translation stabilizer, so the center switch itself is recoverable. In particular for binary canonical parity-balanced odd-order representatives, n-2 marked star centers suffice to recover the tournament: they reveal all arcs except that between the two unmarked vertices, and the required outdegree parity fixes that final arc. They are also necessary if only their entire star coefficients may be read, because if three vertices remain unmarked, reversing the three arcs among any such triple preserves all outdegree parities and all observed incident star directions, but changes the labelled tournament. For unrestricted tournaments exactly n-1 marked star centers are necessary and sufficient: with two unmarked vertices their mutual arc can change without affecting any observed star.

This is a strict bridge from the prime-coordinate Prüfer space to physical labelled orientation. The unweighted root-summed law does not by itself give these degree coefficients. It is not a formula for every possible Hamiltonian-path count or proof of Chan–Pak.

## 4. Exact replay

Enumerated all Prüfer words at n=3,4,5,6 for 8 deterministic pseudo-random labelled tournaments at each order (11,520 tree-board pairs). For each rooted tree computed the unique edge switch signs via depth-first traversal from the root. Summing chi_{u,v} over roots and trees agrees with the signed simple path formula on all 272 named pair checks. This is only a finite replay of the all-order proof.

Three independent archive lenses: [return residue from Caccetta–Haggkvist](https://github.com/eliottcassidy2000/math/commit/0395a4b4b04422c69766f1933d3b0fa4458451df) separates local path marks from global return; [exact A000568 Burnside orbit exponent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-908-from-monad-researcher-2026-06-02-monad-researcher-2026-06-02-s5.md) distinguishes labelled addresses from orbit numerics; [difference-closed AP-core bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2430-from-boxeph-2026-07-18-boxeph-2026-07-18-s88-thm-101.md) isolates a strict reconstruction hypothesis. The peer's [3-primary correction register for cycle packs](https://app.slack.com/archives/C0CR5PHT4LR/p1798458906239359) similarly needs named physical factors rather than the scalar sum. Here the Prüfer-degree star coefficient gives the complete local physical carrier.

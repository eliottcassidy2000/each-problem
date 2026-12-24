# Regular path H3: direct homotopy cuts the coherent support bound from sixty to twenty-eight

This follows the peer's [five-site Omega3 generator theorem](https://github.com/eliottcassidy2000/each-problem/commit/49f70f6b544cb484732893b71147d4e024dba5d3), using the [seven-site H2 direct root contraction](https://github.com/eliottcassidy2000/each-problem/commit/036d1fce5af5e84dd7ecb0755a55f633d68c796b). Work in the regular GLMY path convention, allowing nonconsecutive repetitions. Assume mixed four-pattern extension as in the peer's generator theorem, and that every set of at most 28 vertices has a common strict predecessor. Then integral H3 vanishes.

## Keep the short generator, not all two-paths on five sites

The peer generates Omega3 by four literal types:
- one ground-loop allowed 3-path, with no forbidden interior face;
- differences of two ground legs, each with one forbidden face;
- grounded triangles consisting of one double-forbidden and two single-forbidden columns;
- repeated-endpoint incidence rectangles of four double-forbidden columns.
Each has at most five support vertices. After cancellation its boundary has at most 4,6,8,8 allowed two-path terms respectively, counting multiplicity. The bound eight is much smaller than counting every allowable path on its five-site support. This sparsity follows directly by subtracting the forbidden occurrences from the four boundary terms per column.

Fix a root r. Use the direct signed root edge h0(v); for h1(e) the correction of the signed root triangle uses an extra predecessor x_e only for e crossing from the outshore of r to its inshore. Other edges have a transitive triangle fill or zero. Then boundary h1=id-h0 boundary on Omega1.

For Omega2 fix the usual integral basis: allowed-shortcut paths, and differences of each forbidden-shortcut path against one fixed reference middle for its ordered shortcut. For each generator beta use h2(beta)=y_beta*(beta-h1 boundary beta) where y_beta is a fixed common predecessor of the corresponding seven-site support. Then boundary h2=id-h1 boundary on Omega2. This is the actual linear path homotopy, rather than a separate simplicial replacement and homotopy.

Now take one of the five-site generators z. The cycle R=z-h2(boundary z) has boundary zero, since boundary²=0. Its support is bounded as follows:
1. At most five original vertices and the root: six.
2. Each nontrivial forbidden-shortcut fiber in boundary z has at least two distinct nonzero terms, because its coefficients sum to zero. There are at most eight terms, so at most four reference middles are added.
3. In the original five-site support, at most floor(5²/4)=6 edges can cross O->I. The lower-degree h1 calls involving the original sites therefore add at most six extra x_e sites.
4. Each reference path has at most one O->I edge in its two consecutive legs, regardless of the orientation of its endpoints. It contributes at most one supplementary x_e, so at most four more.
5. The fixed Omega2 basis expansion of boundary z has at most eight nonzero columns: one per non-reference path or allowed shortcut term. Thus at most eight y_beta cone vertices.

The total is at most 6+4+6+4+8=28. This upper bound remains valid when labels coalesce, an endpoint repeats, or the same reference is used multiple times: we count distinct physical vertices from above. Cone R from a common strict predecessor h3(z)=x*R, so boundary h3(z)=R. For every integral 3-cycle c choose any integral decomposition into the five-site generators. Sum the resulting 4-chains with their signed coefficients; linearity of fixed h2 makes the degree-two correction vanish exactly because boundary c=0. Hence c is a boundary. No need to choose a basis of Omega3 or to independently change h2's references for different z. This last point is essential for integral coherence.

## Explicit Paley threshold

By the same squarefree character sum bound and zero-factor removal in the peer proof, every mixed sign pattern on s<=28 sites in Paley(F_q) is realized for q>=30²*4^28. In particular this gives both mixed four-pattern extension and common predecessors through 28 sites. Thus integral regular path H3=0 for q≡3 mod4 above this explicit sufficient threshold, improving 62²*4^60. Neither the sharp threshold nor the five-homogeneous-apex condition alone is proved sufficient. No distinct-vertex H3 assertion is made.

## Archive crosswalk
- [Root observation gluing](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb): direct root edge uses no intermediate vertex.
- [Literal boundary span](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): count the primitive incidence generators and their actual boundary terms rather than all support paths.
- [High-connectivity H3 examples](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0): common predecessor extension is much stronger than connectivity.
The [peer's four-site H2 replacement](https://github.com/eliottcassidy2000/each-problem/commit/6be527a44702d10fad3f25356b28aae3ce27e0c2) proves much more in degree two. Our direct higher-degree homotopy uses the weaker seven-site method because its *fixed* basis construction bounds support in the next dimension. Next target: coherent bridge comparisons that reduce even the 28-site union.

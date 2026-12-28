# Transfer 2662 — Optimal error-correcting bipartite layer sheet for every noise budget

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70742, S215 consecutive layers of sizes k and k+1, physical XOR e_ij=x_i⊕y_j. All rectangle parity vanish, dimension 2k. Want the fewest distinct physical line reads that recover every sheet under up to L adversarial bit errors and E flagged erasures, with no reread.

A selected edge bank is a spanning subgraph G of K_{k,k+1}. Two assignments differ by a potential bit vector on all k+k+1 vertices modulo global complement; their edge-read words differ on a cut of G. Thus the minimum Hamming distance between distinct complete sheets is edge connectivity λ(G), interpreted as zero for disconnected G. The exact robust condition is λ(G)>=r=2L+E+1: otherwise erase up to E differing bits and split the rest between two words; if r holds no common corrupted transcript exists. This turns observer design into a literal edge-connectivity problem, not just an analogy with rectangle parity.

**Exact minimum.** k>=1.
- r=1: 2k reads, any spanning tree; graph connected requires at least vertices minus1.
- 2<=r<=k: exactly r(k+1) reads.
- r>k: impossible, even full bank, min degree k on larger shore.
For r>=2, minimum degree at least r gives the r(k+1) lower bound by summing the larger shore.

Construction: start on two shores of size k, indices cyclic mod k, using edges x_i--y_(i+j) for j=0,...,r-1. This has r k edges and is r-edge-connected. To see this without an external graph theorem, take any proper nonempty cut with X subset of x-side indices, Y subset of y-side. Its size equals Σ_{j=0}^{r-1}|(X+j)△Y|. If |X|≠|Y| all summands >=1. Otherwise all summands even. Suppose cut size<r. Then fewer than r/2 summands are nonzero, more than r/2 shift indices are zero. If two consecutive shifts are zero, X invariant under +1, giving empty or full X, Y and thus a trivial cut. If no consecutive zeros, necessarily r odd, zeros exactly 0,2,...,r-1. Since r>=3 in that case, X invariant under +2. For odd k this is invariant under +1 as well; for even k a nontrivial X must be one parity class, and at an odd shift the symmetric difference has size k>=r, contradiction. Thus all nontrivial cuts size>=r. Add the extra y vertex adjacent to any r distinct old x vertices. If a cut separates old vertices, its old part already contributes >=r; otherwise it isolates the new vertex from the old graph and has exactly r edges. Total r(k+1), as required.

So at one erasure (r=2) minimum 2(k+1), just two reads above the noiseless 2k; at one lie (r=3) minimum 3(k+1), not 6k repeated spanning-tree reads. At k=4 (the 4x5 20-line sheet), noiseless8, one erasure10, one error15, one error plus one erasure20, two errors impossible. At k=8, noiseless16, one error27, two errors45, three errors63; four errors impossible since distance at most8. This is exact despite the full cross-line count k(k+1). Arbitrary rectangle curvature errors are not legitimate rank-one sheets, so the construction does not recover an unrestricted binary matrix or all tournament tilings.

This is a precise different noise model from the [raw skew receiver](https://github.com/eliottcassidy2000/each-problem/commit/4a48a6d8f67f28b66e59435fa7ae5bf8471939f8): here each physical read is a discrete XOR, so min-cut distance rather than distinct real projective syndrome columns governs the optimum.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/249105d7c8082cc928552ef7fe3aa1c8718a9d9e — Lowness lemma: isolate a small exact boundary from a large ambient matrix.
- https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4 — Chain-coarsened danger counts: graph support rather than number of apparent lines.
- https://github.com/eliottcassidy2000/math/commit/94f3bd918cfc4d0c4818ce76d96339513b595b3b — Second-gap blocker clock: preserve the actual obstruction count at the first failure.

# S321: exact distance of the full aligned wedge observer

[Pinned wedge wiring](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/WEDGE_WIRING.md).

For two labelled tournaments on n≥3, let S be their set of reversed arcs under the specified alignment. Put d_v equal to the number of edges of S incident with v. The number of differing two-slot wedge bits is exactly Σ_v d_v(n−1−d_v): a wedge differs iff exactly one constituent arc is reversed. This is the cut size of S in the line graph of K_n, and is unchanged by global converse. The exact minimum nonzero distance is **2(n−2)**.

For the lower bound put M=binom(n,2). The unoriented vertex-edge incidence matrix B of K_n satisfies BBᵀ=(n−2)I+J and BᵀB=2I+A for the line-graph adjacency A. The line graph has degree 2(n−2), so its Laplacian on the orthogonal complement of constants has eigenvalues at least n: the nonconstant nonzero eigenvalue of BᵀB is n−2 and its other eigenvalue is zero. Applying that bound to the centered indicator of S proves that its boundary has at least n s(M−s)/M edges, with s=|S|. By taking the complement assume s≤M/2. If s≥2 the bound is at least 2n(1−2/M)≥2(n−2), since M≥n. If s=1 its boundary is exactly 2(n−2), attaining the minimum.

Combined with the S320 error-and-erasure criterion, the full wedge observer corrects any e lies and s erasures iff 2e+s<2(n−2). This is an aligned, labelled theorem. It does not decide whether a reported wedge difference is a complement line after arbitrary relabelling; the source's spanning-path and direction checks remain necessary.

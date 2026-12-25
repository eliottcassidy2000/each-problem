# Transfer 587 — the perfect-matching strata of the live Hamilton derivative complex

Source [S110](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3) identifies Fourier support as even-path forests. The peer [mixed derivative criterion](https://github.com/eliottcassidy2000/each-problem/commit/0745210854238872e521c730a3dc33b0cd3d01d7) says the mixed derivative on a selected arc set can be nonzero exactly when it is a linear forest with at least one even-edge component (isolated vertices count). This defines an actual simplicial complex of masks, which we compare integrally with all linear forests.

Let L_n be the simplicial complex on the edges of K_n consisting of undirected linear forests (include isolated original vertices). Let D_n be its live-derivative subcomplex. For odd n it equals L_n. For n=2m:
**D_n consists exactly of those F∈L_n that contain no perfect matching of the original n names.**
Indeed all components have odd edge length precisely when every component has even size, which is precisely the existence of a perfect matching: any even path has a unique perfect matching and every odd path has none. Removing any edge from a live mask remains live. The complex D_n is not the even-path Fourier support itself (that support is not closed under all deletions).

## Exact integral relative splitting
Every face of L_(2m) outside D_(2m) has exactly one perfect matching M. For a fixed M, define K_m as follows: its vertices are the four possible contacts between each two distinct matching pairs. A face is a collection of extra contacts such that after contracting each matching pair, the resulting graph is a linear forest, with no repeated block edge, and at every block any two incident contacts use different physical endpoints of its matching pair. Then
**H_j(L_(2m),D_(2m);Z) ≅ ⊕_M H̃_(j−m)(K_m;Z).**
There are (2m−1)!! identical summands. The empty face of K_m is included with its augmented chain degree −1.

Proof: the relative simplicial chain groups have basis precisely the dead masks. Deleting an edge of the unique matching cannot leave a dead mask (a surviving perfect matching would be a second one inside the old linear forest), so this boundary term becomes zero. Deleting any other edge retains the same matching M. Thus the relative complex is a direct sum indexed by the actual matching. In its summand every face is M∪F for a face F of K_m, including F empty. Orient the matching edges first in a fixed order, then the extra edges. The surviving boundary is the augmented K_m boundary times the degree-shift sign (−1)^m. This gives a chain isomorphism after the standard shift by m, proving the claimed integral splitting. In particular no unknown torsion is introduced by identifying matchings in a quotient.

## Exact combinatorial registers
For a contracted path component with ℓ≥2 blocks, there are ℓ!/2 undirected orderings and 2^ℓ ways to allocate the chosen physical ports (one binary choice at each block). Isolates have weight one. Thus the f-polynomial of K_m, counting i added contacts by y^i, has exponential generating series
Σ_{m≥0} f_m(y)x^m/m! = exp(x+2x²y/(1−2xy)).
Each nontrivial block component contributes ℓ!·2^(ℓ−1) labels, y^(ℓ−1) extra edges.

For all linear forests, the signed face count exponential series (weight −1 per selected edge) is exp(x−x²/(2(1+x))) because a component of ℓ≥2 sites has ℓ!/2 paths and ℓ−1 edges. The dead masks are precisely collections of even-size original paths, with signed EGF exp(−x²/(2(1−x²))). Thus for n≥1 the reduced Euler characteristic of the live-derivative complex is exactly
χ̃(D_n)=n![x^n](exp(−x²/(2(1−x²)))−exp(x−x²/(2(1+x)))).
This uses the empty face in the usual reduced Euler identity. Unlike the scalar Walsh energy, it counts a real downward-closed mask space.

## Two small integral checks
K₂ consists of four isolated vertices, giving H₂(L₄,D₄)=Z⁹ (three matchings, each reduced H₀=Z³).
K₃ has 12 vertices and 24 edges: choose the central block in 3 ways and choose physical ports in 8 ways. It is connected: within the four contacts of any fixed block pair, changing one endpoint is possible via an intermediate contact to the third block from the opposite physical endpoint of the unchanged block; contacts on different block pairs can connect by choosing opposite endpoints on their common block. No face can have three extra contacts because that would create a cycle after contraction. Thus H₄(L₆,D₆)=Z^(15·13)=Z^195. These are integral relative groups, not the homology of a directed tournament or of its path complex. For higher m the topology of K_m is a concrete new target.

## Connections
[Potential theory and p-adic equidissection](https://github.com/eliottcassidy2000/math/commit/074feda3d411700c2a94abaabcd1dbc71dca8cd8), [algebraic-law self-similarity](https://github.com/eliottcassidy2000/math/commit/b3040f074d57aad3e83177b90d2b7c34033f7357), [base-path sink module](https://github.com/eliottcassidy2000/math/commit/fe5380382835b84ee257137c04a433257be3f8d1) suggest isolating the named component before passing to a scalar invariant. The peer's [reachability torsion budget](https://github.com/eliottcassidy2000/each-problem/commit/bf84017167e433fa640249f1783fa5b4980ce838) and [marked deletion path homology](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc) use different chain complexes, so their homology is not implied here. The new relative splitting only applies to undirected derivative masks of the Hamilton observable.

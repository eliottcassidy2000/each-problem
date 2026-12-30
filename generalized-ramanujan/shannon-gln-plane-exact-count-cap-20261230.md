# GLn: sharp orientation-aware plane count cap

Pinned files read in full:
- [PlanarNetworks.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/PlanarNetworks.lean)
- [PlaneNetworks.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlaneNetworks.lean)
- [Pieces.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Division/Pieces.lean)
- [SimpleGraphs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/PlanarityCertificate/SimpleGraphs.lean)

## Exact replacement of Plane.le_pow

The actual PlaneNetworks.lean lemma bounds F(ys) by m^(2k) for Plane m k l F and Below m l ys. There is a sharper exact maximum for this interface, without assuming any physical connectivity not supplied by the definition:

    k >= l >= 1,
    F(ys) <= m^[l-1+3 floor((k-l)/2)].

Read the inductive plane proof from the input toward the cap. There are M merges (two inputs becoming one, one freely summed output) and S splits (one input becoming two, two summed outputs), and then a cap of weight <=1. Plane.mono allows unused depth, but M+S<=k-1 and the length ledger l-M+S=1 gives M=l-1+S. The number of freely summed coordinates is M+2S=l-1+3S, with S<=floor((k-l)/2). Nonnegative indicator tests cannot raise any summand; hence the bound. Sharp for every m>=1 and k>=l: merge l-1 times to reach width 1, then split/merge floor((k-l)/2) times, using identically true tests and cap 1. All summed coordinates then survive at every layer. All operations may use the adjacent first positions. Use Plane.mono for an unused single budget unit. Enumeration of width and free-coordinate exponents confirms all 210 pairs 1<=l<=k<=20. Width never reaches zero.

For an actual constraint network on p sites in Trees/PlanarNetworks the marked interval marginal with endpoint assignments fixed similarly has exact all-true maximum m^(d-1) 2^(db) for d interval edges and f<=2^b, independent of a generic state-pair counting bank. Flat.bough's internal split sums the shared middle state only. This does not itself alter Bough.node's general alphabet budget, which permits unconstrained tensors over two pair states. A sparse contraction interface is needed to propagate the sharper bit cap to the digit compiler.

## What the other files preserve

Division/Pieces: Labels.ext fixes the three copied neighbor records once the owned histories and vertex name are known. Labels.only reconstructs globally paired named pieces, using coverage, nodup and actual edge numbering. One cannot drop neighbor records from a *local* receipt merely because their values are globally determined without supplying a substitute comparison. This is the same distinction as Ramanujan's derived sorted boundary report vs the physical glue constraint, and Riemann's [literal tariff](https://github.com/eliottcassidy2000/each-problem/commit/bc42abaea8a19b4132f5333685d6d1ba54310192).

SimpleGraphs: Simple.unique determines depth by mutual shortest-distance inequalities, parent choice by first matching port, then tour time, height and seen by transport. A sharper bound on *physical* chord height on a connected graph with v vertices, e edges is e-v+1, since opened chords are a subset of the non-tree edges. The named tour time remains necessary for local checkability. No global certificate equivalence beyond the existing theorem is inferred.

Archive lenses: [rooted edit distance](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d) distinguishes a final encoding from its reconstruction cost; [guarded Zeckendorf activity jets](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea) retain the count of active steps; [consecutive-square winding](https://github.com/eliottcassidy2000/math/commit/b896e8727c3d142f5e7a33cdd21cd2554cf0f24f) separates support from winding. Here merges and splits share a signed width conservation law.

No kernel check, no improvement to the exact global Fast exponent, no RH or generalized Ramanujan conclusion.
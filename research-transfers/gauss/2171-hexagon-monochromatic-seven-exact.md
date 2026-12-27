# Transfer 2171 — seven colors are necessary for the literal monochromatic regular-hexagon tiling, not for every Eisenstein-periodic coloring

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55492 (S699n). The Loeschian norm restricts *ideal* sublattice indices, not arbitrary periodic sublattices of the triangular lattice; e.g. index 5 or 6 sublattices exist by scaling one basis vector. A valid exclusion needs geometry.

Tile the plane by regular hexagons of circumradius s with centers on a triangular lattice of nearest spacing a=√3 s. Take
1/(√21−2)<s<1/2.
Assign each entire cell one color (boundary ownership arbitrary). The cell interior diameter is <1, so same-cell points cannot be one unit apart.

Two distinct cells whose centers have lattice squared norm D=1,3,4 cannot share a color. Their center distance is a√D≤2a. The difference body of their open hexagon interiors contains the open disk of radius a (twice the inradius). Therefore along the center line, attainable distance values fill at least the open interval (max(0,a√D−a),a√D+a), containing 1: lower endpoint ≤a<1, upper endpoint ≥2a>1. This is a literal unit pair in the interiors, unaffected by the boundary convention.

The seven cells in one closed nearest-neighbor flower have center differences of norm D∈{1,3,4}; all pairs therefore conflict. Seven distinct colors are necessary, irrespective of periodicity or how the cells are named. It is not an arithmetic-only exclusion.

Seven suffice: write centers as a scaled/rotated Z[ζ6] and color by the residue modulo (2+ζ6), norm/index 7. Distinct centers of the same color differ by a vector of norm at least 7, so their Euclidean separation is ≥√21 s. Every pair of points in those cells has distance ≥(√21−2)s>1. Thus the literal hexagon-monochromatic class has chromatic number exactly seven throughout this open size interval. It allows aperiodic and nonideal periodic color assignments; neither can do better within this class.

There is even a scale-independent necessity for any regular hex tiling with 1/(2√3)<s<1/2, by the same seven-cell flower. For the smaller scales where two nearest cells cannot reach distance1 the local argument changes, and no seven-lower theorem is claimed there.

The restriction is the physical cell shape, not the field or an abstract periodicity assumption. This avoids the archived unsupported implication that every analytic/spectral method is doomed or every 6-coloring must be aperiodic. The plane's unrestricted chromatic number remains outside this proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0658045d4de9241aab797848a1dc5dbc342a9d65 — death-star-2026-07-21-S78: checkpoint - reserve THM-1858 (ndev!=2 spectral forbidden-value, PROVED) + HYP-8636 + spectral-graffiti scripts
- https://github.com/eliottcassidy2000/math/commit/11df36863ff72b8c550db67ce3393f7611ae4842 — kind-pasteur-2026-07-17-S128c45: THM-973 transcription+audit (coupled-orbit finding; no structural gap) + lavSum_odd general folded identity kernel-green + session log
- https://github.com/eliottcassidy2000/math/commit/4bca50a91195da1cb7d7fff6c949cc130233aa0d — claude-opus-2026-06-22-S2: deliver session close letter

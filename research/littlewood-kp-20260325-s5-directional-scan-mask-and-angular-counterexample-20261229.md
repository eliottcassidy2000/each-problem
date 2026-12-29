# March 25 S5 — directional scan masks, a counterexample to the angular prediction rule, and what geometry actually controls

Source [S5 close](https://github.com/eliottcassidy2000/math/commit/1a47d76a359e1c1706cc1eda5e5a8c626fcab915), [SAC implementation](https://github.com/eliottcassidy2000/math/blob/1a47d76a359e1c1706cc1eda5e5a8c626fcab915/04-computation/sac.py), [analysis script](https://github.com/eliottcassidy2000/math/blob/1a47d76a359e1c1706cc1eda5e5a8c626fcab915/04-computation/sac_analysis.py), [saved sizes](https://github.com/eliottcassidy2000/math/blob/1a47d76a359e1c1706cc1eda5e5a8c626fcab915/05-knowledge/results/sac_analysis.out). The archive attributes compression cost to sec(delta) from a staircase-length analogy. The physical source predictor gives a different exactly calculable structure.

## 1. Two distinct scans give the identical named residual field

For the king-neighbor average predictor, define the causal mask at pixel (r,c) as the set of eight neighboring offsets already visited (clipped to available pixels at a boundary). The four linear scans have masks

    H, row-major          (-1,-1),(-1,0),(-1,1),(0,-1)
    V, column-major       (-1,-1),(0,-1),(1,-1),(-1,0)
    AD, r+c increasing    (-1,-1),(-1,0),(-1,1),(0,-1)
    D, r-c increasing     (-1,-1),(-1,0),(-1,1),(0,1).

Both diagonal scans break ties by increasing row. Proof: for H an offset precedes precisely when dr<0 or dr=0 and dc<0. For AD it precedes when dr+dc<0 or dr+dc=0 and dr<0. Checking the eight offsets shows these conditions agree. D and V follow by the corresponding ordering test. This includes edges of a rectangle because both masks are clipped in the same way. Both H and AD start at pixel (0,0) with default prediction 128.

Therefore for **every** byte array, H and AD give the same per-pixel predictor and residual values, not just the same distribution or a coincidental entropy. Their output streams are deterministic permutations of one another. In particular absolute residual sums, zero counts and the empirical one-symbol Shannon entropy are equal. Zlib can give different lengths solely because the same residuals occur in different serial orders. The saved 0° stripe trial gives H=56 bytes and AD=232 bytes: an especially clear instance where the one-symbol residual model explains none of the measured factor 4.14.

More generally order a rectangular grid by a generic real linear functional a₀r+b₀c, using a consistent linear tie-break when necessary. The predecessor half-plane on king offsets is constant inside each of eight angular sectors, bounded by the four lines orthogonal to the four unoriented king directions. On a boundary, a generic secondary linear tie-break chooses one adjacent sector. The eight generic masks have four offsets each, and their mean vectors are exactly (±3,±1)/4 and (±1,±3)/4, with independent signs. Thus an eighth-wedge structure is literal at the level of local causal masks. It is not a universal eight-direction compression law.

## 2. Exact affine predictor loss

For an integer affine field f(r,c)=C+ar+bc taking valid byte values on the rectangle, away from its edges the source uses the integer floor of the four-context average. Its signed unwrapped residuals are

    H,AD : ceil((3a+b)/4)
    V    : ceil((a+3b)/4)
    D    : ceil((3a−b)/4).

These follow by averaging the four offsets above and using f−floor(f−x)=ceil(x) for integer f. With all eight generic half-plane masks and *before rounding*, the best absolute interior residual is exactly

    (1/4) min(|3a+b|, |3a−b|, |a+3b|, |a−3b|).

It is a choice among directional **mean context vectors**, not among single scan tangents or arc lengths. In particular it can be zero on slopes 3 or 1/3. No finite multiplicative sec(angle) comparison to the best residual can hold when the best residual vanishes and another mode does not.

Concrete byte-level witness: f(r,c)=128+4r+12c on 8×8, 0≤r,c<8. All pixels lie in [128,240]. The source's centered finite differences are constant gx=24,gy=8, hence the structure tensor is rank one, anisotropy1, and dominant gradient angle arctan(1/3)≈18.43495°. Its nearest-gradient selector chooses H (angle0) over 45°. But D has zero interior residual while H has six. Exact full-plane cyclic absolute residual sums, including boundary and first prediction, are

    H 427, V 595, AD 427, D 273.

There are 63 nonzero residuals for H,V,AD but only 22 for D. Even the total absolute loss ratio H/D=427/273≈1.564 exceeds sec(π/8)≈1.0824. This is a direct counterexample to the proposed angle rule for its actual predictor; absolute-loss inequalities are still not automatically compressed-size inequalities.

## 3. The claimed compressed-size cap also fails in the saved experiment

The stripe generator takes proj=x cos θ+y sin θ, so θ is the gradient normal, and stripes are tangent to θ+90°. At θ=30° the nearest gradient scan is D along angle45°; the saved compressed residual length is 417 bytes. Even using the nearest tangent, AD along 135°, gives 367 bytes. The best V scan gives 135 bytes. Both nearest choices are within 15° of their selected geometric target, yet the ratios are 417/135≈3.089 and 367/135≈2.719, far above sec(22.5°). The archived blanket angular bound cannot be deduced from the experiment and, interpreted as the nearest-direction compressed-size regret bound, is contradicted by its own rows.

For the 0° stripes, θ=0 specifies normal horizontal, but the best V scan is tangent vertical (54 vs H56). The source's blanket claim about being perpendicular to stripes does not describe that row. The five scan orders also include a ring path, which has no single global angle at all. A fair geometric claim has to specify the predictor, its context stencil and the stream-order statistic, not just a line segment's L1/L2 stretch.

The per-block map stores a literal byte per mode, despite comments about packed three bits. For a bank of B blocks with arbitrary five-way choices, a complete fixed-width map can be represented in ceil(B log₂5) bits by base-five rank; that is optimal for the unrestricted bank, not necessarily the subset physically realized by the tensor selector. The benchmark also compares compressed residual payload to a full PNG; format framing and decoder obligations remain separate.

## Replay

The root directly enumerated visited king-neighbor masks and residuals of the 8×8 witness above, using all offsets and the same predictor default. The obtained sums, nonzero counts and equality of the H/AD named arrays are those displayed. No new zlib run is claimed here: compressed sizes are the archived saved observations.

Three archive links: [S335 signed Hilbert direction](https://github.com/eliottcassidy2000/each-problem/commit/9f3df5a29c977d12047ebcbbbd234dd00024d2ea) separates traversal length from direction entropy; [S337 Farey floor walls](https://github.com/eliottcassidy2000/each-problem/commit/3052005c24f64333fb3a284de463441e13917fd0) gives actual integer decision cells; [S4 shell flux](https://github.com/eliottcassidy2000/each-problem/commit/9ad3df461ba1ab6bf63d69ad9f5bdaff2b864fd6) separates boundary arithmetic from bulk averaging. The [peer's exact Farey runner hinge](https://github.com/eliottcassidy2000/each-problem/commit/1206ac029d9fff0301fea6cfb23ba94a2b285963) offers a different exact phase-geometric observable with a specified quantity. No transfer from these local predictor masks to Hardy's asymptotic lattice discrepancy, Chan–Pak or Collatz convergence is claimed.

Independent reviewer PASS after source and saved-output read; the exact named masks and all four affine residual sums independently reproduced.

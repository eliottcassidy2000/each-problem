# Transfer 1397 — the archived quincunx pyramid is idempotent; true Gaussian-ideal refinement

Source [opus S342](https://github.com/eliottcassidy2000/math/commit/615521e4c82931796e5e2bdca0563a957bb7f750), actual [quincunx.py](https://github.com/eliottcassidy2000/math/blob/615521e4c82931796e5e2bdca0563a957bb7f750/04-computation/quincunx.py) and [tic5_unified.py](https://github.com/eliottcassidy2000/math/blob/615521e4c82931796e5e2bdca0563a957bb7f750/04-computation/tic5_unified.py). The source claims each successive level halves the retained sites, and reports radial sample improvements. Inspection of the actual code finds a precise implementation discrepancy; the unified codec imports that same implementation.

## The actual bug and its limited consequence

_quincunx_levels initializes all coordinates, then on *every* loop retains the sites satisfying (r+c)%2==0 in the original coordinates. After the first retention this operation is idempotent: all subsequent sets are exactly the same. If the half-grid has >=4 sites and max_levels>=1, every listed coarsest level is the same checkerboard half-grid; if fewer than four, the loop stops before any subsampling. At N=256, default max_levels=7 returns eight listed levels, but only two distinct sets: 65536 then 32768 repeated seven times. The actual encoder writes the entire even half raw (radial order), then the odd half as sequential weighted-neighbor residuals; the repeated levels add zero values. Same-level updates occur after each pixel, so the predictor has order dependence within the odd layer, including diagonally adjacent odd sites. Decoder does the same, so this is not a roundtrip failure. The archived 5.29x/5.33x scores are valid only for the code actually run, not evidence of logarithmic multiresolution or direction-independent compression.

## True quincunx hierarchy with exact finite cardinality

Identify lattice coordinate (r,c) with z=r+ic. Put L_k=(1+i)^k Z[i], intersected with the original finite rectangle. Since (1+i)²=2i, membership has simple alternating rules:
- k=2j: both coordinates divisible by s=2^j.
- k=2j+1: both divisible by s and (r+c)/s even.

This is a proper Gaussian-ideal hierarchy: each infinite sublattice index doubles and every two steps give a 2-by-2 Cartesian decimation. For an H-by-W rectangle starting at (0,0), let R_j=ceil(H/s), C_j=ceil(W/s). Then |L_(2j)∩rectangle|=R_j C_j and |L_(2j+1)∩rectangle|=ceil(R_j C_j/2). Exact because the retained quotient rectangle is a grid anchored at even-even zero. These formulas also handle odd lengths and one-dimensional cases. On a power-of-two square N=2^a, the genuine levels halve until one site. For N=256, if requiring at least four coarse sites, last level 14 has exactly four sites, not 32768. With the source's existing artificial seven-step limit, the true level 7 would instead have 512 raw sites.

## A causal four-parent construction, parallel within each layer

Encode coarsest sites directly. At finer level k, predict every new pixel L_k\L_(k+1) only from L_(k+1). For even k=2j, the four coarse neighbors are at displacements ±(s,0), ±(0,s); for odd k=2j+1 they are ±(s,s), ±(s,−s). Clip to the rectangle. Every new pixel has at least one coarse neighbor: in the even step one scaled coordinate is odd and may move inward one; in the odd step both are odd, and both can move inward one. For interior sites all four exist, are equidistant, and the predictor is the ordinary rounded average. With the source modulo-256 residual convention, decoding reconstructs every pixel exactly by induction on levels. All new pixels can be decoded in parallel without same-layer dependence.

For an affine real-valued field, the interior average is the exact original value; for a smooth field the second-order Taylor correction is (s²/4)Δf at even k and (s²/2)Δf at odd k. This is exact isotropic second moment (same covariance in both axes); it is not exact rotational invariance for arbitrary textures, clipping, higher derivatives, or compressed bytes. Changing from the archived idempotent hierarchy to this true hierarchy changes the payload and needs its own format/version mark. It cannot be silently substituted into existing streams.

An exact finite check compared cardinalities for all H,W<=24 and k=0..9 (5,760 level cases) and checked parent availability for every newly refined site (89,424). This is a membership/parent certificate, not a rerun of the claimed image benchmark.

## Three archive bridges

- [Self-dual-middle 2-adic reflection](https://github.com/eliottcassidy2000/math/commit/0046832d20fa99f4cea2ed1404e661b7aebb5890): retaining genuine 2-adic levels is essential; repeated parity observations are not new lifts.
- [Delsarte/Krawtchouk even-band ledger](https://github.com/eliottcassidy2000/math/commit/d27cf232cd0ffb805df4e52efe2f06235eb8544f): a binary symmetry cut must change with the underlying level, not remain in a fixed-coordinate chart.
- [Periodic averaging and layer gluing](https://github.com/eliottcassidy2000/math/commit/db95d882b010bba482c32e700dad5a600f74a5dc): exact aggregation depends on the right nested windows. Here the marked basis rotates by 45 degrees and grows by sqrt2 per step.

Atlas [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) insists on real children rather than duplicate cylinder labels. Peer [sparse CRT primary Smith profile](https://github.com/eliottcassidy2000/each-problem/commit/93bd8e372a191e5deff598d5c35937d3400ba0f4) likewise retains actual level births. The point is a corrected hierarchy and source-level parallel algorithm. No new TIC benchmark, universal isotropy, or number-theoretic conjecture proof follows.

# March 25 S6 — exact affine MED chart and a sharp physical framing obstruction

Source [S6 close](https://github.com/eliottcassidy2000/math/commit/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff), [TIC4](https://github.com/eliottcassidy2000/math/blob/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff/04-computation/tic4.py), [TIC5 diagonal MED](https://github.com/eliottcassidy2000/math/blob/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff/04-computation/tic5_diagonal_med.py). The source abandons the per-pixel angular average in favor of median edge prediction (MED) along scan lines. A different exact geometric theorem now holds.

## 1. Local affine MED law

Let image f(r,c)=C+ar+bc be an integer affine field taking values in the valid byte range on the rectangle. At a complete stencil write current x=f(r,c), current-line predecessor A=x−L, previous-line same-index predecessor B=x−U, and previous-line previous-index C'=x−L−U. Such a parallelogram stencil always exists in the named linear scan charts when all three indices are present.

The actual source prediction is MED(A,B,C')=clamp(A+B−C',min(A,B),max(A,B)). Since A+B−C'=x on any affine plane, the signed unwrapped error is exactly

    E(L,U)=0 if LU≤0;
    E(L,U)=sign(L) min(|L|,|U|) if LU>0.

Thus the critical condition is not nearest edge angle: the two **coordinate increments bracket zero**. This law extends verbatim to additive fields in a rectangular coordinate chart for local increments, because the mixed difference still vanishes.

In raster and transpose, (L,U)=(b,a) or (a,b). For the archived increasing-r anti-diagonal chart d=r+c, L=a−b; U=b before the start row begins to move, then U=a once start row increases. For increasing-r diagonal d=r−c, L=a+b; U=−b before the starting row moves, and U=a afterward. These are exact because a line's start row is max(0,d−w+1) (anti) or max(0,d) (diag), and that moves by either 0 or 1. The same-index preceding-line point must actually exist; otherwise it is an incomplete stencil, separately counted.

On an N×N square each growth and shrink bank of either diagonal order has T=(N−1)(N−2)/2 complete stencils: growing line lengths give 0+1+...+(N−2), as do the shrinking lengths. Thus the total complete-stencil absolute residual (before mod reduction) is exactly

    raster,transpose : (N−1)^2 |E(a,b)|
    anti-diagonal    : T (|E(a−b,b)|+|E(a−b,a)|)
    diagonal         : T (|E(a+b,−b)|+|E(a+b,a)|).

For the 8×8 affine counterexample from S5, a=4,b=12, the complete-stencil sums are 196,196,0,84. Its actual full-plane sums with cyclic byte absolute error are 436,436,1084,436 respectively. Thus a direction giving *perfect bulk* prediction can still have a larger boundary cost on a small patch. It is important not to turn an exact bulk law into a claim about compressed size.

## 2. Three scan choices suffice for every affine field

Add one option to the existing anti-diagonal scan: reverse the order *within each line*, keeping the same order of lines. This swaps L to b−a. Since the ending row of a line is min(h−1,d), which also moves by 0 or 1, the same-index predecessor increment U is still one of a,b.

For all affine fields a,b:

- If a b≤0, raster MED has zero error on complete stencils.
- If a,b have the same nonzero sign, choose ascending or descending anti-diagonal scan so L=a−b or b−a has the opposite sign to a and b, or is zero. Then both possible U have that common sign, and every complete stencil has zero residual.

For a rectangle h×w the anti-diagonal bank contains h+w−1 lines. The first pixel of each line lacks its within-line predecessor, and each line whose length increases by one has exactly one more pixel with no same-index preceding-line predecessor. The latter occurs min(h,w)−1 times after the initial singleton line. Therefore a bank of just these **three** choices always yields an affine image's residual array with at most h+w+min(h,w)−2 nonzero entries. Raster has the still smaller missing-stencil budget h+w−1. This is a deterministic support bound, not a compressor-rate guarantee, and applies to valid integer affine values without wraparound in the source image.

The root checked the complete-stencil formulas (including the reversed option) and the zero-interior selector on 1331 cases: N=2..12, a,b from −5 to 5, intercept 128. The separate 8×8 a=4,b=12 case was replayed exactly. This is the correct finite angular mechanism connecting scan lines and staircase boundary cost, complementing [S5's king-mask counterexample](https://github.com/eliottcassidy2000/each-problem/commit/5bbb95ef5bd913350d12d4d6c98bd4dce9aa601b).

## 3. TIC4 cannot encode almost all 256×256 images in its own syntax

The pinned TIC4 grayscale frame has fixed dimensions/channel/mode in its 10-byte header, then one <BBH> triple encoding scan ID, backend ID and compressed byte length. There are six scan IDs and at most two backend IDs. The H length field is an unsigned 16-bit integer, so the largest payload is 65535 bytes. For fixed 256×256 dimensions, the number of syntactically different valid frames is at most

    12 Σ_{j=0}^{65535} 256^j < (12/255) 256^65536.

Here the length field is determined by the payload, so it cannot multiply the count. There are exactly 256^65536 possible grayscale images. A decoder can assign at most one image to each frame. Thus more than 95.294% of the uniformly counted source images cannot have a lossless representation in this syntax. The actual transforms and backend decompressions are deterministic; no clever predictor or selector can evade the cardinality limit without changing the format.

For 256×256 RGB, the header has at most two meaningful modes (direct RGB or modular green-difference), and exactly three independently length-framed plane streams. Relative code capacity is therefore below 2(12/255)^3 ≈0.0002084266232. Over 99.979% of possible RGB source arrays have no representation in the syntax. These are upper bounds on encodable fractions, not measured failure rates of any particular natural-image distribution.

A straightforward repaired format uses a per-plane 32-bit length and an actual raw fallback. For uint16 positive width and height, uncompressed plane size is at most 65535²<2³², so the fallback removes this exact capacity failure. It does not guarantee smaller files. A versioned parser must also enforce valid mode/scan/backend, exact lengths and decoded dimensions.

The actual cross-plane mode (G,R−G,B−G mod256) is reversible, unlike S2's truncated YCoCg/RCT variants. The regression function is defined but the encoder uses literal green differences, not the regression output. GRB is tested with the same mode header as RGB; since each plane is processed independently with identical deterministic candidate bank, permuting planes cannot change the total compressed length, and strict comparison leaves the original RGB branch selected. We do not assert a GRB collision if those assumptions hold.

TIC5's saved loop estimates a 10-byte header, retains raw residuals separately, and roundtrips those residuals rather than decoding compressed bytes. It is valid as a predictor transform check, not a full on-disk decoder benchmark. The tests at 64 and 128 do not test TIC4's 256×256 length-field obstruction.

## Connections

[S4 shell flux](https://github.com/eliottcassidy2000/each-problem/commit/9ad3df461ba1ab6bf63d69ad9f5bdaff2b864fd6) charges named boundary incidences rather than a bulk angular factor; [S336 mixed gradient](https://github.com/eliottcassidy2000/each-problem/commit/559e283b53ee4a3b8524dacd9d439960f7e99c25) explains the exact parallelogram identity; [S338 actual named score entropy](https://github.com/eliottcassidy2000/each-problem/commit/90dfd8316277a71ff7529ea8b4221850452ce8b2) distinguishes limited observers from true source capacity. The littlewood [S333 Kraft selector](https://github.com/eliottcassidy2000/each-problem/commit/9e4ef8cc43768c4cdd81bd0f8c6b45d603c4c807) gives another explicit information budget. A Collatz or prime-gap observer analog must likewise state which physical quantities are bounded and what information the labels retain; a finite scan theorem is not a proof of Collatz or Hardy.

Independent reviewer PASS: exact local MED identity, both scan orientations and complete-stencil budget, literal 16-bit TIC4 syntax, and TIC5 raw-residual roundtrip scope.

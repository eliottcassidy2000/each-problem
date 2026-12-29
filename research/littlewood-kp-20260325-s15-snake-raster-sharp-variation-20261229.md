# March 25 S15 — exact snake/raster variation ratios and the limits of a rank fingerprint

Source [S15 close](https://github.com/eliottcassidy2000/math/commit/c599dbaae49462129631d2bbc5151ceb5381eea9), [unified codec](https://github.com/eliottcassidy2000/math/blob/c599dbaae49462129631d2bbc5151ceb5381eea9/04-computation/tic_unified.py), [saved 36 size estimates](https://github.com/eliottcassidy2000/math/blob/c599dbaae49462129631d2bbc5151ceb5381eea9/05-knowledge/results/tic_unified.out). The archive calls snake scanning a free one-percent gain and proposes an M²/rank selector. There is an exact geometric first-difference theorem with a different scope.

## 1. All-image variation comparison in any metric

Let a rectangular h×w array have entries in any metric space (for bytes one may use cyclic absolute distance). For each scan define total variation as the sum of metric distances of consecutive visited entries, excluding the first anchor. Compare raster (every row increasing column) with snake (even rows increasing, odd rows decreasing, using zero-based rows).

Let H be the sum of all horizontal adjacent distances in every row, H_odd the sum belonging to odd-indexed rows. Both scans use exactly the same horizontal undirected edges, so the only difference lies in h−1 inter-row seams.

At a seam from an even row r, the raster jump is from its right endpoint to the next row's left endpoint; snake goes from right to right. By the reverse triangle inequality the difference of those two distances is bounded by the distance between the endpoints of that next **odd** row, hence its horizontal variation. At a seam from an odd row r, raster jumps from its right endpoint to the next left endpoint; snake goes from left to left. Now the distance difference is bounded by the endpoints' distance within that preceding odd row. Each odd row is charged at most twice, hence

    |TV_snake−TV_raster| ≤ 2 H_odd ≤ 2H.

Since both total variations are at least H, the ratio in either direction is at most 3, with the inequality interpretation if one is zero. This factor is sharp whenever h≥3 and w≥2: use first row constant 0, second row monotone from 0 to 1, third row constant 1, and all later rows constant 1. The horizontal cost is 1; both raster seams have cost zero and both snake seams 1, giving raster=1, snake=3. Swapping the two outside constants and padding with the new third-row constant gives the opposite ratio. For h=2 the bound improves to 2 (one seam), attained by a similar two-row example. For h=1 or w=1 they are equal.

This is a rigorous metric comparison independent of image distribution. It does not claim a ratio of compressed byte lengths. It also shows that the snake being a nearest-neighbor path in the *spatial* metric does not make it optimal for variation in the *value* metric.

## 2. Exact affine chart

For the affine integer field f(r,c)=C+a r+b c without wrap in its value metric, raster has exactly h(w−1) increments b and h−1 seam increments a−(w−1)b. Snake has ceil(h/2)(w−1) increments b, floor(h/2)(w−1) increments −b and h−1 seams with increment a. Their unwrapped absolute variations are

    R = h(w−1)|b| + (h−1)|a−(w−1)b|
    S = h(w−1)|b| + (h−1)|a|.

For b≠0 and w≥2, triangle inequality shows the absolute difference of the seam terms is at most (h−1)(w−1)|b|, so the ratio in either direction is bounded by 2−1/h. Both extremes are attained by a=0 or a=(w−1)b, respectively. For b=0 the two agree. These are exact metric ratios on the affine chart. They need not coincide with the general three-bound, because affine slopes cannot put all horizontal variation on odd rows.

Concrete 8×8 byte example f=7r+c gives raster variation 56, snake 105 with all values in range. The simpler f=c gives raster 105, snake 56. Both traverse each pixel once. Geometry alone cannot select the better value predictor; the gradients and seam directions are named contributors.

## 3. An arbitrarily large exact marginal-entropy counterexample

For even N divisible by 256 take the N×N byte field x(r,c)=c mod256, with c starting at zero. Use first differences modulo 256 and retain the first byte as anchor. The raster stream consists of one initial zero followed by N²−1 ones: all row seams also give +1 because N is a multiple of 256. Its empirical one-symbol entropy is h₂(1/N²)→0.

Snake has N zero entries (anchor plus N−1 vertical seams) and N(N−1)/2 each of symbols +1,−1 mod256. Its empirical marginal entropy is exactly

    h₂(1/N)+(1−1/N) →1 bit/symbol.

Thus even on a literal modular ramp there is no uniform marginal-entropy gain from changing to serpentine order. This is not a measured zlib comparison; the two streams may be differently easy for a coder to exploit beyond one-symbol frequencies. It complements [the earlier signed Hilbert result](https://github.com/eliottcassidy2000/each-problem/commit/9f3df5a29c977d12047ebcbbbd234dd00024d2ea) by a different simpler path pair and the exact all-image metric bound.

## 4. An M²/rank fingerprint does not retain physical variation

For even width w, take a nonzero array whose rows are all the identical vector with w/2 zeros followed by w/2 entries 128. Rearrange the columns to alternate 0,128. Both arrays have rank one, identical singular values, Frobenius norm, entry histogram and column multiset, as they differ only by an orthogonal column permutation. The horizontal absolute/cyclic variation across all rows is 128h in the first and 128h(w−1) in the second. Thus the named spatial variation is not determined by the full singular spectrum, let alone rank or scalar energy. Whether a particular practical codec picks different modes requires a backend test; the theorem makes no such prediction.

The archive's claimed M² selector is not computed in this pinned unified program: encode_unified simply tries all seven listed methods and returns a size plus one byte and a method name. The 36/36 synthetic results across sizes 64,128,256 compare those estimated payload lengths to complete PNG files, not emitted, decoded unified packets. The source still has the previously verified LPC post-fit coefficient-quantization issue, dropped backend IDs, concatenated sorted streams and always-uint8 column indices (aliased at widths beyond 256). The valid snake permutation and causal modular delta transform themselves are reversible. None of these observations establishes an actual whole-selector collision or a universal compression ratio.

Three archive lenses: [S5 angular mask theorem](https://github.com/eliottcassidy2000/each-problem/commit/5bbb95ef5bd913350d12d4d6c98bd4dce9aa601b) distinguishes physical stencil and path ordering; [S12 rank-one rounded contour](https://github.com/eliottcassidy2000/each-problem/commit/b2f78b1a7dc04d450466ffb416cda07825fb8f82) keeps the exact topology ignored by a scalar rank; [S14 locality split](https://github.com/eliottcassidy2000/each-problem/commit/7f14a5180e06aa663e00a4747d1ab0f3be022ca2) gives an exact entropy relation for a specified Markov model. The geometric inequality above prices the true boundary seams rather than translating a spatial staircase-length constant directly into an arithmetic or code-size bound. No Hardy discrepancy, Chan–Pak or Collatz proof is implied.

Independent review PASS on the affine increment counts, modular marginal entropy, identical-rank variation witness, source metadata, and the sharp metric factor-three theorem.

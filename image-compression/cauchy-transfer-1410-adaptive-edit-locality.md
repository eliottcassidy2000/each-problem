# Transfer 1410 — exact adaptive-filter edit locality and sharp row amplification

Source: [opus S353 v4](https://github.com/eliottcassidy2000/math/commit/61817796bfd016b57730dc4c34ee11b80b3c92d5), actual `04-computation/tc.html` read at that revision. The new source uses assignment to DOM event-handler properties, not unbounded repeated registration for the main drawing callbacks. But toggling into draw mode explicitly copies origCv to the displayed canvas without changing the hex data; after previous edits that can be an older raster. The asynchronous PNG size callback also reads the current global ticData rather than a captured matched revision. Decoding and export should operate on a revision-qualified immutable raster or byte state and discard outdated callback outputs. This is a source audit, not a claim to have executed browser UI tests. The mathematical result below gives a stronger incremental reencode interface for drawing.

## Exact locality of scores and winning filter records

Let X be the raw byte plane, and choose each row's predictor independently by minimizing the circular residual score with the source's first-tie convention. Every candidate score for pixel (i,j) depends only on X(i,j), X(i,j−1), X(i−1,j), X(i−1,j−1), using zero for missing neighbors. For a raw edit at u=(i,j), only the candidate residuals at
    (i,j), (i,j+1), (i+1,j), (i+1,j+1)
can change, intersected with the actual raster. This is an exact dependency, including nonlinear Paeth and MED. A set E of altered pixels therefore changes at most 4|E| candidate sites, and only rows containing an edit or immediately following one can select a different filter. The order used by Deflate does not enter this statement.

Maintain for each row the six scores and its selected filter. Recompute each candidate residual just at the union of affected sites and repair the old score by subtracting its old contribution and adding its new one. This requires O(|E|) predictor evaluations with fixed six filters, if old pixels are still available and repeated sites are deduplicated. If a row's chosen filter stays fixed, only affected sites of its serialized row residual need updating. If the winner changes, that row may need a complete new residual record, so the exact worst-case work for updating the raw predictor payload is O(|E|+w K), with K the number of changed-winner rows, w width. The full Deflate stream has a separate nonlocal dictionary, and this does not prove local compressed-byte edits or speed gains.

One can certify that a row winner f remains selected without evaluating all candidates: if its old gap to any f' is strictly greater than L_f+L_f' where L_g bounds score changes for g, there is no crossing. Always L_g≤128 times the number of affected sites on that row (or sharper exact contribution bounds), because each circular distance score is in [0,128]. This is an exact guard, not a claim that natural images have large score margins.

## A one-site edit can force a whole-row payload change

For every even width w=2n, n≥3, use the first row
    (1,2,1,2,...,1,2).
At missing previous row the filters collapse to three: NONE=UP, SUB=Paeth=MED, AVG. The NONE score is 3n, SUB score 2n, AVG score 2n+1. Hence SUB is the unique winning predictor up to the stated exact duplicates, with its filter ID chosen.

Edit only the second pixel from 2 to 5. The three scores become respectively 3n+3, 2n+6, 2n+5. AVG is now the unique winner. The old serialized residual row is (1,1,255,1,255,1,...); the new one starts (1,5,255,2,0,2,0,2,...) with the remaining alternating pattern. Exactly w−2 residual bytes differ, and the filter byte differs too. Thus **one raw pixel can change w−1 bytes of the inflated chosen-filter record**, even though each fixed candidate has only two affected sites on that row. It is the discrete switching of the predictor, not propagation of an old residual, that creates the amplification. This is an exact counterexample to unconditionally sparse incremental editing in this codec family.

In contrast, keeping the chosen old filter after an edit would update only the local residuals but sacrifice the optimizer. That is a legitimate format-preserving tradeoff if one explicitly chooses it and accounts for subsequent entropy coding.

## Archive lenses

- [Adaptive one-lie parity membership](https://github.com/eliottcassidy2000/math/commit/e35a4783a1850d8c2f511b5c4dfb5fe4a862e53e): an adaptive state requires actual reports and cannot be replaced by a nominal list of possible tests; similarly an old winning ID is not certified after an edit unless its margin survives.
- [Historical Hilbert/raster adaptive selection](https://github.com/eliottcassidy2000/math/commit/7c873a96ed258b39bb49a98fe781caca28198f11): a changed scan or filter is a larger discrete operation than a changed pixel; the present exact amplification concerns row filter selection, not benchmark ratios.
- [Sparse permanent full-margin threshold](https://github.com/eliottcassidy2000/math/commit/78af4faa3717a60caff3a0749865c1f81eea6f6b): retaining the full named row/column observer can explain a fluctuation while a scalar count cannot. Here keeping all six candidate row scores enables certified local updates.
- [Lagrange's spatial cut register](https://github.com/eliottcassidy2000/each-problem/commit/4c03ae5996112112a6983aad1eaafed59cdff1a2) separates physically adjacent domains from abstract marker assignment. The new winner-switch example has a nonlocal effect within one row despite a genuinely local dependency graph for each fixed predictor.

No image or other media was processed or generated, and no software patch or benchmark is claimed. The local dependency bound and the all-width counterexample are precise mathematical conclusions.

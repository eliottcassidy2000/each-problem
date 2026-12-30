# Transfer 1404 — the exact one-third predictor gap and a bounded selection error

Source: [opus S349](https://github.com/eliottcassidy2000/math/commit/52ccdb845881b0700fd7afde0fe1f88dc791c541), actual C source `04-computation/tic.c` read at the pinned commit.

## Predictor geometry

For integer neighbor bytes a,b,c, let D=|a-b|, P the Paeth predictor and M the median-edge detector (MED), with the exact tie rules in the source. If c is outside the interval with endpoints a,b then P=M: the nearest of a,b,c to a+b-c is exactly the clipped endpoint selected by MED. If c is inside, normalize by assuming a≤b and set u=c-a. MED is a+b-c, and Paeth selects the nearest of a,b,c to this value, so
|P-M| = min(u,D-u,|D-2u|).
For u≤D/2 this is min(u,D-2u), and the other half is its reflection. Hence max over integer c is floor(D/3), attained at a nearest integer to a third or (with the appropriate rounding) two thirds of the interval. At full byte range the bound is 85, attained exactly by a,b=0,255 in either order and c=85 or170. The equality P=M holds outside the strict interior and also at the midpoint when D is positive and even. For D=0 it holds everywhere. The count of equal triples is
256²+2Σ_{D=1}^{255}(256-D)[257-D+1_{D even}]=11,282,688.
All 16,777,216 byte triples independently replayed, with these exact maxima and equality count.

The source's row cost is the circular distance d_256(x,p)=min((x-p) mod256,(p-x) mod256). Since this is a metric, its Paeth/MED row score difference in magnitude is at most Σ_j floor(|a_j-b_j|/3) over sites whose diagonal neighbor lies strictly between the two others; the other sites contribute zero. It is also bounded exactly by the sum of the displayed minimum formula, which is independent of the current pixel. This is a deterministic cap on the *surrogate* score, not a guarantee on compressed size. A constant nonzero row already demonstrates the lack of equivalence: NONE has zero marginal entropy but a positive score proportional to width, while SUB has much smaller score and positive marginal entropy.

On a first row the source has b=c=0: NONE=UP, SUB=Paeth=MED, and AVG is distinct in general. On a width-one plane a=c=0 for every row: NONE=SUB, UP=Paeth=MED, and AVG is distinct in general. Exactly three representative filters suffice there, keeping the first ID in source order to preserve tie behavior.

## Exact work and selection audit

The archived RGB loop calls encode_plane 9 times (three transforms × three planes), evaluates 54 filter-plane combinations, and calls deflate for at most six full payloads (three transforms × two strategies), not 36 deflate trials. Each of the six predictors can be evaluated in one shared neighbor pass; write only the selected row after its scores are known. This does not require changing the wire format. Actual speedup requires measurement.

For successfully compressed candidates, the code compares the new payload size csize against best_size, which after the first success includes the 12-byte header. Thus a later accepted candidate can be up to 11 bytes larger than the previous accepted payload. Given a first accepted minimum payload anywhere in the three-candidate menu, the final payload is at most that minimum plus 22 bytes; if the global minimum is tied/rejected after an earlier accepted record, then that accepted record already has payload no larger. In fact a global-minimum candidate cannot be rejected while a record exists, since the comparison includes its header. This bound is sharp for the abstract three-candidate size ledger (increments of 11), not a claim such sizes are attainable by images. Keep best_payload separate and add 12 only once, for exact optimal selection.

The same source needs dimensions/channel/version/transform validation, checked size arithmetic, allocation and output capacity checks, correct decompressed-length and filter-ID checks, and an explicit failure return if no candidate succeeds. These are requirements for a reliable decoder, separate from the predictor theorem.

## Archive connections

- [Circular interval distance budget](https://github.com/eliottcassidy2000/math/commit/dd85da311b2285f883968955b9dfa4be59c5907f): use the genuine circular metric rather than its signed representative.
- [Full cube-class one-third distance scale](https://github.com/eliottcassidy2000/math/commit/fcf6f9167163b0a29704b56d2197f5d3393f6245): a distinct one-third phenomenon caused by full ternary coordinates; this predictor gap instead arises from two linear branches meeting at a third.
- [Clean-erasure threshold switching](https://github.com/eliottcassidy2000/math/commit/9521bf0227bb4d37e66b59aa9786e08063928ac2): a small change in the budget switches the extremal construction; here the row guard can be solved exactly before compression.
- [Nemenyi's spanning-tree independence ratio](https://github.com/eliottcassidy2000/each-problem/commit/49522d8be8ddb099206c23c70250fbb65cf4e214) distinguishes a bound for a chosen decomposition from graph-only invariance. Similarly the row distance bound depends on the literal neighbor chart, not only global histogram.

No benchmark or asymptotic natural-image claim follows.

# Transfer 1436 — benchmark selector cancellation, not win counts

Source [S18 archived 31-row numeric benchmark](https://github.com/eliottcassidy2000/math/blob/f0c80747d4b8303d9913e64c7a9aabcc95b1249e/05-knowledge/results/tic_vs_qoi_vs_webp_all_images.out). We use published byte counts, not personal source images. Its companion message confirms S17's pm removal defect, independently corroborating the previous transfer.

## Exact selector theorem

Given two comparable admissible encodings for each item i, let A_i,B_i be their costs (bytes) and Δ_i=B_i−A_i. A feature partition P gives the selector a class label, but it must choose the same codec for all items in a class. Let W=Σ_i B_i. For the optimal such deterministic table, its exact cost is
    C(P)=W−Σ_{S∈P} (Σ_{i∈S} Δ_i)_+.
The per-item oracle costs W−Σ_i(Δ_i)_+. Consequently the oracle deficit of P is exactly
    C(P)−C(singletons)=1/2 Σ_{S∈P} (Σ_{i∈S}|Δ_i|−|Σ_{i∈S}Δ_i|).
Proof: choosing A throughout S saves Σ Δ_i relative to B; choosing B saves zero. The identity follows by x_+=(x+|x|)/2. Refinement can only improve cost by the triangle inequality, and it improves strictly precisely when the refinement separates subgroups with nonzero opposite signed total margins within a class. The oracle deficit vanishes iff each class contains no pair of opposed nonzero item margins. This is exactly the cancellation mass, not the count of A wins.

If A incurs an additional fixed switching overhead c per use, replace every Δ_i by Δ_i−c. Oracle gain versus always B is the convex piecewise-linear function Σ_i(Δ_i−c)_+, with breakpoints exactly at the positive margins and slopes minus the number of profitable switches. This assumes overhead is paid only on A; a common format tag overhead must be deducted for every encoded item instead. Cost and fidelity comparisons still require the same target data.

## Archive replay
The 31 table rows sum to:
* PNG: 360,050,260 bytes
* TIC: 288,976,850 bytes
* WebP-LL: 280,225,720 bytes
* per-item best of TIC and WebP-LL: 278,846,333 bytes

All 31 rows have either TIC or WebP as the listed winner (7 and 24 respectively). QOI was actually measured on only 14 rows; it was skipped on 17, so one cannot infer its ranking on all 31. TIC is larger than PNG on row 25 (292,920 vs 287,841), contradicting the archived prose that both TIC and WebP beat PNG on every image. The positive TIC savings relative to WebP, sorted, are 67,729; 87,455; 100,406; 131,626; 246,280; 323,891; 422,000 bytes. They sum to 1,379,387 bytes. The oracle's relative gain over always-WebP is only 0.49224%. Always-TIC spends 3.12289% more bytes than always-WebP across this fixed byte-weighted corpus. This is distinct from an unweighted mean of compression ratios or win frequencies.

A two-class selector using only HEIC versus all other source rows picks TIC on HEIC and WebP on non-HEIC; its saving is exactly 643,378 bytes and it captures 46.64% of the oracle savings, leaving 736,009 bytes unseen. On this data that feature is predictive, not a proof of a population mechanism. For this finite pair of codecs the complete overhead threshold law is the sum of the seven ramps above; if c≥422,000 bytes then even the oracle cannot improve on always-WebP. No estimates under missing QOI or unsupported browser formats are treated as material byte lengths.

These data are archived measurements only; no new encoding run, population inference, losslessness revalidation, or source-image access is asserted. Counts of winners alone cannot prove the archived claim concerning noisy-sensor Laplacian residuals or VP8L predictor superiority.

Three archive lenses: [variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4). The peer [two-read Vandermonde contrast](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) keeps literal signed values rather than their anonymous class counts. The selector-deficit formula is the exact information loss of coarse class conditioning in a two-choice decision problem; it can also quantify observer partitions on tournament classes when their two costs are valid.

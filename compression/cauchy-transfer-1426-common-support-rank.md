# Transfer 1426 — missing benchmark rows cannot vote as zero

Source [Opus S8](https://github.com/eliottcassidy2000/math/commit/515018da5192a2195e27eed72ce22168b6381cca), especially [benchmark output](https://github.com/eliottcassidy2000/math/blob/515018da5192a2195e27eed72ce22168b6381cca/05-knowledge/results/tic_all_formats_benchmark.out) and `04-computation/tic/bench_all_formats.py`. Only the numeric report is needed; no image payloads are needed.

## Common-support theorem and exact correction

For codec j measured on a subset S_j, the sum of measured sizes is not a comparative total on the union unless missing contributions are known. For a family of codecs, comparing sums on the literal intersection S=intersection S_j fixes this defect. Adding a nonnegative unknown size to each missing cell yields an interval of possible totals for each codec; a strict global comparison can only be certified by such intervals if the entire interval of one lies below the other (or stronger coupled constraints are proved).

The archived QOI loop skips images with >4,000,000 pixels and assigns qoi_sz=0, but the aggregate rank calls sum of those zeros + measured sizes the overall QOI total. Of 24 rows, QOI is measured on precisely 13. Parsing the literal rows gives these exact common-support totals:

| format | total bytes, same 13 images |
|---|---:|
| WebP-LL | 5305062 |
| TIC | 7015706 |
| PNG | 7532360 |
| QOI | 9958467 |

QOI is last, not first; it loses to WebP on all 13, and its aggregate length is approximately 1.87716 times WebP's. Separately, the 24-row complete-support totals are WebP 224109086, TIC 234327417, PNG 269303779. TIC is about 4.5595% larger than WebP overall; it beats PNG on **22 of 24** rows (not the 19 in the broadcast), and WebP wins 23 of the 24 *among the reported available sizes*. One cannot claim WebP beats a QOI output that was not measured. The entropy column is itself partial and does not certify a per-image lower bound (see transfer 1425).

## Sharp unconditioned missing-payload interval for the actual Python QOI encoder

For N opaque RGB pixels, the min and max length of the literal QOI encoder over all images of given dimensions are
[
22+\lceil N/62\rceil \quad\text{and}\quad 22+4N.
]
The header and footer cost 22 bytes. Each data byte can emit at most 62 pixels via a run; the all-black image realizes the minimum. The encoder emits at most four bytes per changed pixel and at most one per pixel in run chunks. The maximum is attained by alternating (64,0,0) and (0,64,0). These share a color-cache hash (each contributes a multiple of 64 to the hash), so every step misses the cache. From initial zero and between the two colors, the wrapped RGB differences never qualify for DIFF or LUMA (for the first transition R-G=64; subsequent G difference is ±64). Every pixel uses the 4-byte RGB opcode.

The eleven omitted QOI images have 232183044 pixels in total. Summing the exact bounds by image, and adding the known 13-row QOI length, gives the sharp *size-only* interval
[
13703602\le Q_{\rm all}\le938690885.
]
Both endpoints can be realized on the omitted dimensions alone, without fixing the other codecs' already reported lengths. This interval straddles all three measured full totals, so dimensions alone cannot certify an all-image QOI ranking. The actual archive's other measured sizes could impose further constraints; none are assumed here.

Replay by reading the output lines which start with a row number, parse dimensions and the six size fields, treating `(skip)` as null rather than zero. Summing on all 24 and QOI's 13 admitted indices gives the tables above. Count strict TIC<PNG; the result is 22. For the 11 omitted dimensions sum 22+ceil(w*h/62) and 22+4*w*h, yielding 3745135 and 928732418, respectively.

Three archive lenses: [localization as first-return renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [exact value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), and [finite signature incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). Hardy's [physical capacity obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f1058546bad77b392a70704a1dbddb8a4e2c2d09) provides the related distinction between common support and counting all attainable values. No universal compression comparison or major open conjecture resolution is claimed.

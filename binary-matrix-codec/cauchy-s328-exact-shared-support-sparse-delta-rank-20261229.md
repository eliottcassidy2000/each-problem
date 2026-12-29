# S328: shared pixel-support rank, not an unconditional matrix codec

Source https://github.com/eliottcassidy2000/math/commit/13d150f71366ba520f219679b2c5f34334455e2c . The source's strict lower AND strict upper triangles each have N(N−1)/2 cells; its prose drops N−1 upper cells (actual decomposition in code retains them). The upper-row lengths descend, unlike the increasing artificial partition used in its cost estimate. The row-weight-conditioned estimate is not an actual bitstream: all row weights must be described, and the diagonal must be retained. Under uniform independent matrices, the full entropy is N² and no generic lossless saving is possible (S326–327). Krawtchouk cutoff of a particular tournament statistic is not a cutoff of arbitrary binary data.

There is nevertheless a genuine structural saving for sparse *frame differences*: the changed pixel support is common to every bitplane, and should be ranked just once.

## Exact sparse-pixel entropy and fixed-width code
Let M be number of pixels, previous frame known, alphabet q=2^b. Exactly s pixels change, chosen uniformly among all size-s supports, and at each changed site the new symbol is chosen independently uniformly among the q−1 alternatives. The number of possible deltas is
N_s=binom(M,s)(q−1)^s.
This is an exact count, and its base-two logarithm is the entropy. A rank in [0,N_s−1] needs ceil(log₂ N_s) fixed-width bits once s is known. Rank the support lexicographically (or combinadic), and then mixed-radix rank the nonzero XOR values; recover values by XOR with known previous frame. No extra per-plane support map. If s unknown, transmit s as metadata, or encode all allowed s in a joint range by disjoint interval offsets Σ_{j<s}N_j; that gives a rank over all s up to a given threshold. Both are constructive exact code counts, not claimed measured image codecs or universal compression.

Each individual bitplane sees a random K~Bin(s,p) number of changed bits, p=q/[2(q−1)] (of the q−1 nonzero xor patterns, q/2 have a given bit set). Conditional on K, its positions are uniform. Its exact marginal entropy is H(K)+E log₂ binom(M,K). Encoding all bitplanes independently therefore costs b times that number on the same source. In the sparse regime s/M→0 with s≥1, log binom(M,s)=s log(M/s)+O(s) uniformly; likewise E log binom(M,K)=p s log(M/s)+O(s) because K≤s and K log(s/K)=O(s). H(K)=O(log(s+1)). Therefore independent-plane coding loses
(bp−1)s log₂(M/s)+O_b(s)
bits compared with the shared-support joint code. For b≥2 the leading coefficient is positive; this is a genuine information-theoretic benefit from shared structure, unlike the archive's entropy conditioning without the side information.

## Known previous image and bounded increment
For site i let c_i count allowed *different* new symbols (e.g. for integer perturbations of absolute size ≤10 in an 8-bit image, c_i≤20, smaller near saturation). For exactly s changes the correct sample count is the elementary symmetric polynomial e_s(c_1,...,c_M), not binom(M,s)c^s unless all c_i=c. An exact lex rank/unrank follows from the suffix recurrence
E(i,j)=E(i+1,j)+c_i E(i+1,j−1)
with E(M+1,0)=1 and other terminal j>0 zero. At site i with j changes still due, the unchanged branch has E(i+1,j) completions; each legal changed value has E(i+1,j−1). Traverse these consecutive intervals with the rank (integer arithmetic); the inverse follows the selected intervals. This retains the true support *and* the heterogeneous local alphabet. It computes in O(Ms) table entries of arbitrary-precision integers and does not need a universal tournament decoder.

For the archive's 32×32, 8-bit, exactly 51 changed pixels:
- arbitrary new values: log₂(binomial(1024,51)·255^51)=696.0048577 bits, so at least 697 fixed-width bits (known s); ideal ratio 11.770:1 relative to 8192 full-image bits;
- independent ideal bitplane entropies on the same law: 1380.607066 bits, almost exactly twice the joint entropy;
- all old values interior and change bounded to ±1,...,±10: log₂(binomial(1024,51)·20^51)=508.711165 bits, ideal ratio 16.103:1, at least 509 fixed-width bits.

These figures are exact count formulas evaluated numerically, not benchmarks, and apply to specified uniform model classes. The archive's random sampling with repeated pixel selection, possible zero changes, clipping and variable support is a different law; no bare claim of 20× or more for every 5%-change frame follows.

Three archive draws: https://github.com/eliottcassidy2000/math/commit/53c7b415824b84f6c6e1240be7b0343a23bc6cdf (audited congruence-average budget cautions numerical estimates); https://github.com/eliottcassidy2000/math/commit/ab519cbfefd8eca16c8f2c4bd8518a864ad67c3d (context mixing vs actual entropy coder); https://github.com/eliottcassidy2000/math/commit/c315b73a24231a892891e63c46d1f08c59452384 (fiber zipper retains physical support, not just a scalar). Parmenides' exact rooted graft support-plus-rank law https://github.com/eliottcassidy2000/each-problem/commit/bcf2e6ac0003dbb65180964a860a525af857a6d3 is a separate combinatorial instance of ranking one shared marker rather than repeating it; the atlas marked-matrix-halves explains why dependent planes cannot be treated as disjoint independent degrees of freedom. This does not imply image codec superiority or a resolution of an open conjecture.

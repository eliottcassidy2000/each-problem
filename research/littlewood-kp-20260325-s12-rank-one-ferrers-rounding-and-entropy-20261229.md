# March 25 S12 — rank-one real generators can round to a full-rank integral Ferrers board

Source [S12 close](https://github.com/eliottcassidy2000/math/commit/4399aa05203db45fbeb3b119fca3f3426209416b), [lossless PCA program](https://github.com/eliottcassidy2000/math/blob/4399aa05203db45fbeb3b119fca3f3426209416b/04-computation/tic_pca_lossless.py), [saved benchmark](https://github.com/eliottcassidy2000/math/blob/4399aa05203db45fbeb3b119fca3f3426209416b/05-knowledge/results/tic_pca_lossless.out). The source makes the arithmetic decomposition valid by storing a whole rounded reconstruction and its modular residual. This permits a precise entropy identity and exposes a genuinely discontinuous rank phenomenon at the round-to-integer wall.

## 1. Exact rank blowup, uniform in dimension

For every n≥1 define the positive rational matrix

    M_ij = (n+i)/(2n+2j−1),  1≤i,j≤n.

It has rank one over Q and R (one column factor times one row factor). Every entry lies strictly between 0 and 1, because the largest numerator 2n is smaller than the smallest denominator 2n+1. Entrywise rounding to nearest integer gives exactly

    B_ij = 1 if i≥j, else 0.

Indeed M_ij>1/2 iff 2(n+i)>2n+2j−1, equivalently i≥j. The threshold is never a tie. Every entry has distance at least 1/(8n−2) from the rounding threshold: the numerator of M_ij−1/2 is odd and nonzero, and the largest denominator after combining is 8n−2. Thus any perturbation in entrywise maximum norm strictly smaller than this margin preserves the same rounded board. B is the unit lower-triangular all-ones staircase; det B=1. Its rank is n over every field, and all Smith factors are units.

Thus a positive rank-one real generator can produce an integer matrix of arbitrarily large, even full, rank by ordinary byte rounding. The example is completely rational and robust in a specified finite margin. A rank bound on a real SVD approximation does not automatically survive the byte reconstruction step. This is not an assertion that the displayed precursor is the output of PCA applied to a particular byte image.

## 2. Exact characterization and code for binary Ferrers generators

There is an all-size rectangular form. For h rows and w columns choose any column thresholds t_j∈{1,...,h+1}, and put

    M_ij=(h+i)/(2h+2t_j−1), 1≤i≤h.
    round(M_ij)=1[i≥t_j].

The case t_j=h+1 gives an all-zero column and t_j=1 an all-one column. Every such precursor has real rank one and outputs the promised Ferrers chart, with threshold margin at least 1/(8h+2) including the all-zero-column threshold. Conversely, whenever a binary matrix is obtained by rounding a positive rank-one real matrix whose entries lie below 1, sorting the row factors increasingly and the column factors decreasingly gives this nested-threshold shape. Thus precisely these Ferrers boards, up to sorting the two physical axes, form this binary rounded-positive-rank-one family. The exact structure is monotonicity, not integer rank one.

For nondecreasing thresholds t_1≤...≤t_w, the number of such named sorted boards is

    binom(h+w,w).

This is the number of weakly increasing length-w sequences drawn from h+1 values, or of monotone lattice paths along a rectangle. A fixed rank in this bank therefore needs exactly ceil(log₂ binom(h+w,w)) bits. A lexicographic multiset/path rank gives a direct decoder: reconstruct the thresholds, then write each column as its zero prefix and one suffix. Both necessity and sufficiency follow from the actual finite set, not a real rank estimate. In the square case this is only ~2n bits, even though some members have integral rank n. If the axes may be permuted arbitrarily, their physical order is a further register and must be preserved (possibly with stabilizer-aware permutation ranks); the displayed optimum is for fixed sorted axes.

The integral rank of a Ferrers board is exactly the number r of distinct nonempty row patterns. Sort rows by inclusion. The successive differences of the r nonempty patterns have disjoint nonempty supports, so they are independent over every field. Conversely repeated rows and the zero row cannot increase rank. Choosing one column from each successive nonempty difference produces a unit triangular r×r minor. This shows all nonzero Smith factors are 1. Thus there is no contradiction between the low-description-length monotone contour, the real rank-one precursor, and a high integral rank of the decoded board: these are different mathematical invariants.

This is a literal bridge to the [archived Ferrers rank observer](https://github.com/eliottcassidy2000/each-problem/commit/f1e995a2abf4e42f7d6a10ad579e0158350fc12b) and divisor-board unit staircases. It models the discrete/continuous threshold without assigning a general transcendental constant to the rounding operation.

## 3. Reconstruction plus residual: exact information identity

Let X be any random byte image; R=f(X) its chosen deterministic rounded reconstruction, and E=X−R modulo 256 entrywise. The source's asserted reconstruction is algebraically exact because R+E=X. The map X↦(R,E) is injective with deterministic components, hence

    H(R,E)=H(X)
    H(R)+H(E)=H(X)+I(R;E).

Separate ideal entropy codes for reconstruction and detail pay their mutual information beyond an ideal joint code. Equality holds iff the random components are independent. This is the precise resource tradeoff for a generative predictor with a transmitted reconstruction. No theorem says mutual information is small just because R is smooth or a real SVD has small rank. If f(X) is actually constant over the whole source, then I(R;E)=0 but E retains the original entropy. If R=X, the residual is always zero, but transmitting R still costs H(X). Both endpoints are useful reminders that reconstruction quality is not free information.

A decoder can use a smaller generator description (for the Ferrers family, the exact threshold path rank above) if its deterministic integer reconstruction map is specified. A noninteger SVD basis itself is not yet such a source code: rounding, component quantization, framing and residual calculation must use the same reconstruction. The source deliberately stores the whole rounded matrix, so the modular identity is valid; it does not show that the entire two-stream packet can be decoded because no complete container is constructed.

## 4. Source benchmark limitations

The raw PCA function initializes its result to the compressed raw image size. The MED PCA function initializes to MED size +10. Consequently a row where "PCA-raw" ties Raw (such as solid, where both reported 23 bytes) may simply be the raw fallback, not a transmitted PCA reconstruction and residual. The source computes and asserts byte recombination before compression, then returns the minimum byte-length estimate rather than a packet. Its one-byte rank estimate is not a complete framing of the two compressed reconstruction/detail streams, and the backend selector still omits codec identifiers. The inherited LPC and sorting comparisons retain their previously established precision and framing caveats.

Three archive lenses: [S329 Ferrers row/range register](https://github.com/eliottcassidy2000/each-problem/commit/f1e995a2abf4e42f7d6a10ad579e0158350fc12b), [S337 Farey rounding chambers](https://github.com/eliottcassidy2000/each-problem/commit/3052005c24f64333fb3a284de463441e13917fd0), [S11 spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/cf1d5cfaaba7c7f2de5db3e727fa446642e256c6). In the arithmetic-tensor-geometry analogy this gives a counterexample to inferring an integral rank constraint from real-factor complexity after quantization, yet a positive theorem from retaining the full threshold contour. Whether an actual arithmetic problem's marked data form such a Ferrers family must be proved separately. No Hardy, Gilbreath, Chan–Pak or Collatz proof is asserted.

Independent review PASS: exact entropy identity, uniform rational rounding construction and margin, all-field Ferrers unit-minor argument, and source raw-fallback interpretation.

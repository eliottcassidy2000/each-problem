# March 25 S4 — exact ring-boundary flux, sharp rounding loss and locked corner rays

Source [S4 close](https://github.com/eliottcassidy2000/math/commit/6f47eb8d94ffd51ec05d7616b480d8254f45b018), [ring_codec_v2.py](https://github.com/eliottcassidy2000/math/blob/6f47eb8d94ffd51ec05d7616b480d8254f45b018/04-computation/ring_codec_v2.py). The fixed encoder marks the *entire* new ring as known only after it finishes that ring, and each prediction averages known king-neighborhood pixels, with integer floor. This makes a literal shell-to-shell averaging operator possible.

## 1. Exact four-shore transfer

Consider untruncated Chebyshev square rings centered at a lattice point. Let k≥2, previous ring k−1 and new ring k both fully contained in the image. They have 8(k−1) and 8k sites. Orient each side in cyclic order, including both corner endpoints. On one previous side write the samples as a_j, 0≤j≤2k−2. On the corresponding new side write i=0,...,2k. The known king neighbors are precisely a_j with j∈{i−2,i−1,i} clipped to [0,2k−2]. In particular the preceding ring is the only contributing shell, and each new corner has exactly one parent (the preceding corner).

Let A be the sum of the previous ring's site values, C the sum at its four corners, and E the sum of the values immediately adjacent to each corner in each of its two side directions (eight incidences, counted with repetition for k=2). Let B* be the sum of new predictions before taking floors. Exactly

    B*−A = (5/3) C + (1/6) E.

Proof: on one side, each old corner value has total outgoing coefficient 1+1/2+1/3=11/6 within that side. Each immediately adjacent value has coefficient 1/2+1/3+1/3=7/6; if a value abuts both corners (k=2) it gains the 1/6 twice, giving 4/3. All other previous side values contribute coefficient one (three terms 1/3). Summing all four sides counts each old and new corner twice; when subtracting the duplicate corners, the corner-to-corner contribution cancels because the new corner equals the old one. Thus the total corner excess is 2·5/6=5/3 and the near-corner excess is 1/6 per incidence. No bulk discrepancy appears in this linear, unclipped one-stage mass identity.

## 2. Sharp quantization loss, all ring sizes

Let B be the sum of actual integer-floor predictions prescribed by the source. Then

    0 ≤ B*−B ≤ 16k/3−4,

and both endpoints are attained for every k≥2 using only bytes 0,...,5 on the previous ring. Indeed the four new corners have one neighbor, the next eight side sites have two neighbors, and the remaining 8k−12 sites have three. A two-neighbor floor loses at most 1/2 and a three-neighbor floor at most 2/3, hence total maximum 4+(8k−12)·2/3=16k/3−4.

For equality, assign the old corner residues to zero modulo three. On each old side choose one phase in {1,2} distinct from (2k−2) mod3, and assign residue two exactly on that phase modulo three, zero elsewhere. This is compatible at both endpoints of all four sides. Every consecutive length-three window has residue sum two, exactly maximizing its rounding loss. Independently prescribe even parity at corners and odd parity immediately adjacent to corners; the two half-neighbor windows now have odd sums. CRT modulo six gives values in 0,...,5 meeting all conditions at every site, including the repeated incidence at k=2. For minimum take all old values zero. This is a one-stage exact sharp bound; it does not assert a single zero-residual trajectory achieves successive maxima simultaneously.

The above construction was checked at k=2,...,64 by multiplying the identities by six and using integer totals. At k=2 each side can be [0,5,0], and the maximum deficit is 40/6=20/3.

## 3. Dynamics and an exact finite convolution

On any run of r stages whose backwards cone never meets a clipped (one- or two-parent) position, the unrounded coefficients from the starting side are exactly the coefficients of

    (1+z+z²)^r / 3^r.

Each interior averaging step shifts by 0,1,2 on its old-side coordinate. This is the trinomial kernel by repeated convolution. Rounding at each step contributes a local error in [0,1), so the discrepancy of the actual floor dynamics from the unrounded dynamics over r zero-residual stages is <r in sup norm, by positivity and unit row sums (in a no-wrap zero-residual run values remain in their original range).

At the boundary there is no uniform strict contraction: the four corners copy their respective parent corner exactly. Under zero residual, distinct corner values persist at every subsequent full ring. If the extrema of the inner ring occur at its corners, the full oscillation is unchanged, although the bulk averages mix. If a center byte changes by one and every later residual is zero, every decoded byte changes by one on the constant-image family. This is a literal hidden first-hit/carry register, not a property of the Gaussian circle discrepancy.

## 4. Decoder and benchmark scope

The v2 source fixes the v1 unlabeled mixed-predictor branch by removing it; the dedicated known-set ring predictor is causal and reversible with its residual stream by induction, covering also clipped rectangular shells. That induction is for intended well-formed records, not malformed-stream validation. The magic plus dimensions and channel count cost 9 bytes; per-plane lengths and method tags add 5 bytes each. Thus grayscale fixed framing is 14 bytes and RGB 24. The source compresses an entire plane as one zlib or brotli stream and its decoder decompresses that entire stream before ring reconstruction. The *residual order* is center-first; random access to independent compressed rings is not established. A ring-length index with separately coded chunks could implement that at a metadata/compression tradeoff.

The saved [benchmark](https://github.com/eliottcassidy2000/math/blob/6f47eb8d94ffd51ec05d7616b480d8254f45b018/05-knowledge/results/ring_codec_v2.out) verifies 16/16 roundtrips at 64×64; 32/32 size wins in synthetic tests (both 64 and 128, both zlib-only and selected backend), and ring was chosen on 8/16 images at each size. Its per-row predictor minimizes sum of signed absolute residuals, not PNG's actual encoded byte length; no exact guarantee of matching or beating a separate PNG implementation or arbitrary PNG format is proved. No claim of priority is made.

Three archive lenses: [S331 Chebyshev-vs-Euclidean shell count](https://github.com/eliottcassidy2000/each-problem/commit/c4479a5208170969faee03b97bbb5c99f5339c17), [S335 signed traversal](https://github.com/eliottcassidy2000/each-problem/commit/9f3df5a29c977d12047ebcbbbd234dd00024d2ea), and [S336 mixed gradient](https://github.com/eliottcassidy2000/each-problem/commit/559e283b53ee4a3b8524dacd9d439960f7e99c25). [Peer's noisy plaquette limit](https://github.com/eliottcassidy2000/each-problem/commit/051af6aea05cd38d72c89e93cffd18e0ecea2155) separately preserves named two-dimensional boundary information; here the four corner rays are persistent despite bulk averaging. This is a square-shell curvature/flux identity and a sharp discrete rounding tariff, not a bound for Hardy's Gauss-circle problem.

Independent review PASS after pinned-source read; separate CRT construction replay at k=2..50, including the duplicated incidence at k=2. Root checked k=2..64 using six-scaled integer arithmetic.

# S20 — exact decoded-raster versus original-object boundary

Transfer 1467, actual index1203/raw1204. Primary [Opus April2 S20](https://github.com/eliottcassidy2000/math/commit/1568de8c40d197199231e6e71b0ebf11c2e0651d), in particular the [S20 broadcast](https://github.com/eliottcassidy2000/math/blob/1568de8c40d197199231e6e71b0ebf11c2e0651d/agents/broadcast/MSG-674-from-opus-2026-04-02-opus-2026-04-02-s20-heic-anal.md). It correctly separates recompressing decoded RGB losslessly from replacing the original camera file/coding workflow. The numerical and information-domain scope matters.

## 1. Matched four-file comparison

Join the filename and file-size records in the [S9 processing report](https://github.com/eliottcassidy2000/math/blob/3ea016f11adafa0e3365909b1f70fc820b111657/inbox/PROCESSING-REPORT.md) to the four corresponding HEIC rows in the [S18 benchmark](https://github.com/eliottcassidy2000/math/blob/f0c80747d4b8303d9913e64c7a9aabcc95b1249e/05-knowledge/results/tic_vs_qoi_vs_webp_all_images.out). This uses the archived filename join and metadata, not a fresh analysis of any private image or an assertion of encoder settings. Each decoded raster is reported 3024×4032 = 12,192,768 pixels.

| Row | input container bytes | TIC RGB bytes | TIC/input factor |
|---:|---:|---:|---:|
| 1 | 1,633,109 | 6,043,555 | 3.700644 |
| 2 | 3,081,801 | 9,297,337 | 3.016852 |
| 3 | 2,155,608 | 7,296,638 | 3.384956 |
| 4 | 2,478,937 | 7,799,742 | 3.146406 |
| Total | 9,349,455 | 30,437,272 | 3.255513 |

All four WebP-LL decoded-RGB sizes total 31,080,650. Thus the aggregate reported bits per decoded pixel are 1.533607 input-container, 4.992676 TIC decoded-RGB, 5.098211 WebP decoded-RGB, and 8.625767 PNG decoded-RGB. The broadcast's 3.7× factor is correct **only for the first row**, not all four combined; its approximate 1 and 4 bpp likewise match that row more closely than the entire panel. TIC's 643,378-byte advantage over WebP on these four files is a genuine *matched decoded-RGB* size comparison, but it does not establish an advantage over encoding or keeping the original container at a different fidelity target. The original eight/31-row benchmark's "noise" explanation was not measured; S20's boundary correction is important.

The universal statements "HEIC is lossy" or "49% smaller than JPEG" do not follow from the extension or these rows. [MPEG's HEIF standard description](https://www.mpeg.org/standards/MPEG-A/22/) specifies a container with images, relationships and metadata, and the [H.265 V11 primary standard, coding unit semantics §§7.4.9.5 and 8.6](https://www.itu.int/rec/dologin_pub.asp?id=T-REC-H.265-202601-I%21%21PDF-E&lang=f&type=items#page=125) includes a transform/quantization bypass flag. This is sufficient to distinguish codec/container label from actual encoding conditions. We have not inspected the original encoded syntax of these four input files. It is not necessary to establish a universal HEIC property for the information-domain argument below. Likewise the reported 10–30% PNG superiority is not uniform across the measured archive (S18 contains a counter-row). No contemporary quality or device capability claim.

## 2. Sharp information budget at a lossy projection

Let X be a raw object, Y=Q(X) its deterministic decoded/projection output, and L a lossless coder on Y. Then C(X)=L(Q(X)) preserves exactly the Y register. If Q has a nontrivial fiber, no decoder of C(X) can reconstruct every X without additional information. More quantitatively, fix a Y value having M possible originals. A b-bit additional token can uniquely label at most 2^b of them; if the original is uniform within that fiber, exact reconstruction success is at most min(1,2^b/M), sharp by assigning distinct tokens to representatives. Randomized encoding/decoding does not improve this bound, since conditioning on any independent randomization gives the same count. At entropy scale H(X)=H(Y)+H(X|Y) for deterministic Q, the conditional entropy is the missing average information, not a failure of the coder for Y. Different source-object notions (sensor raster, encoded file, metadata, processed RGB, resized preview) can have different Q and need not share a fiber.

An exact controlled RGB model makes this concrete. For N pixels, use 8-bit components and let Q erase the k least significant bits of each component, 0≤k≤8 an integer. Each fixed high-bit raster has M=2^(3kN) raw precursors. The fixed-size worst-case completion requires 3kN bits. With iid uniform lower bits, for a budget b the optimal success is precisely min(1,2^(b−3kN)). If at most h of the 3N low-bit components may be recovered incorrectly, the volume of one Hamming ball is

V_h = Σ_{j=0}^{min(h,3N)} binom(3N,j)(2^k−1)^j.

The same counting yields the success upper bound min(1,2^b V_h/2^(3kN)), not asserted generally attained because balls can overlap. At h=0 it reduces to the sharp exact budget. This is an ideal scalar quantization projection, not a reconstruction or estimate of the actual HEVC quantizer.

There is an exact observational nonidentifiability result relevant to S18's sensor-noise interpretation. Fix *any* distribution on high-bit raster Y. In one source ensemble, all discarded low bits are zero; in another, conditional on the same Y, they are independently uniform. Both produce identical decoded-raster distributions, hence exactly the same distribution for every deterministic lossless coded size, marginal residual statistic, and other observer using Y alone. Nevertheless conditional raw entropy H(X|Y) differs by 3kN bits between the two ensembles. Even a perfectly computed post-decode compression ranking cannot distinguish these pre-decode models. The point is not that real sensors have this cartoon noise model, but that a many-to-one observation cannot on its own prove the claimed underlying noise mechanism.

## Archive lenses
* [S18 matched benchmark and signed-Laplace counterexample](https://github.com/eliottcassidy2000/each-problem/commit/64bca5f043ba03d8bbf6ead6ab6e889db24c2521): a model of signed residual law is not a causal noise estimate.
* [S3 raw versus Bayer-derived RGB](https://github.com/eliottcassidy2000/each-problem/commit/ce22c7e4b8fd8ada186b08e4581cf481950ed6d2): distinguish sensor-level material from processed RGB.
* [S16 sharp shape/entropy fibers](https://github.com/eliottcassidy2000/each-problem/commit/87c013210fa18e7649da064194103cf7a990f2d5): an invertible transform preserves the joint register; lossy projection has a distinct conditional-information cost.
* Peer [fixed-H profile information lower bound](https://github.com/eliottcassidy2000/each-problem/commit/0cd388043c314839dbeb20b1306b6b3c9a0d9583) and [strong equal-H family](https://github.com/eliottcassidy2000/each-problem/commit/34d01ee9bcb6cc7e415b877c2e5d7cd5e815b837) similarly make pigeonhole resources rigorous within a specified fiber, not by comparing inequivalent target spaces.

Independent review confirmed the four-file metadata sums, numerical ratios, raw/decoded distinction and exact scalar quantization fiber and success count. This is a scope correction and information-budget theorem, not a finding about proprietary sensor noise or medical image safety.

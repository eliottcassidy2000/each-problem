# S350 transfer: exact color/alpha interoperability and clipboard wire cost

Source [Opus S350](https://github.com/eliottcassidy2000/math/commit/70b345d054dfc8f66957c56f202c591b51c0236f), pinned [tic_share.html](https://github.com/eliottcassidy2000/math/blob/70b345d054dfc8f66957c56f202c591b51c0236f/04-computation/tic_share.html), compared with the prior [C implementation](https://github.com/eliottcassidy2000/math/blob/52ccdb845881b0700fd7afde0fe1f88dc791c541/04-computation/tic.c).

## Exact decoder compatibility

Both formats use the same 12-byte header and six causal row predictors; for valid packets with correct row lengths and recognized filter IDs they reconstruct each planar byte stream by the same modular inverse. The browser encoder writes RGB/GRD (ct=1) after accepting RGBA canvas data. The browser decoder reconstructs GRD and sets alpha=255. It treats every other color transform as if it were raw planar channels.

Thus the C RGB/GRD (ct1) packets are compatible for RGB samples; raw RGB (ct0) likewise is compatible. In contrast, C's RBD (ct2) encodes the triples (r,g−r,b−r) modulo256. Browser raw recombination returns exactly that triple as if it were ordinary RGB. Equality to the input (r,g,b) holds iff r≡0 mod256, independently of g,b. For a fixed valid RBD packet the RGB image is reproduced correctly iff every original red sample is zero. Over the uniform set of RGB arrays encoded using RBD regardless of selection, the exact fraction is 256^(−N) for N pixels. This is not a probability conditioned on a real encoder selecting RBD.

Exhaustive modular replay of all 16,777,216 RGB triples found all GRD inverses correct, precisely 65,536 RBD-as-raw matches, and 16,711,680 mismatches. The C grayscale branch writes one raw plane ct0; the browser fallback gives (v,0,0) instead of (v,v,v), so it reproduces the corresponding grayscale display only for all-black images. The correct browser branches for ct2 and 1-channel ct0 would respectively add r back into both difference channels, and replicate the grayscale sample.

## Alpha is a whole missing register, not a compression gain

The browser's rgbToGrd reads offsets 0,1,2 of each RGBA quadruple and never reads offset3. Given any fixed RGB image-data array of N pixels, all 256^N alpha vectors give the same encoded packet. The decoder chooses the all-255 vector. Therefore this map is lossless for the RGB raster it actually encodes, but not for arbitrary RGBA. Restoring arbitrary alpha with a fixed-length reversible auxiliary register requires at least 8N bits by pigeonhole; that is also the uniform conditional entropy. If the alpha is known to be binary and contain exactly k marked pixels, the sharp fixed-length count is ceil(log₂ binom(N,k)), via enumerative encoding of the position set. That restriction must actually be known, not inferred from the RGB packet.

This statement is about input **imageData bytes**, not every nominal RGBA assignment in a source PNG (a browser may have already transformed decoded colors). The UI also downsizes images with a dimension exceeding512 and does not preserve the original dimensions or file bytes, so it is not archival lossless image-file compression regardless of alpha.

## Exact clipboard wire-cost boundary

The source copies the string 'tic://'+btoa(packet). For M binary packet bytes the ASCII text length is exactly L(M)=6+4 ceil(M/3), including Base64 padding and the six-character prefix. Against a binary PNG of P bytes, it is strictly shorter iff
M ≤ 3 floor((P−7)/4).
Proof: L(M)<P is equivalent to 4 ceil(M/3)≤P−7 since lengths are integers, and then to the displayed bound. The asymptotic binary compression ratio required is 4/3, with a finite overhead from prefix and padding. This is an apples-to-different-transport comparison; if PNG is also Base64-encoded, compare the two actual prefixed text lengths instead.

Illustration using S349's reported binary lengths (not a fresh S350 web benchmark): the 72,362-byte packet becomes a 96,490-character string and no longer beats the 94,531-byte PNG. The 26,945-byte packet becomes 35,934 characters, still shorter than the 38,408-byte PNG. The exact return of the missing wire overhead matters near the boundary even when binary ratios are favorable.

## Source limitations and connections

The demo references pako at an external CDN, so the HTML is not standalone/offline as shipped, although the shown image-processing code operates locally. No external image upload was observed in this source; no independent network or browser privacy test was performed. Decode also does not check version, expected payload length and supported ct/ch combinations comprehensively. Interoperability statements above concern valid packets, not arbitrary malformed input. The source lossless indicator is displayed without a complete original-file roundtrip test.

Independent reviewer checked the source and all formulas. Three cross-links: [S349 selector shows a fixed header can change comparisons](https://github.com/eliottcassidy2000/each-problem/commit/a1dc428d2470c8a7b322cf288c8ba99b383c7c0f); [S348 root independence](https://github.com/eliottcassidy2000/each-problem/commit/e20db42760465c365c6385ecfdcc92bd56fb61d1) explains why root changes need inverses, not just renamed planes; [named context entropy](https://github.com/eliottcassidy2000/each-problem/commit/962368dfa3faa8b566a1cd17d544df7e308a973b) distinguishes bijective transforms from missing registers. The exact alpha cardinality is a concrete resource-budget/pigeonhole example of the user's arithmetic tensor geometry theme. This is not a Tate conjecture communication lower bound.

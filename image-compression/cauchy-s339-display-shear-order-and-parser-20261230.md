# S339 (March 26): the browser's display observer is a finite unipotent action
Transfer 1414. Pinned [tc.html](https://github.com/eliottcassidy2000/math/blob/19d6abe14eca2d1f12400d00ab121e7fdfb7a001/04-computation/tc.html). Distinguish this same-number S339 from the March 25 geometry session.

## Exact source-level defect after a correct decode
The new ticDec already calls frG and returns reconstructed RGBA. The animated preview extracts its R,G,B channels, names them rg,g,bg, and calls frG again. Hence, for opaque pixels, the actual preview map on the correctly decoded RGB word is
U(R,G,B)=(R+G,G,B+G) mod 256.
This is NOT the color inverse: it is a second unipotent shear. A single correctly decoded gray (10,10,10) displays as (20,10,20). The UI's decOk checks for exceptions, not equality to the source, and still labels the result pixel-perfect. Correctness holds precisely when every green byte is zero.

The browser's preview does not automatically iterate the map; the following is the exact abstract iterated action, relevant to the repository's finite tower and 2-adic orbit discussions. U=I+N where N²=0 on the module (Z/256)^3. Therefore U^k=I+kN. The exact orbit length is 256/gcd(256,G). For G=0 the length is 1. For j=1,…,8, there are 2^(j−1) possible greens giving length 2^j, and 2^16 choices of R,B. Thus for one pixel, the number of cycles of each nontrivial length 2^j is always 2^15, independent of j. There are 2^16 fixed points. The total orbit count is 2^16+8·2^15=327680. For N pixels under simultaneous U, fixed points of U^(2^j) number 2^((16+j)N), and exact orbit counts at length 2^j are [2^((16+j)N)−2^((15+j)N)]/2^j for 1≤j≤8. This is an exact marked finite group action, not a Collatz equivalence or an automorphism tower of groups.

## Real source execution (no browser DOM or image data needed)
Extract the code beginning at class BitWriter through the marker /* === PIPELINE HTML === */ from the pinned HTML and evaluate only those pure functions. The following checks were run in a JS isolate:
- A 1×1 opaque gray pixel 10 correctly decodes to (10,10,10,255); applying the second frG as in the preview gives (20,10,20,255).
- The exact pair from transfer 1412, gray tapes [124,0,124,0,124,0] and [124,0,124,0,124,1], still produces identical TICG bytes even though the cap was enlarged from 1.5N to 2N bytes. Both decode to [124,0,124,140,140,140], with each gray repeated three times in RGB. The 42-byte common word has header [84,73,67,71,2,1,0,6,0,3,1,0], length fields 12,3,3 and payload green [255,255,255,254,0,248,255,255,255,253,255,177], six zero bytes for the other planes.
- A 24-byte header for width 1 and height 6 with all three lengths zero is accepted and decodes to six opaque black pixels. This is missing-data acceptance independently of the color shear.
These are literal source tests, not actual rendered-browser or codec benchmark experiments.

## Error repair and test gate
Use result.rgba directly for display, or extract actual differences (R−G) mod 256 and (B−G) mod 256. Require full magic/version/size checks, strict EOF instead of synthesized zero bits, total payload consistency, bounded dimensions, and exact source equality when an original is available. Keeping the displayed image and the decoded bytes as separate states avoids declaring a visual preview a proof of invertibility. Alpha is explicitly not retained by this format.

Three archive connections: the earlier TICG plane-memory bound (1407), the localized predictor-vs-global-code distinction (1410), and the dyadic run alias (1413). The fixed-point orbit count of the display shear is a directly computable packet-level contrast to an unmarked metagraph quotient (1411). The rank-one dyadic law preserves the named green channel; a scalar size ratio cannot detect it. No new benchmark or major open conjecture result.

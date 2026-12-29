# S339 transfer: exact one-pixel Rice retraction and a separate display shear

Source [Opus S339](https://github.com/eliottcassidy2000/math/commit/19d6abe14eca2d1f12400d00ab121e7fdfb7a001), pinned [tc.html](https://github.com/eliottcassidy2000/math/blob/19d6abe14eca2d1f12400d00ab121e7fdfb7a001/04-computation/tc.html). It replaces pako with an inline bit coder. The actual predictor is MED, not the old six-filter row selection advertised in one explanatory paragraph. This transfer distinguishes mathematical coding, finite buffer truncation, and the animated display.

## Exact one-pixel retraction

At 1×1 dimensions the predictor is zero, average starts at4, k=3, and the writer has 2 bytes. The 256 possible byte values, mapped using the source's signed modular residual and zigzag rule, give the set Z={0,1,...,254,256}. In particular +128 maps to256 and 255 is absent.

The ordinary word at quotient q=floor(z/8) has q ones, zero and three remainder bits; q≥31 uses the 48-bit escape. The writer silently truncates at16 bits and the reader returns zero after its input ends. Therefore decoded zigzag is the following exact map F on Z:
- 0≤z≤103: F(z)=z;
- 104≤z≤111: F(z)=2 floor(z/2);
- 112≤z≤119: F(z)=4 floor(z/4);
- 120≤z≤127: F(z)=120;
- z≥128: F(z)=128.

For q≤12 the ordinary word fits. For q=13,14,15 the unary terminator fits but respectively 1,2,3 remainder bits are lost. For q≥16 the first16 bits are ones and the pad supplies zero terminator and remainder, giving q16. The same occurs on the escape path. All outputs are fixed under F. The exact fiber histogram (size : multiplicity) is 1:104, 2:4, 4:2, 8:1, 128:1. Sum of multiplicities112; weighted sum256. Thus this is an idempotent retraction onto112 labels, not an injective code. Independent execution of literal browser code on all256 inputs reproduced every value.

For a uniformly distributed byte, H(F(Z))=8−(8+16+24+896)/256=69/16=4.3125 bits. The probability two independent uniform bytes decode identically is (104+16+32+64+16384)/65536=2075/8192. Neither statistic assumes the original input is a natural photo.

The modular color transform (R,G,B)→(G,R−G,B−G) is invertible on (Z/256)^3. Conjugating F×F×F through the signed/zigzag charts yields exactly 112³=1,404,928 reachable/fixed decoded RGB pixels, largest fiber 128³=2,097,152. Under uniform input RGB, the output entropy is 207/16 bits; the loss is 177/16 bits. Alpha is discarded independently. No claim about bigger image fibers follows without tracking causality.

## The animated display is a different shear

The direct ticDec path returns actual RGB. But decodeFromHex extracts G,R,B from that result and passes them to frG as G,R−G,B−G. For any successfully returned direct pixel, the animated display is therefore S(R,G,B)=(R+G,G,B+G) modulo256, not the direct decoder result. This shear is bijective. S^j adds jG to both outer channels, so its orbit order for fixed G is 256/gcd(G,256), taking gcd(0,256)=256. Global order256, fixed pixels iff G=0, and there are 256² fixed RGB pixels on the full ambient group. For a uniform green byte, the number of G values having orbit length d is φ(d) at every d|256, hence mean order (1+2·4^8)/768=170.66796875. This is the order of the shear alone; it is not the order of iterating the full truncated codec. Direct live decode invokes ticDec without the extra shear.

These failures are independent: increasing capacity prevents truncation, but does not correct the display shear; correcting conversion in the display does not restore discarded bits. At least 6n bytes per plane handles the 48-bit worst-case bounded symbol length, as in S32, subject to format and size checks. Also ticDec only verifies the first two magic bytes and byte3, not byte2 or version; a strict parser should verify declared lengths and not silently pad absent data. No changes were made to the historical source.

## Archive connections

- [S32 Rice escape fold](https://github.com/eliottcassidy2000/each-problem/commit/d64bd1af2e481d6efa153fdb023f20f30a8e24b1) identified capacity loss at one byte; the browser capacity of two bytes has the richer exact dyadic quotient spectrum above.
- [S350 browser alpha fibers](https://github.com/eliottcassidy2000/each-problem/commit/1899de22f434a950ae2794d7aa8a9257d9e661ad) tracks a separate invisible coordinate; this proof composes that loss with actual entropy-code truncation.
- [S348 root independence](https://github.com/eliottcassidy2000/each-problem/commit/e20db42760465c365c6385ecfdcc92bd56fb61d1) distinguishes a truly reversible chart from a misread root. The display shear is precisely a unipotent finite-group orbit, unlike the lossy retraction, underscoring the importance of distinguishing automorphism-tower actions from noninvertible quotients.

Independent audit ran the exact browser functions for all byte inputs and verified the UI call chain. Scoped source audit and finite information theorem, not a general image compression bound.

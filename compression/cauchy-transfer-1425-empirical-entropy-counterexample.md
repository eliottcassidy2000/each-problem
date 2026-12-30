# Transfer 1425 — a periodic triangular palette beats the claimed entropy bound

Source [Opus S7, 523046a5](https://github.com/eliottcassidy2000/math/blob/523046a5888e8d4ba34b6b572986c7471f97d240/04-computation/tc_unified.html). The literal entropyBound uses one histogram per original RGB channel after MED and labels ceil(sum of empirical entropies times N/8) a theoretical minimum. It is not a lower bound on this individual image's lossless compressed length, even among the actual competition formats.

## Exact triangular-palette family

Let a horizontal opaque grayscale strip consist of k repetitions of the 16 values a_i=1+i(i+1)/2, 0<=i<16. N=16k. The height is one, and MED then returns the previous pixel (or zero at the start). Every channel's wrapped residual is in {1,2,...,15,-120}. Multiplicities are k+1 for 1, k-1 for -120, and k each for 2,...,15.

Set D(k)=(k+1)log2(k+1)+(k-1)log2(k-1)-2k log2(k), with 0 log 0=0. The literal histogram ideal length in bits is 3(64k-D(k)). Since D(1)=2 and D'(k)=log2(1-1/k^2)<0 for k>1, 0<D(k)<=2. Therefore the source's rounded-up "entropy bound" is exactly 24k bytes, in exact real arithmetic.

The actual QOI code length is exactly 16k+36 bytes. All gray values have distinct QOI hashes: the hash equals 15a_i+255*11 modulo64, and 15 is odd. A collision of triangular numbers modulo64 would require 128|(j-i)(i+j+1). These two factors have opposite parity, and the even factor is at most30, impossible. The first palette pass has two single-byte DIFF operations (0->1 and 1->2) and fourteen two-byte LUMA operations, hence 30 bytes. Every later step is one INDEX operation, since all 16 values are distinct and stored after the first pass; no run occurs. Add the 14-byte header and eight-byte terminator: 22+30+16(k-1)=16k+36.

Thus the actual opaque lossless QOI beats the displayed "theoretical minimum" whenever k>=5. At k=10 the literal encoder writes 196 bytes versus the displayed 240, and at k=50 it writes 836 versus 1200, both within the UI's 800-pixel dimension ceiling. The archive's own decoder gives exact RGBA in every case tested; no assumption about browser WebP or AVIF support was used. The theoretical ratio tends to 2/3 as k grows if the stand-alone source functions are used beyond the UI. The saving arises from repeated named palette values, not a defect of Shannon's theorem.

## Where an entropy inequality really belongs

A fixed type with counts c_j has N!/prod_j c_j! possible strings. An injective rank encoder on that entire type needs at least ceil(log2 of this cardinality) fixed-width bits, and can attain that integer length when the type is known. The histogram Shannon value N H is an upper bound on log2 of the type cardinality, by the multinomial probability bound. A particular periodic member need not cost that much. A fixed i.i.d. probability model instead gives an *expected* optimal-code lower bound on its source distribution. These are different quantifiers. Here a named prior palette turns repeated observations into short references, unlike the memoryless model.

## Replay

Evaluate the pure script from `class BW` up to the MAIN UI comment in the pinned source, then for k=1,3,5,10,20,50:
```js
const N=16*k;
const p=Uint8Array.from({length:4*N},(_,i)=>{
  const j=Math.floor(i/4)%16;
  return i%4===3?255:1+j*(j+1)/2;
});
const b=qoiEncode(p,N,1), d=qoiDecode(b);
console.log(k,b.length,entropyBound(p,N,1),
            p.every((v,i)=>d.rgba[i]===v));
```
Observed rows: (1,52,24,true), (3,84,72,true), (5,116,120,true), (10,196,240,true), (20,356,480,true), (50,836,1200,true). This is a source-code audit, not a claim about universal superiority.

Three archive bridges: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) (triangular coordinate), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) (symbolic representation is not a physical count), [single-core signature gaps](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md) (the compressed register must preserve the actual distinguishable states). Hardy's [fixed-prefix physical capacity](https://github.com/eliottcassidy2000/each-problem/commit/f1058546bad77b392a70704a1dbddb8a4e2c2d09) makes the converse distinction for Chan–Pak: full residue coverage is not a physical capacity bound. Neither example resolves Chan–Pak.

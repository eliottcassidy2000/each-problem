# Transfer 1423 — the format bit is mathematically necessary

Source: [Opus S5b, 51cb3366](https://github.com/eliottcassidy2000/math/commit/51cb3366022634fe9a59fb03c806eb1a03c22f33), literal `04-computation/tc.html` at that commit; predecessor [b2216403](https://github.com/eliottcassidy2000/math/blob/b221640308a724f8d4675a0c997b6019f7e485dc/04-computation/tc.html).

## Exact one-pixel ambiguity

S5b changed the GR grammar from a residual at every pixel to a run at a flat context followed, if necessary, by an interruption residual. It did not preserve the old GR decoder in the branch labeled legacy TICG. A single opaque grayscale pixel of intensity 1, encoded by the actual predecessor, gives this complete 27-byte stream:

```
544943470201000100030100010000000100000001000000200000
```

The old GR code for its green plane is 0|010 (k=3, zigzag value 2), padded to byte 20 hex. The new decoder reads the first zero as run=0 at k=0 and then 0|100 as the interruption at k=3, obtaining intensity 2. Both difference planes are zero. Thus the old literal decoder produces (1,1,1,255) while the advertised legacy branch of the new literal decoder produces (2,2,2,255). This failure needs no malformed stream, buffer saturation or browser-dependent deflate.

Restrict old one-pixel words to those that actually round-trip under the old two-byte writer. Out of 256 intensities, 112 satisfy this predicate; only intensity zero also decodes correctly under the new run grammar. The exact intersection of this restricted old payload codebook with the new one-pixel GR payload codebook is:

| old intensity | new intensity | payload (hex) |
|---:|---:|:---|
|1|2|20|
|2|4|40|
|3|8|60|
|8|0|c0|
|252|12|70|
|253|6|50|
|254|3|30|
|255|1|10|

All eight intersections disagree on value. No decoder using only payload and dimensions can invert both versions, even after checking canonical re-encoding. One grammar-selection bit is necessary and sufficient to disambiguate versions on the intersection, using the corresponding correct decoder. The actual TICG/TICA magic already provides this information; the fix is to route TICG to the old grammar, not to add an extra byte. Old truncated outputs additionally require rejection or recovery from an independent source; this theorem does not recover lost bits.

Independently, both source color maps discard alpha. On unrestricted RGBA of N pixels, fixing RGB leaves exactly 256^N input images with the same three planes, hence at least 8N additional bits in the worst case are necessary to losslessly retain alpha. Constant opacity is a legitimate scoped domain.

## Literal replay (JavaScript)

Fetch both pinned HTML files. Run `extract` on their contents, with no DOM and no deflate call.

```js
const extract = s => Function(s.slice(s.indexOf("class BitWriter"),
 s.indexOf("/* === PIPELINE HTML === */")) +
 ";return {grCompressPlane,grDecompressPlane,ticEnc,ticDec};")();
const o = extract(oldHTML), n = extract(newHTML);
const hex = a => Array.from(a).map(x=>x.toString(16).padStart(2,"0")).join("");
let safe=0,fixed=[],overlap=[],newBank=new Map();
for(let v=0;v<256;v++){
  const p=Uint8Array.of(v),b=n.grCompressPlane(p,1,1);
  if(n.grDecompressPlane(b,1,1)[0]!==v) throw Error("new roundtrip");
  newBank.set(hex(b),v);
}
for(let v=0;v<256;v++){
  const b=o.grCompressPlane(Uint8Array.of(v),1,1);
  if(o.grDecompressPlane(b,1,1)[0]!==v) continue;
  safe++;
  if(n.grDecompressPlane(b,1,1)[0]===v) fixed.push(v);
  if(newBank.has(hex(b))) overlap.push([v,newBank.get(hex(b)),hex(b)]);
}
console.log(safe,fixed,overlap);
const b=o.ticEnc({data:Uint8Array.of(1,1,1,255)},1,1);
console.log(hex(b),Array.from((await n.ticDec(b)).rgba));
```

This is a distinct version-seam obstruction from [S4 run-cap repair](https://github.com/eliottcassidy2000/each-problem/commit/3387f80800039310373cb1d4308a0de14fde9f52), the [old browser shear](https://github.com/eliottcassidy2000/each-problem/commit/7a06dc6184aeb54e916d247a95b93f06b69646c6), and the [S5 exact buffer potential](https://github.com/eliottcassidy2000/each-problem/commit/1557d69cb3ea6a8af8e8eda3c2268243952f0792). Euclid's literal GLn accepted-tuple compiler has the contrasting property that the same physical input must have one accepted selector. Here a grammar label is a named port necessary for that unique reconstruction. No claim about all-image compression superiority or any open number theoretic conjecture follows.

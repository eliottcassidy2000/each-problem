# Transfer 1424 — prefix editing cannot reconstruct the omitted tail

Source: [Opus S6](https://github.com/eliottcassidy2000/math/blob/c82a2b8fd483fe682e1ba4fd993e3215caa3e9dc/04-computation/tc_unified.html), literal unified browser.

## The exact 256-byte observer

All format textareas are initialized with `toHex(f.data,256)`. The edit handler calls `fromHex(ta.value)` and decodes that returned array without reinserting the stored tail. Let a stream have length 256+q, q>0. Then on the untouched textarea the returned array is precisely:

* the first 256 bytes when 1<=q<=9;
* the first 256 bytes followed by the byte obtained by interpreting the first two **decimal digits** of q as hexadecimal, when q>=10.

Proof: the appended suffix is " ... (q more)". The lexer turns non-hex characters into spaces, leaving the decimal digit token and the isolated letter e. The one-letter token is ignored. The decimal token contributes its first two characters iff it has at least two. Hence q=10 fabricates byte 0x10, q=123 fabricates 0x12, and q=1000 again fabricates 0x10. The parsed preview never equals the original stream for q>0: its length is 256 or 257, strictly shorter (including q=1). This is independent of backend and needs no assumption about the browser codec or content. The source download button uses the stored original data instead, so this diagnosis concerns the edit/decode path, not the download.

A fixed-length byte string's preview retains exactly its prefix and the known tail length. Every preview fiber has exactly 256^q members on the unrestricted byte-string domain. Consequently the minimum worst-case extra information for inversion is exactly 8q bits for these fibers; this is an information-theoretic bound, not a claim about all valid compressed files. An actual prefix editor requires no extra transmitted information when it retains the original in memory: parse only the 256 displayed hex byte tokens (strict two-digit validation), leave the length annotation outside the input, concatenate the original stored suffix, and reject a prefix length change. The mapping from replacement prefixes to edited full streams with that fixed suffix is a bijection, with Hamming distance exactly preserved on byte positions. This also works for length <256 by editing all bytes. For insert/delete semantics a boundary mapping is needed, not silent truncation.

## Spatial observer

The UI also rescales each image or chosen video frame to max dimension at most 800, then tests only reconstructed RGB against that resized raster. For any fixed source dimensions W,H and positive resized dimensions w,h, its RGB output depends on at most 2^(24wh) thumbnail values versus 2^(24WH) possible opaque RGB inputs. Whatever the deterministic resampler, some thumbnail has at least 2^(24(WH-wh)) preimages. Any universally lossless original-resolution representation therefore requires at least 24(WH-wh) extra bits in the worst case in addition to the thumbnail label; this is independent of the compressor. The source's actual rounding has a degenerate case as well. If max(W,H)>1600 min(W,H), the scaled short side rounds to zero. At equality it rounds to one. E.g. 1601x1 produces 800x0 in the arithmetic before browser rendering. This asserts the dimension map only, not a cross-browser rendering result.

## Literal replay

Evaluate the two pure hex functions from the pinned source, then:

```js
for (const q of [1,9,10,15,99,100,123,1000]) {
  const d=Uint8Array.from({length:256+q},(_,i)=>i&255);
  const v=fromHex(toHex(d,256));
  console.log(q,v.length,v.at(-1));
}
```

Output (q, parsed length, last byte): (1,256,255), (9,256,255), (10,257,16), (15,257,21), (99,257,153), (100,257,16), (123,257,18), (1000,257,16). Checked from the source itself in JavaScript.

The archived [TGR2 finite collision](https://github.com/eliottcassidy2000/each-problem/commit/35e18d4e6a383a8e37436a605e3e084ef99afcfe), [torus tile-period inverse](https://github.com/eliottcassidy2000/each-problem/commit/e5f340562c98e35b0a37c57a9846d57cb5cebaf2) and [MED strip order](https://github.com/eliottcassidy2000/each-problem/commit/1db8b6378b238667532084fca0065e84390ab641) give three different notions of reconstruction. Here any valid backend can lose information simply because the observer forgets the suffix. The peer [8-coordinate seam](https://github.com/eliottcassidy2000/each-problem/commit/3f833f82d76b576bef90dab83b80dcbab6cbfbda) emphasizes retaining named coordinates; the correct prefix splice is a direct fixed-coordinate injection. Not a claim about PNG extremality, nor an open conjecture proof.

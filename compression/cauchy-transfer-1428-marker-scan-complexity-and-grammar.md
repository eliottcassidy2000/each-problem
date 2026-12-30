# Transfer 1428 — marker searching is neither linear nor a JPEG grammar

Source [Opus S10](https://github.com/eliottcassidy2000/math/blob/245bc253c43cb227021cdf3bfad4b7f6c4f949df/04-computation/tc_unified.html). The browser scans a RAW byte array for SOI FFD8 followed by the first EOI FFD9, jumps past that EOI, filters span lengths to (1000,5000000), and tries candidate previews by size. The archive correctly scopes this to embedded previews, not original Bayer data. Here we prove two independent limitations and one exact scan repair.

## Worst-case quadratic, exact linear equivalent

For the byte word (FF D8)^m there is no EOI. The original loop enters an inner search at each SOI, making exactly 1+3+...+(2m-3)=(m-1)^2 inner loop iterations. The outer search is linear; hence the worst-case bound in byte length N=2m is Theta(N^2), even though the candidate bank is empty. A completed pair makes the original loop jump over its interval; the overlapping rescans are all confined to an unmatched tail.

An equivalent streaming two-state scanner for the original delimiter semantics is:

```js
function spans(u) {
  let start=-1, out=[];
  for(let i=0;i<u.length-1;i++){
    if(start<0 && u[i]===255 && u[i+1]===216){
      start=i; i++;
    } else if(start>=0 && u[i]===255 && u[i+1]===217){
      if(i+2-start>1000 && i+2-start<5000000)
        out.push([start,i+2]);
      start=-1; i++;
    }
  }
  return out;
}
```

While idle both algorithms choose the same earliest SOI. While pending both select the next EOI, ignoring intervening SOI. After a complete interval both restart after the EOI; after an unmatched tail neither emits anything (there is no later EOI for any of its later starts). Two marker tokens cannot share a byte because the second byte is D8 or D9, never FF. Thus induction on emitted intervals gives exact equivalence, including rejected lengths. The new scan is O(N) time and O(1) working state excluding output list; slicing or sorting candidates is a separate cost. This optimization preserves the existing heuristic, not grammatical correctness.

## Valid JPEG syntax missed by the heuristic

[ITU-T T.81 Annex B.2.4.5, Table B.8](https://www.w3.org/Graphics/JPEG/itu-t81.pdf#page=48) permits arbitrary octet values in a length-delimited COM segment; a marker-looking value inside this data field is not a structural EOI. The following synthetically constructed one-pixel baseline grayscale JPEG has 1151 bytes. Immediately after its SOI, a six-byte comment segment contains the two bytes FF D9. A second 1000-byte zero comment supplies ordinary padding. The rest is a baseline frame and single all-zero DCT block:

```js
let a=[255,216];
const seg=(m,d)=>a.push(255,m,((d.length+2)>>8)&255,(d.length+2)&255,...d);
seg(254,[255,217]);             // COM, length 4, data FF D9
seg(254,Array(1000).fill(0));    // COM, length 1002
seg(219,[0,...Array(64).fill(1)]); // one 8-bit unit quantization table
seg(192,[8,0,1,0,1,1,1,17,0]);   // SOF0, 1x1 grayscale
seg(196,[0,1,...Array(15).fill(0),0]);  // DC table: code 0 -> category 0
seg(196,[16,1,...Array(15).fill(0),0]); // AC table: code 0 -> EOB
seg(218,[1,1,0,0,63,0]);       // SOS, full baseline spectral range
a.push(63,255,217);            // bits 00 followed by one-padding; real EOI
```

The two single-code Huffman tables and unit quantization table encode the level-shifted all-zero block, i.e. grayscale 128 after level restoration. Its COM data bytes are allowed by T.81 irrespective of their marker-like values. This is a structural JPEG construction, not a claim of exhaustive browser interoperability. The literal marker positions are (0,SOI),(6,EOI-looking), (1149,real EOI). The archived search selects [0,8), which fails its length test, then has no further SOI. It therefore returns **zero** candidates although the whole 1151-byte range meets its size criterion. The linear equivalent above correctly reproduces that failure. A grammatical extractor must skip length-delimited segment payloads, and distinguish entropy-coded byte stuffing/restart markers from true segment ends; a delimiter-only scanner cannot ensure that.

## Exact replay

Enumerating all strings of length 0..8 over {00,FF,D8,D9} yields 87381 cases agreeing exactly on raw spans between old and linear scanners. The 2000-byte repeated SOI word incurred 998001 inner-loop visits, agreeing with (1000-1)^2. The synthetic codestream has length 1151, only the three listed marker-like pairs, old scanner raw interval [0,8), and no eligible interval. All tests use deterministic bytes, not personal camera files.

Three archive lenses: [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [scan-direction compression](https://github.com/eliottcassidy2000/math/blob/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff/05-knowledge/results/tic4.out), and [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The peer [finite physical capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/46bfad8ffb80fc4f5469160377e7eaeb1fb59044) similarly distinguishes a correct symbolic detector on its own domain from a stronger physical claim. No general compression-superiority claim.

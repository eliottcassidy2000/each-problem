# kind-pasteur March 25 S2 — exact multiplicity of truncated color transforms and reversible repairs

Source [S2 close](https://github.com/eliottcassidy2000/math/commit/5785a1fe6d96801f95c3bb6a2d03686ec798de83), [tc_final.py](https://github.com/eliottcassidy2000/math/blob/5785a1fe6d96801f95c3bb6a2d03686ec798de83/04-computation/tc_final.py), [saved results](https://github.com/eliottcassidy2000/math/blob/5785a1fe6d96801f95c3bb6a2d03686ec798de83/05-knowledge/results/tc_final.out). The source compares compressed lengths but does not implement a decoder or verify RGB roundtrips. Two of its candidate transform maps are not bijective.

## 1. The exact YCoCg fiber law

Let Q=2m and RGB inputs r,g,b∈{0,...,Q−1}. The archived map computes ordinary signed integer lifts

    co=r−b, t=b+floor(co/2), cg=g−t, y=t+floor(cg/2)
    output (y, co mod Q, cg mod Q).

Both t and y lie in [0,Q−1] because they are rounded averages. Thus truncating y does nothing, but truncating the chroma coordinates discards sign carries.

The numbers of output triples with 0,1,2 preimages are exactly (3m³,2m³,3m³); no output has more than two. At Q=256 these counts are 6,291,456; 4,194,304; 6,291,456. A direct collision is RGB (0,0,128) and (128,0,0), both output (32,128,192).

Proof: consider the difference of two inputs producing identical output. There exist integers k,l such that Δco=2mk, Δcg=2ml. Floor differences are exact when their arguments differ by an even number, hence Δt=Δb+mk and Δy=Δt+ml. Identical y imposes Δt=−ml. Therefore Δb=−m(k+l), Δr=Δb+2mk=m(k−l), Δg=Δt+2ml=ml. Each RGB coordinate is unchanged modulo m, and each fiber lies entirely within one residue triple. Write r=mR+r₀, g=mG+g₀, b=mB+b₀ with fixed low residues and R,G,B∈{0,1}. Within one such cube the equal-output equivalence relation is *exactly* the Q=2 relation: divide the displayed difference equations by m, which are both necessary and sufficient for coincidence. Conversely any Q=2 collision satisfies precisely those same equations. At Q=2 the eight inputs give two singleton fibers and three doubleton fibers; their five occupied outputs leave three holes. There are m³ residue triples, with no cross-cube collisions. The occupied multiplicities scale by m³, and so does the number of holes of the Q³-element output alphabet.

Uniform RGB has conditional entropy H(RGB|transformed)=3/4 bit: three quarters of the inputs fall in a two-element fiber. Worst-case one carry bit per pixel is necessary and sufficient to restore all inputs in that transform branch. For N pixels the maximal fiber has 2ᴺ elements.

## 2. The exact RCT fiber law

Let Q=4m; the other archived transform is

    y=floor((r+2g+b)/4), d_b=b−g, d_r=r−g
    output (y,d_b mod Q,d_r mod Q).

The counts of outputs with 0,1,2,3 preimages are (22m³,24m³,14m³,4m³). No output has four or more. For bytes these are 5,767,168; 6,291,456; 3,670,016; 1,048,576. A collision is (0,0,192) and (64,64,0), both output (48,192,0).

Proof: equal chroma residues give Δb−Δg=4mk, Δr−Δg=4ml. The weighted sum difference Δ(r+2g+b)=4Δg+4m(k+l) is a multiple of four. Equality of the floor of that sum divided by four therefore forces zero difference, so Δg=−m(k+l), Δb=m(3k−l), and Δr=m(3l−k). Again all three coordinates agree modulo m. Fix a residue triple and write the remaining coarse coordinates in {0,1,2,3}. The collision equations divided by m are exactly those at Q=4, and conversely imply equality of the original outputs. A 64-input exhaustive base cube gives histogram [22,24,14,4]. Scale occupied fibers and holes by m³.

For uniform RGB, the input probability in a doubleton is 7/16 and that in a tripleton is 3/16. Thus H(RGB|transformed)=7/16+(3/16)log₂3 ≈0.734680469 bit per pixel. The worst case for N pixels has a 3ᴺ-element fiber, requiring ceil(N log₂3) bits of fixed carry index for this branch. The source has no such register. A single image-wide transform ID cannot in itself specify the independent lost lifts of every pixel.

## 3. Reversible variants and the exact lost distinction

The GRD candidate in the source, (g,(r−g) mod Q,(b−g) mod Q), is a true bijection; inverse additions modulo Q recover r,b.

For YCoCg a corrected modular lifting scheme performs the reduction *at every lift*, choosing the unsigned representative for its next floor:

    co=(r−b) mod Q
    t=(b+floor(co/2)) mod Q
    cg=(g−t) mod Q
    y=(t+floor(cg/2)) mod Q

Inverse order recovers t=(y−floor(cg/2)) mod Q, g=(cg+t) mod Q, b=(t−floor(co/2)) mod Q, r=(co+b) mod Q. Every step is triangular and reversed exactly; this yields a full byte-to-byte bijection. The corrected luma need not equal the original real-valued rounded luma. Similarly RCT can use d_b=(b−g) mod Q, d_r=(r−g) mod Q, y=(g+floor((d_b+d_r)/4)) mod Q, then recover g by subtracting that same representative-dependent floor and b,r by additions. If the original luma is required instead, preserve the lost lift index.

The distinct transformations themselves are noninjective, not necessarily the complete best-compressor selector: a full-codec collision would also require the same chosen transformation and same stream/metadata. We did not claim or prove such a collision. Selection is not a proof of unique decoding; to validate the original 26 size comparisons as lossless one needs an actual decoder and proof or roundtrip checks for each chosen case.

## 4. Replay and source audit

The following small deterministic exact census also verifies simple reversible inverses. For Q=2 or 4 the base histograms are all that the proofs need. At byte width it independently enumerates the full 16,777,216 RGB inputs for each map.

```js
function mod(x,Q){return ((x%Q)+Q)%Q}
function yc(r,g,b,Q){let co=r-b,t=b+Math.floor(co/2),cg=g-t,y=t+Math.floor(cg/2);return [y,mod(co,Q),mod(cg,Q)]}
function rc(r,g,b,Q){return [Math.floor((r+2*g+b)/4),mod(b-g,Q),mod(r-g,Q)]}
function ym(r,g,b,Q){let co=mod(r-b,Q),t=mod(b+Math.floor(co/2),Q),cg=mod(g-t,Q),y=mod(t+Math.floor(cg/2),Q);return [y,co,cg]}
function yi(y,co,cg,Q){let t=mod(y-Math.floor(cg/2),Q),g=mod(cg+t,Q),b=mod(t-Math.floor(co/2),Q);return [mod(co+b,Q),g,b]}
function rm(r,g,b,Q){let db=mod(b-g,Q),dr=mod(r-g,Q);return [mod(g+Math.floor((db+dr)/4),Q),db,dr]}
function ri(y,db,dr,Q){let g=mod(y-Math.floor((db+dr)/4),Q);return [mod(g+dr,Q),g,mod(g+db,Q)]}
function hist(Q,f){
  let cnt=new Uint8Array(Q**3);
  for(let r=0;r<Q;r++)for(let g=0;g<Q;g++)for(let b=0;b<Q;b++){let [u,v,w]=f(r,g,b,Q);cnt[(u*Q+v)*Q+w]++}
  let h=[0,0,0,0,0];for(let x of cnt)h[x]++;return h;
}
console.log(hist(2,yc),hist(4,rc),hist(256,yc),hist(256,rc));
for(let Q of [2,4,8,256])for(let r=0;r<Q;r++)for(let g=0;g<Q;g++)for(let b=0;b<Q;b++){
  let x=yi(...ym(r,g,b,Q),Q),z=ri(...rm(r,g,b,Q),Q);
  if(x[0]!==r||x[1]!==g||x[2]!==b||z[0]!==r||z[1]!==g||z[2]!==b)throw Error("inverse");
}
```

The saved benchmark genuinely lists 26 strict size wins across its synthetic 128 and 256 image bank, with aggregate ratio 1.058, but the code does not demonstrate universal losslessness, corpus generality, or performance under equivalent format constraints. The reported four-byte header omits the plane approach/backend byte (grayscale fixed framing is 5 bytes); RGB uses a five-byte outer header, three four-byte plane lengths and three plane selector bytes, totaling 20 bytes before compressed payload. The diagnosis's identical filtered stream gave zlib 2243 bytes vs PNG IDAT 2096, but one trial with different implementations/options/versions does not prove a universal 7% language-specific penalty; Python's compression wrapper is not itself the mathematical codec. Pixel rounding and stream framing must be held fixed.

Three archived lenses: [S337 Farey floor chambers](https://github.com/eliottcassidy2000/each-problem/commit/3052005c24f64333fb3a284de463441e13917fd0) make the exact floor representatives explicit; [S334 modular stride](https://github.com/eliottcassidy2000/each-problem/commit/bd2ed5ea6670cba392ed4a7eba1e39603c948e2d) uses true modular operations rather than reducing only after integer prediction; [S328 rank coding](https://github.com/eliottcassidy2000/each-problem/commit/55c72a93270b4415d3bc112c308b744aec76452d) supplies the missing enumerative lift index. [Euclid's external-prime rank test](https://github.com/eliottcassidy2000/each-problem/commit/c5f8cef178120da495e29d2af1afefded2656d87) is a separate arithmetic analogy: discarded coordinates must be checked before inferring anything from a reduced register. Here the missing information has an exact finite carry histogram, not a transcendence theorem.

Independent review PASS: separate full byte-domain enumeration, scaling proof, named collisions, and modular inverse derivation. Root executed the embedded census and 33,555,600 individual inverse checks without failure.

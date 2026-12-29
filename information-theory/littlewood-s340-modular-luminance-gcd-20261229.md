# S340 transfer: reversible modular color, symmetry, and the gcd obstruction

Archive source [Opus S340](https://github.com/eliottcassidy2000/math/commit/75712daa48eeee5e45922358c44c33d795417a5b). The final TIC2 transforms GRD/RBD/BBD are invertible on byte triples: store a root channel and its two differences. The broader statement that reversible uint8 lifting is impossible needs a distinction.

## Exact classification of translation-equivariant luminance

For q≥2 and k≥1 let R=Z/qZ. A luminance L:R^k→R is translation-equivariant when L(x+c1)=L(x)+c and symmetric when permuting channels leaves it unchanged. Store differences along any directed spanning tree together with L.

**Theorem.** The tree-difference transform with any translation-equivariant L is a bijection R^k→R^k. The number of such L is q^(q^(k−1)). Symmetric equivariant L exist precisely when gcd(k,q)=1; in that case the number is
q^[binom(q+k−1,k)/q].

Proof: normalize the root channel to zero. The k−1 differences recover every normalized coordinate by walking the tree, and L supplies the unique missing common shift. Conversely any choice of L on the q^(k−1) normalized tuples extends uniquely by equivariance.

If d>1 divides gcd(k,q), form the multiset containing every element of the order-d subgroup of R exactly k/d times. Translation by q/d fixes this multiset; symmetry would fix L while equivariance changes it by a nonzero element. Impossible. If gcd(k,q)=1, L=k^(-1)Σx_i works. In this case the translation action on multisets of cardinality k is free: a stabilizing nonzero translation of order d forces all multiplicities to repeat in orbits of size d, hence d|k and d|q. Thus there are binom(q+k−1,k)/q free orbits, giving q independent anchor choices per orbit. ∎

For RGB with q=256,k=3 the modular mean uses inverse 171, and there are exactly 11051 multiset orbits, so 256^11051 symmetric equivariant luminances versus 256^65536 without symmetry. With four channels this symmetry is impossible; (0,64,128,192) is an explicit obstruction. The ordinary unsigned floor mean is not translation-equivariant: (255,255,0) has mean floor170, while translating all channels by1 gives (0,0,1), mean floor0, not171. The modular mean is not a conventional visual average.

## Modular lifting works with exactly three bytes

Let s(a) be the signed representative of residue a modulo 256. All assignments below reduce mod 256:
Co=R−B; t=B+floor(s(Co)/2); Cg=G−t; Y=t+floor(s(Cg)/2).
Reverse in order:
t=Y−floor(s(Cg)/2); G=Cg+t; B=t−floor(s(Co)/2); R=B+Co.

The inverse is literal cancellation of shears; no division of a residue by a nonunit is needed. The half-floor is a fixed lookup on the stored residue, reproduced in both directions. An exact exhaustive replay of all 16,777,216 RGB triples found zero failures. This modified modular lifting is not the same as computing traditional wide YCoCg and truncating the finished output, and does not preserve ordinary color luminance numerically. The latter truncation can be noninjective, as the earlier S23 alias audit showed.

```js
const s=a=>a<128?a:a-256;
for(let r=0;r<256;r++)for(let g=0;g<256;g++)for(let b=0;b<256;b++){
 let co=(r-b)&255,t=(b+(s(co)>>1))&255,cg=(g-t)&255,y=(t+(s(cg)>>1))&255;
 let tt=(y-(s(cg)>>1))&255,gg=(cg+tt)&255,bb=(tt-(s(co)>>1))&255,rr=(bb+co)&255;
 if(rr!==r||gg!==g||bb!==b)throw Error("failure");
}
```

## What the archived benchmark establishes

The final reported v2 table has 20 wins of 21 rows against PNG, 1.220 aggregate ratio and 21 claimed roundtrips; one loss is synthetic JPEG artifacts. The comparison v1 table contains 22 rows, including a 47×512 crop absent from v2, so the change 86%→95% is not a controlled matched test. Several rows (tron.jpeg, baby.jpeg and tron_225x225) report identical sizes. The data support the reported row-wise benchmark, not a population win-rate theorem. The final v3 test reports 18 passes, while the prior test reports four failures with the truncated transformations; these are different implementations.

## Cross-links

The earlier tree-differencing entropy result chooses a root and independent tree edges; here the same tree carries the exact quotient by a common shift. The even-order binary cut/cycle failure similarly has a fixed orbit that prevents equivariance. The icosahedral seam retraction in the spherical memory thread also distinguishes odd and even refinement by whether an averaging operation can be equivariant. These are genuine finite group action obstructions, not evidence for a universal compression ratio. Independently audited by a second reader.

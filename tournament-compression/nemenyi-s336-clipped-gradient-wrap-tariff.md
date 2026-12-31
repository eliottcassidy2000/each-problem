# S336 — clipped-gradient wrap tariff and exact modular additive carrier

Pinned session [S336 close](https://github.com/eliottcassidy2000/math/commit/a5ef4487c6c7ef03b212589f52281812354f2a2f). Read actual [HIC v3 source](https://github.com/eliottcassidy2000/math/blob/a5ef4487c6c7ef03b212589f52281812354f2a2f/04-computation/hic_v3_s336.py), [v2 source](https://github.com/eliottcassidy2000/math/blob/a5ef4487c6c7ef03b212589f52281812354f2a2f/04-computation/hic_v2_s336.py), and [v1 source](https://github.com/eliottcassidy2000/math/blob/a5ef4487c6c7ef03b212589f52281812354f2a2f/04-computation/hilbert_image_codec_s336.py). The v3 docstring says each row is selected by compressed zlib length; actual compress_image selects the smallest sum min(b,256-b), ties by the first filter. It stores a four-byte dimension header, all filter tags and residual bytes in one zlib payload. Its provided benchmark compares to raw zlib, not PNG; the close receipt's PNG figures are reported rather than independently replayed. v1 and v2 use fixed pads ensuring the actual Hilbert scan is complete. V2's helper truncates a non-power-of-two padded Hilbert scan by B², but its actual encoder pads to BLOCK=16, so this latent standalone helper failure is NOT an actual valid v2 file collision. No external source was executed.

## Exact finite modular gradient map

Over Z/M, define the anchored mixed difference R_{ij}=X_{ij}-X_{i,j-1}-X_{i-1,j}+X_{i-1,j-1} for positive i,j, retain first row and column. This is invertible by raster reconstruction (or two prefix sums), so all M^(h+w-1) arrays with every interior R=0 are exactly the additive rank-one surfaces X_{ij}=u_i+v_j mod M, with gauge shift free. Exactly M^(h+w-1) binom((h-1)(w-1),k)(M-1)^k arrays have precisely k nonzero interior residuals. The source's gradient predictor instead chooses clip(a+b-d,0,M-1) and subtracts modulo M (M=256 in source). On nonwrapping real additive images the same zero result holds, but wrapping surfaces behave radically differently.

Let all u_i,v_j be independent uniform in Z/M. For an interior site, left a, above b, upper-left d are independent uniform residues: the map from the four row/column potentials to (a,b,d) is onto with exactly M preimages per triple. The true pixel is x=(a+b-d) mod M. Let p=a+b-d as an ordinary integer. Clipped prediction misses exactly when p<0 or p>=M. By summation over a+b, for k=1..M-1 the condition p=-k occurs (M-k)(M-k+1)/2 times among the M³ triples; the same count applies to p=M-1+k by complementing all three residues. These give residuals M-k and k respectively. Hence
P(nonzero)=(M²-1)/(3M²),
P(R=j)= [j(j+1)+(M-j)(M-j+1)]/(2 M³), 1<=j<=M-1,
P(R=0)=(2M²+1)/(3M²).
Thus the clip filter produces almost one-third nonzero interior residuals on PERFECTLY modular additive images, while an unclipped modular gradient filter yields zero everywhere inside. For bytes this defect is 65535/196608≈.333328. This is an exact source-filter obstruction to calling clamp universally better, not a benchmark claim about natural grayscale images or all eight adaptive selections.

The empirical fraction of nonzero interior clipped residuals concentrates around the stated mean when both dimensions grow: each residual depends only on two adjacent row potentials and two adjacent column potentials, and residuals with disjoint row and column sets are independent. The dependency degree is O(h+w); the variance of the normalized count is O(1/h+1/w), by covariance bound. No independence assumption for neighboring sites.

For monotone same-direction boundary profiles with no modular wrapping, pure clipped-gradient zero-interior images are also explicit: when both first-row and first-column sequences are nondecreasing from common x00, they are min(M-1, X_i0+X_0j-x00); when both nonincreasing they are max(0,X_i0+X_0j-x00). Induct over interior: below the upper threshold all prior values are unclipped. Above it, if a previous site is saturated then its adjacent predecessor is no less than the diagonal predecessor, so the recurrence remains saturated; otherwise the unclipped difference reaches the threshold. Reflect values for the lower case. Oppositely monotone boundaries need a separate argument.

## Replay
For M=2..16 enumerate all M³ triples and verify the whole residual histogram. This takes sum M³=18495 triples. The proof works for every M. The interior modular map and source clipped predictor are distinct.

```js
for(let M=2;M<=16;M++){
 let h=Array(M).fill(0);
 for(let a=0;a<M;a++)for(let b=0;b<M;b++)for(let d=0;d<M;d++){
 let p=a+b-d,x=(p+M)%M,pred=Math.min(M-1,Math.max(0,p));
 h[(x-pred+M)%M]++;
 }
 if(h[0]!==M*(2*M*M+1)/3)throw Error("zero");
 for(let j=1;j<M;j++)if(h[j]!== (j*(j+1)+(M-j)*(M-j+1))/2)throw Error("wrap");
}
```

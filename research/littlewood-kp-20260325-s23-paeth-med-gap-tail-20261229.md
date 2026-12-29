# Exact Paeth–MED discrepancy tail and the missing color lift (S23)

Transfer 1414. [Pinned S23 archive](https://github.com/eliottcassidy2000/math/commit/a7db9ee87d8442db5c3f3b08c2981c4597cc6071), `04-computation/tic_final.c` and saved benchmark.

## 1. A full closed-form disagreement census for two filters

Let a,b,c belong to {0,...,Q−1}, where c is the above-left neighbor. Write p=a+b−c. Paeth selects the nearest of a,b,c to p, using the source tie order. MED is p clipped to the interval between a and b. If c is outside or at that interval's ends, Paeth and MED coincide: p is outside or at an end and the endpoint is nearest, with any tie involving identical values. If a<c<b, write u=c−a>0 and v=b−c>0. Then MED=p, and the absolute discrepancy from Paeth is exactly
`D = min(u,v,|u−v|)`.
The same formula holds upon reversing a,b. Thus the discrepancy is an explicitly named triangular gap, not a generic empirical comparison.

For any integer d≥1, D≥d iff u,v≥d and |u−v|≥d. In one of the two gap orders set v=d+i, u=v+d+j, i,j≥0. The span is 3d+2i+j; there are Q−3d−2i−j possible translations. Accounting for both gap orders and the two endpoint orientations, the exact number of byte-alphabet triples with D≥d is
`T_Q(d)=4 Σ_{i,j≥0; 2i+j≤Q−1−3d} (Q−3d−2i−j).`
For N=Q−3d>0, summing over j gives 4 Σ_i (N−2i)(N−2i+1)/2. Writing m=floor(N/2) produces
- N=2m: T_Q(d)=2m(m+1)(4m+5)/3.
- N=2m+1: T_Q(d)=2(m+1)(4m²+11m+6)/3.
- N≤0: T_Q(d)=0.

This is the entire absolute discrepancy distribution, by taking consecutive differences of the tails. Its maximum is floor((Q−1)/3) for Q≥4. For Q=256 the two filters disagree on 5,494,528 of 16,777,216 context triples; they agree on 11,282,688. The maximum gap is 85 and exactly four triples attain it. The mean absolute filter discrepancy is 119290084/16777216≈7.11024308, and mean squared discrepancy is 4072368836/16777216≈242.73209786. These are uniform context-cube statistics, not the inputs' actual prediction loss. The triangular lattice sum and independent reviewer’s exhaustive literal 256³ enumeration agree on every tail count and the maximum and mean.

The filter-bank heuristic evaluates circular residual magnitude for all six filters and breaks ties by the first index. On a width-w≥2 constant nonzero image, the first row's Sub filter is strictly better than None and ties MED/Paeth, and Sub has the earliest index among minima. Subsequent rows have zero residual under Up, and it precedes MED. Thus the source's row selector never picks MED on this family. This does not contradict an empirical dominance number on a particular photo collection, but source does not output those row-selection frequencies.

## 2. Exact color collision, independent of an inverse implementation

The source computes unwrapped YCoCg-R intermediate differences co=r−b, t=b+floor(co/2), cg=g−t, y=t+floor(cg/2), then truncates each stored coordinate to a byte. With arithmetic right shifts as in the intended implementation, the distinct inputs
`(r,g,b)=(0,0,128)` and `(128,0,0)`
both store `(y,co,cg)=(32,128,192)` (mod256). This is loss of information in the forward map, not merely signed overflow in an inverse. No decoder of these three stored coordinates can reconstruct both. Applying a causal bijective residual transform after the color map cannot undo the collision.

A valid byte-lifting replacement chooses the same signed representative s(z)∈[-128,127] of each modular byte at every shearing step, and uses floor division by 2. All assignments below are modulo256:
```
co = r-b
t  = b+floor(s(co)/2)
cg = g-t
y  = t+floor(s(cg)/2)
```
Reverse in the opposite order:
```
t = y-floor(s(cg)/2)
g = t+cg
b = t-floor(s(co)/2)
r = b+co
```
Each step is a reversible shear. This variant must be versioned separately from the truncated archive transform; it is not a decoder repair for old aliased payloads. The G-RG-BG branch, by contrast, is already a modular bijection.

## 3. Saved benchmark and source scope

The S23 table reports six G-RG-BG winners (all marked OK) and three YCoCg-R winners, of which kodim12 is marked FAIL. It does not show nine forced-G tests of this version, and it does not count filter selections. Of 9 size winners only eight report successful reconstruction; excluding the failed row gives a restricted ratio 885904/731480≈1.21111, not a validated full-image benchmark. The reported simplified Weissman score 53.17 is explained by the aggregate candidate time 0.958 sec lying near the pole of the log-time formula identified in S22, not an extraordinary dominance result.

The new C format contains the 9-byte magic/width/height/transform header and three plane stream lengths. Its source does not check every buffer allocation or decompression status, and the serialized four-byte prefix of a native long is not a portable fixed-endian integer. These are source observations, not malformed-input testing. The mathematical inverse proof assumes well-formed dimensions, correctly received filters and decoded stream lengths. The stored benchmark was not independently rerun.

## 4. Connections

The discrepancy tail is a literal three-unit slope boundary: to have error d, the two gaps require d,d and a difference of at least d, forcing total span 3d. This is analogous to the prior marked wedge and Ferrers offset restrictions, with an exact integer lattice summation. The S2 color fiber audit explains why the signed lift must be performed before truncation; the S20 Gaussian MED law separates predictor geometry from noise-only loss; the S22 scale-invariance test explains the numerical score explosion. These are finite mathematical claims, not a global decoder optimality theorem.

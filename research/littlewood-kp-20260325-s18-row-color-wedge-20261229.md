# The exact attainable row-color alphabet and a rank collision (S18)

Transfer 1409, [archive S18 source](https://github.com/eliottcassidy2000/math/commit/d6ae84dfa3e047297a6b69acf7ccadecce7efb88), `04-computation/tic_wl.py`. This source labels rows by scalar summaries and is not an actual relational Weisfeiler–Leman refinement.

## 1. Exactly 218 first-level byte-row colors

Let X be a uniformly chosen row entry in {0,...,255}, with empirical mean μ and population standard deviation σ. The source's first-level default gives color (k,j)=(floor(μ/16),floor(σ/8)), clipped to 0,...,15. Pointwise X²≤255X implies σ²≤μ(255−μ).

For fixed k the allowed means lie in [16k,16(k+1)) intersected with [0,255]. Maximizing the concave quadratic gives this table of numbers of possible j:
```
k        0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15
#j       8 11 13 14 15 16 16 16 16 16 16 15 14 13 11  8
```
None of the nontrivial upper endpoints is a squared threshold 64j². Their sum is 218. The remaining 38 of the apparent 256 colors cannot occur on any byte row. Independent reviewer reproduced the sixteen counts by exact integer enumeration and checked every one of the 218 rational witnesses.

Attainment at a single finite common width: choose μ=16k+15 for k≤7, otherwise μ=16k. This integer lies in the desired bin; set V=μ(255−μ). For j=0 take the constant row X=μ. For j≥1 define rational λ=(floor(1024·64j²/V)+1)/1024. Direct integer substitution in the displayed 16 bins gives 0<λ≤1 and 64j²<λV<64(j+1)², since the overshoot is at most V/1024<16. Let X=μ with probability 1−λ, and use an endpoint Bernoulli (0 or255), of mean μ, with probability λ. The mean is μ and variance λV. All probabilities have denominator dividing 255·1024. Their counts realize exactly the desired discrete color simultaneously at fixed row width 261120. This construction uses only integers and rational probabilities; no limiting real approximation is needed.

## 2. Row colors do not read matrix rank, even with the gradient extension

For every integer w≥65 take two w×w byte matrices:
A=255 I_w and B whose w rows all equal 255 e_1. Every row of either has exactly one 255; their mean and standard deviation agree exactly, hence all first-level colors coincide (one color in each whole matrix). At the second level the gradient statistic is 255/(w−1) if that entry is at an endpoint, otherwise 510/(w−1). Both are <8, so the quantized gradient bin floor(grad/8) is zero. Therefore both matrices have identical second-level color sequences as well. Nevertheless rank(A)=rank(A²)=w and rank(B)=rank(B²)=1 over R. (B²=255 B.) The source's row-color count and squared-rank fingerprint are not equivalent.

For any even width w, the alternating rows (0,255,0,255,...) and (255,0,255,0,...) have identical mean, standard deviation and mean absolute adjacent gradient, even before quantization. Their entrywise L1 distance is 255w, the maximum possible. Thus same-color rows are not guaranteed to have small named deltas. This is a direct distinction between a marginal statistic and the actual arrangement of sites; it does not assert a compressed length for either matrix.

## 3. Stable sorting loses exactly a named interleaving register

Given an already color-sorted row array with group sizes h_1,...,h_c, the original row order is determined by the word of group labels. Any word with these counts, when stable-sorted, preserves each within-group order, and conversely uniquely reconstructs an original array from the sorted rows and the word. Different words yield distinct original arrays since at some slot a different intrinsic row color appears, even if rows within a color coincide. Therefore the exact number of preimages is h!/(∏ h_i!). At fixed sorted data the worst-case fixed-width additional budget is ceil(log₂(h!/(∏ h_i!))) bits. The color labels computed from the sorted output cannot determine this interleaving. If all colors coincide the stable order is indeed unchanged.

## 4. Source audit

The color routine reads every pixel, O(hw) for fixed q, not a graph-refinement procedure or a rank algorithm. The source's sort and reorder-LPC functions explicitly charge a compressed permutation despite the “decoder can recompute” comment; their uint16 permutation format also cannot represent row indices ≥65536. The per-color LPC branch computes labels based on the current entire image; coefficients alone cannot be assigned to rows by recomputing undecoded row means. This is a circular dependency in the stated decoding approach, not a separately demonstrated collision. A block label map or genuinely causal label rule and canonical stored-weight arithmetic are necessary for the proposed decoding scheme. By contrast WL-Blend actually reads only the preceding row's standard deviation and is causal with respect to that statistic. Its threshold is increased with standard deviation, so at fixed gradient its MED weight decreases, opposite the comment about high-standard-deviation rows. It is not using its quantized current-row color in prediction.

## 5. Archive connections

The color alphabet is a finite geometric mean/variance wedge, not a rectangular 16×16 universe. It is analogous to the constrained Farey parameter selector and Ferrers cutoff certificates, where many nominal states never occur. The rank collision is a particularly simple named-site version of the cycle observer failures in regular tournaments, and the multinomial interleaving exactly prices the omitted permutation bank. No general relation between these simple color counts and actual compressed length is proved.

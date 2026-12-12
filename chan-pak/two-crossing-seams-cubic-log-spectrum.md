# Two crossing backward seams attain the cubic logarithmic bound

For tournaments admitting an order with at most two backward arcs, the number of distinct Hamilton counts at most X is Θ((log X)^3). The [general sparse-feedback bound](sparse-rewiring-polylogarithmic-spectrum.md) gives the upper bound. The lower bound shows overlap adds one independent coordinate relative to [the disjoint-seam exponent two](nonoverlapping-sparse-feedback-density.md).

In the crossing order of endpoints u<v<w<z, reverse u→w and v→z. Let p,r,q be the numbers of unmarked vertices in the successive gaps (u,v),(v,w),(w,z). For p,q>0 the [archived two-arc formula](https://github.com/eliottcassidy2000/math/blob/66ce5537b8b7b63bf673797113f4af557e49e7fe/01-canon/theorems/THM-4748-two-reversed-arcs-exact-path-counts-the-seven-mod-eight-lines-and-the-mersenne-side-three-arcs-from-transitivity.md) reads
```
H−1=2^(p+r+1) + 2^(q+r+1) + 2^(p+q+1) 3^r.
```
Choose p in [3L,4L], q in [5L,6L] and r in [L,2L] for an integer L≥1. They satisfy p<q and r<p. The first two nonzero bits of H−1 therefore read p+r+1 and q+r+1. Subtract them. The valuation v₂ of what remains is exactly p+q+1 because 3 is odd. These three integers recover p,q,r uniquely, without even having to factor 3 out of the residual. All resulting values satisfy H≤2^(14L+3), using 3^r≤2^(2r) and the parameter caps. Thus setting L=floor((log₂ X−3)/14) gives at least (L+1)^3 distinct counts for large X.

This is an exact two-edit spectrum exponent, not a statement that the resulting counts include any complete interval. The third gap is visible because the central ternary run term sits above the two lower binary addresses; it is the extra information created by crossing, not merely another independently multiplied module.

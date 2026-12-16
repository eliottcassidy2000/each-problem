# The two-strip Mondrian ladders have linear coordinate bit length

The [two-strip ladder](https://github.com/eliottcassidy2000/abstract-structures/blob/6fd8aa85ad604c50f9f46399d91c312ab1c3af41/concepts/guarded-computation/mondrian-integer-square-every-tile-count-from-42.md) gives perfect squares at every k≥42. Clearing successive rational factors naively would require O(k log k) bits. On these actual ladders the primitive integer square side has **Θ(k) bits**, so an integer layout with all k tiles takes O(k²) coordinate bits. This bounds the construction, not the smallest side among all layouts.

At the step m→m+2 the old coordinates transform by
```
x' = m*x/(m+1),
y' = 1/(m+2) + (m+1)*y/(m+2).
```
In a final coordinate, expand the affine recurrence as the sum of one seed or birth coordinate times a suffix product and one term per later translation. The seed denominator is bounded by a fixed common D; all new local coordinates and translations have denominators dividing L_k=lcm(1,...,k). For an odd prime p and an exponent e, each numerator and denominator of a suffix product runs along a progression of step two, of the same number of terms. Since two is invertible modulo p^e, each progression hits zero modulo p^e either floor(length/p^e) or ceil(length/p^e) times. Thus the valuation loss of the suffix product at p is at most floor(log_p k), not the sum of all the separate losses. The loss at 2 is at most v₂(k!)<k because the unreduced denominator factors are distinct integers at most k. A single common scale clearing every coordinate is therefore D·2^k·L_k². The elementary Chebyshev estimate log L_k=O(k) gives the asserted bit upper bound. No factoring is needed to construct the layout or obtain the scale.

For the lower bound on this family, take any two distinct named vertical coordinates of the even seed. Their difference has its original valuation plus that of the product of y-multipliers, since the translations cancel exactly. On the even ladder their numerators are odd and denominators sweep the even integers up through k. Hence the difference loses k−O(log k) powers of two, by v₂(k!)=k−s₂(k), up to a seed constant. On the odd ladder use a pair of distinct horizontal coordinates and the x-multipliers; their denominators sweep the evens up through k−1, with the same bound. An integer coordinate scale must clear that difference. It follows that its binary size is at least k−O(log k), even if all odd denominators are removed and the scale is reduced optimally.

The denominator bound is the same distinction as in a marked overlap lattice: summing unrestricted local charges overestimates an overlap, but a fixed transported coordinate sees exact cancellation at every odd prime and a coherent accumulating defect at 2.

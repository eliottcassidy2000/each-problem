# Three occupied sites: a sharp near-progression band law and a matching

The [wrap-pair matching](https://github.com/eliottcassidy2000/each-problem/commit/fb383efe790592ae1534c5fe397c0f95467821fd) ignores the third occupied site. Here all three sites exist physically, at the price of allowing a short band of nonzero integer defects rather than imposing one exact shift.

Let A be a near-maximum 3-AP-free set in [0,N), of size at least (1−δ)R(N), with d=R(N)/N. Use the [good-shell partition parameters](https://github.com/eliottcassidy2000/each-problem/commit/ab45caca8ca6d88677e8e9534e4beaf0826f594b): M the small block scale, η the density variation, and h the shell padding. Write E=δ+η+2^(-h). Choose three disjoint integer intervals I_1,I_2,I_3 of length W, in order, whose left endpoints form an arithmetic progression. Suppose EN/W=o(1), and M=o(w), w=o(W), for a positive integer w tending to infinity.

Then the number of triples in (A∩I_1)×(A∩I_2)×(A∩I_3) with integer defect a_1+a_3−2a_2 in [w,2w) is
```
(1/2+o(1)) d³ W² w.
```
Moreover the same band has (1+o(1))dW physically vertex-disjoint triples. Its minimum vertex deletion cost is also (1+o(1))dW. Both conclusions are uniform over the named intervals. A further shift of the band by o(W) does not change the coefficient or matching asymptotic. This does not show the existence of any one prescribed defect, and at defect zero actual AP-freeness gives no triples at all.

## Count

Cut each I_i into Q common slot bins, of lengths within one of ℓ=W/Q. Choose Q with M≪ℓ≪w, possible by the scale hypotheses. Join the gaps between the strips and the ends into at most four further partition intervals. Then the good-shell occupancy bound gives aggregate absolute deviation from the bin baselines d·length at most O(d[EN+QM]), and each occupied bin has O(dℓ) points. For every fixed bin in any one of the three roles, at most O(Q(1+w/ℓ)) pairs of other bins can complete the stripe; one bin is freely chosen and the remaining bin is then restricted to a window of length O(w+ℓ). Upper and lower staircase sums differ from the exact count only in rectangles intersecting one of the two band boundaries.

Replacing each product of three occupancies by its baseline product, telescoping one factor at a time, costs
```
O(d² ℓ² Q(1+w/ℓ)) · O(d[EN+QM]).
```
Relative to d³W²w this is O((1+ℓ/w)(EN+QM)/W)=o(1). To compare the baseline rectangles to the continuum slab, changing either boundary by O(ℓ+1) changes volume by O(W²(ℓ+1)) (fix the two outer roles and vary the middle one). Thus baseline error is also o(d³W²w). For fixed outer coordinates x,z∈[0,W], the valid middle y has length w/2 except where x+z is within O(w) of 0 or 2W. The clipped outer area is O(w²); this gives volume (1/2+o(1))W²w. This does not require relative equidistribution of individual bins.

## Matching and deletion

In local slot coordinates use [0,W−s) in the first two intervals and [s,W) in the third, with s=floor(3w/2). Cut the first two into identical bins of length between ℓ/2 and ℓ (up to integer rounding; the division can be made by slightly varying lengths); translate the same bins by s on the third. If x,y,z' lie in the same bin, then the defect for (x,y,z'+s) is s+x+z'−2y, within 2ℓ of s and hence in [w,2w). Match the minimum of the three occupied masses in each such bin. The same aggregate occupancy error on this new partition is o(dW), and the sum of the equal baselines is d(W−s)=(1−o(1))dW. The bins and the three strips occupy disjoint physical locations. For a band shifted the other way, shift the relevant strip in the opposite direction and crop all three to their common length W−o(W). The upper bound matches by deleting just one strip, with (1+o(1))dW points by the occupancy estimate.

This provides actual disjoint three-site witnesses in a band whose width can shrink to zero relative to the carrier, but whose absolute width still has to dominate M. It is therefore a positive complement to the pair proxy and a precise limit on what coarse occupancy alone certifies. It does not settle either signed mean or the fixed-length asymptotic in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

Three archive lenses: [near-AP free-gap lemma](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312) keeps the literal integer offset; [component sum versus product](https://github.com/eliottcassidy2000/math/commit/91f1d3b30c79c6130dc722769592a8ee3c64ef7c) motivates using product only within an explicitly named block; [varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) similarly warn against identifying a projection with its control on an exact fiber.

# S4: the four corners hide nearly two bits, and the ambiguity grows at every radius

[Archived S4](https://github.com/eliottcassidy2000/math/commit/6f47eb8d94ffd51ec05d7616b480d8254f45b018) explicitly notes that its first ring codec chooses the best predictor for each pixel without transmitting the choice, then decodes with the average predictor; v2 removes that strategy. Here is an exact inverse-fiber analysis of the original strategy A, not a proposed compression-performance claim. The whole previous ring is known before any site of the next ring, and sites of the new ring are not added to known until the entire ring has been processed.

## The first ring is a product of four two-center circle maps

On a 3x3 image, let the middle pixel be c in {0,...,255}. The first ring's four cardinal sites all have prediction c under the average, weighted average, and median-cardinal predictors: they see the center as their only known neighbor. At the four diagonal corner sites the average and weighted predictors still return c. The median-cardinal predictor, however, sees NO known cardinal neighbors, so falls back to 128. This is a literal physical distinction, not a metric approximation.

For analysis replace 256 by q divisible by 4 and 128 by q/2, with exactly the same integer nearest-residue rule. The source compares absolute signed residuals on the q-cycle, ties first in the list. A diagonal pixel x therefore emits either a=(x-c) mod q or b=(x-q/2) mod q, whichever has smaller circular absolute value; ties use a. Set d=|c-q/2| in [0,q/2]. The exact number of **double output fibers** of this corner map is
```
D(c)=d - 1[c=0].
```
All other nonempty fibers are singletons (q-2D of them).

Proof. If the centers coincide, all fibers are singleton. Otherwise orient the short arc of length d between them. For a nonzero signed residual of absolute size t<d/2, both centers own their corresponding input, since both arcs have length >=d. This yields two double fibers for each positive integer t<d/2, as well as the zero residual. For t>d/2 at most one of the two candidate inputs is owned, because one of them points along the short arc. At t=d/2 integer and d<q/2, the two directions along the short arc form the same midpoint, which belongs to the first center. Exactly one signed residual then has two owned inputs, the other one has at most one. Thus D=d whether d is even or odd. At d=q/2 (only c=0), both arcs have the same even length and both midpoints go to the first center; the two signed boundary residuals each have just one input. So D=d-1. There are no larger fibers because only two different predictors occur.

Condition on the center c. Its residual fixes c. All four cardinal residuals independently determine their pixels. Each corner has the identical two-center map and no same-ring dependency. Hence the entire 3x3 adaptive residual register has a product fiber, with size 2^j when exactly j of its four corner outputs are doubles. In particular, the all-zero outer residual has 16 independent inputs for every c != q/2, and one for c=q/2. The actual source decoder reads only c at all corners, therefore returns only one of these 16 images. This is an explicit loss of at least four binary choices in the worst case, even with all residuals and the scheme tag present.

## Exact uniform-source entropy

With independent uniform pixel values, conditional on c, the entropy of one corner after the residual is 2D(c)/q bits, since the double fibers have two equally likely points. There are four independent corners, so conditional loss is 8D(c)/q. Averaging over the uniform center gives
```
H(input | full strategy-A residual register) = 8(q^2/4-1)/q^2
                                          = 2 - 8/q^2 bits.
```
Here sum_c d=q^2/4 and one antipodal midpoint deficit subtracts 1. In the byte case the answer is 2-1/8192≈1.9998779296875 bits. The lost branch can be recorded using exactly one bit for each double corner fiber after the center is decoded, zero for every singleton; the expected side budget attains the displayed entropy exactly for a uniform 3x3 image. There is no need to transmit a three-valued predictor label at each site.

This improves [the previous weighted-fiber formula](https://github.com/eliottcassidy2000/each-problem/commit/4e9d0b2912ca6d8342da1e478804e4b46222f092) from abstract fibers to the actual nearest-predictor circle partition. Arbitrary source weights still require conditioning on the full joint fiber, not assuming independent corners.

## Arbitrary radius: at least (R+1)^4 identical residual images

For a square of side 2R+1 with middle value c!=128, fix residual zero everywhere except the center residual c-128 mod 256. For each named diagonal ray choose a first reset radius from 1,...,R, or never reset. At a new corner, the only known 8-neighbor from earlier rings is the previous corner of its ray; no cardinal neighbor is known, so average predicts that previous corner and median-cardinal predicts 128. Set pixel equal to its previous corner before its designated reset, and 128 at and after that reset. Every such choice is an available prediction and emits zero residual (tie choice irrelevant because the numerical residual is zero). At every other site set the pixel equal to the source average predictor, also emitting zero residual. This defines an image by induction on whole rings; a ray's reset is unaffected by any noncorner choice or other ray. Distinct reset tuples differ at a named pixel. Thus at least (R+1)^4 distinct actual images have identical labeled residuals. Any fixed-length zero-error side register for this fiber needs at least ceil(4 log2(R+1)) bits. This is a constructive lower bound, not a complete count of the larger fibers.

This is exactly the first-hit rather than final-state distinction: all rays that reset have the same terminal value 128, but their first reset radii remain independent. For clipped rectangles the argument applies through the last complete Chebyshev ring; the rest may be continued using the average predictor.

## Replay

Exhausted all 87,376 (q,c,x) cases for q=4,8,16,32,64,128,256, verifying the maximum fiber size two, D(c) formula, and sum_c D=q^2/4-1:
```python
from collections import Counter
for q in (4,8,16,32,64,128,256):
    total=0
    for c in range(q):
        H=Counter()
        for x in range(q):
            a,b=(x-c)%q,(x-q//2)%q
            H[a if min(a,q-a)<=min(b,q-b) else b]+=1
        D=sum(v==2 for v in H.values())
        assert max(H.values())<=2
        assert D==abs(c-q//2)-int(c==0)
        total+=D
    assert total==q*q//4-1
```

Archive lenses:
- [S232 antipodal summand shells versus multiplicand clocks](https://github.com/eliottcassidy2000/math/commit/d0a6b055b53c3caf984490f335d41bbbb6017b32): the short and long arcs have different roles; keep the actual occupied shell rather than circular distance alone.
- [S571 free case versus the multiple-of-n hard case](https://github.com/eliottcassidy2000/math/commit/2456d9dc099a8fc2c8296575f292cb3bcdfc12dc): split the regular sites with forced reads from the marked corners with choices, instead of charging all sites equally.
- [S20 equivariant trace and fixed-point defect](https://github.com/eliottcassidy2000/math/commit/4660de9fd914a12fcbe364bac175c671637eb5c3): the antipodal exceptional pair of midpoint bonds is exactly why the generic short-arc formula needs a correction.
- [Fixed-short ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md): a fixed low-dimensional interface is insufficient unless the independent named response multiplicities are retained.

The archived v2 correctly removes adaptive strategy A; these are exact information-theoretic statements about its v1 register, not a claim of PNG dominance, global arithmetic convergence, or a new entropy code for real images.

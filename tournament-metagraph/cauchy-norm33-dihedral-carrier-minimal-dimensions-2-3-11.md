# Norm-33 CRT reflections have sharp linear/projective dimensions at 2,3,11

**Proved.** On a five-tournament norm circle (33 positions), rotation and the second-norm reflection generate the dihedral group D66: R:j→j+1, S:j→−j, so R has order 33 and SRS=R^−1. We classify minimum faithful cyclic and dihedral carrier dimensions over F2,F3,F11; this is a representation-size result, not an oracle query-count bound or a claim about the H labels being invariant under this action.

| base field | min dimension for order 33 | min dimension for D66 |
|---|---:|---:|
| F2 | 10 | 10 |
| F3 | 7 | 12 |
| F11 | 4 | 4 |

The same minima apply to projective representations. For these three fields gcd(33,q−1)=1, so any lift of a projective order-33 matrix can be scaled to order exactly 33: its 33rd power is a scalar, and the 33rd-power map on the scalar group is invertible. If a projective reflection conjugates it to the inverse, the potential scalar in that equality must have 33rd power 1, hence is 1. Thus the linear lower bounds suffice projectively, while our explicit linear constructions also remain faithful projectively (R powers scalar only at identity, and S is not in their cyclic group even projectively).

## Prime 2: the literal ten-bit norm universe

An element of order 33 requires an order-11 eigenvalue or eigenvalue ratio, but ord_11(2)=10. More formally an order-33 lift is semisimple and its order-11 part has an irreducible factor of degree 10. So the dimension is at least 10. In F1024 multiplication by a primitive norm-one element theta of order 33 has that order. F2-linear z→z^32 fixes the base F32 and sends theta to its inverse, giving the full dihedral action on ten binary coordinates. This is exactly the norm-circle model already used in the [32-square arc chart](https://github.com/eliottcassidy2000/each-problem/commit/d79ed153a63781466829fd1a4003ad244edcaedb).

## Prime 3: the irreducible eleven-carrier cannot reflect itself

The prime-to-characteristic part of R has order 11; ord_11(3)=5. A primitive eigenvalue has a 5-dimensional irreducible block. With dimension <10 that block occurs at most once; its centralizer on the block is F243*, which has no nontrivial 3-part. A commuting order-3 unipotent must therefore occupy at least two further dimensions. This gives cyclic lower bound 7, attained by the direct sum of multiplication by alpha of order 11 on F243 and a 2×2 unipotent Jordan block on F3².

For a reflection, alpha and alpha^−1 must have the same spectral multiplicities. Inversion is not a power of 3 on order-11 eigenvalues, since ord_11(3)=5 is odd. Thus both reciprocal 5-dimensional blocks must occur. At dimension 10 or 11 each occurs once, so neither can support the commuting order-3 part, and fewer than two extra dimensions remain. Minimum is 12. Construct rotation on F243² by (x,y)→(alpha x,alpha^−1 y), reflection by swapping x,y. Adjoin a 2-dimensional unipotent J=[[1,1],[0,1]] and reflection diag(−1,1), which conjugates J to J^−1. This realizes D66 exactly.

## Prime 11: the signed three-cycle is nonsplit

The order-3 part requires an irreducible 2-dimensional block because ord_3(11)=2. If dimension <4, its multiplicity is one, so the field centralizer has no order-11 unipotent; the remaining at most one dimension cannot supply it either. Hence both cyclic and dihedral carriers require dimension 4. The direct sum of multiplication by a primitive cubic root on F121, plus the 2×2 unipotent Jordan block on F11², gives order 33. Frobenius conjugation on the cubic root block and diag(−1,1) on the Jordan block invert both; the dihedral dimension is also 4.

In the archive, the [signed triple](https://github.com/eliottcassidy2000/math/commit/ce6cfe4a920865e38f8272cf8ec9b9ef89dc9578) (−1,−7,5) is rotated projectively by U=[[1,−13],[1,3]]: U/4 has determinant 1, trace 1 and cube −I. Thus −U/4 can be the actual first 2-dimensional order-3 block over F11. Its characteristic discriminant −3 is nonsquare modulo 11. The second block has affine coordinate j mod11 and is literally translation j→j+1. Choose any nonzero vector v in the cubic-root block. The marked projective points
    [(-U/4)^i v : j : 1],    i mod3, j mod11
are all 33 distinct, since the last coordinate fixes the projective scale and the first block rotates freely. The same matrix action advances i and j simultaneously. A reflection on the first block can be chosen fixing v (in the field chart, z→(v/v^11) z^11), and t→−t on the affine coordinate gives the physical reflection. This is an exact signed-triple × mod-11 address realization, with the 33 sites explicitly named.

## The 21 comparison and golden/level-11 split

Over F7 the analogue C21=C3×C7 has minimum projective dimension 3. PGL2(F7) has only unipotent order 7 or semisimple orders dividing 6 or 8 (diagonalize over F7 or F49), so it contains no order 21. The order-7 Jordan block and a one-dimensional primitive cube-root scalar 2 give an order-21 matrix in dimension 3 with projective order 21: the Jordan block is scalar only when its exponent is divisible by 7, and then its scalar is 1, forcing the 2^k mark to equal 1 too. In contrast over F11 the cubic-root block does not split, and the 33 carrier needs the hidden fourth coordinate.

The [level-11 newform's dyadic companion](https://github.com/eliottcassidy2000/math/commit/46995d14fd6aace8570b1251f1d12c44829a9ba6) is N=[[-2,-2],[1,0]] (a_2=−2); N^4=−4I and its lower positive powers are nonscalar modulo 11. This is projective order 4 of a nonsplit torus (discriminant −4 nonsquare mod11). The golden companion F=[[1,1],[1,0]] splits mod11 with eigenvalues 4 and 8, ratio 2 of order 10; F² has projective order 5. The signed triple gives order 3 on the nonsplit side. Neither split nor nonsplit torus contains the 11-translation: PGL2(F11) semisimple orders divide 10 or 12 and unipotents have order 11. Thus matching the golden or level-11 trace does not give a 33-point cyclic carrier, and a two-coordinate projective solution is impossible.

Three historical source lenses: [signed golden-quintic/projective triple bridge](https://github.com/eliottcassidy2000/math/commit/ce6cfe4a920865e38f8272cf8ec9b9ef89dc9578); [2,3,11 Catalan quartet reduction](https://github.com/eliottcassidy2000/math/commit/e9481a89c7ae0474e18f2a578f5df784be1d9032), distinguishing named split/nonsplit/bad reductions; [level-11 crystalline golden obstruction](https://github.com/eliottcassidy2000/math/commit/46995d14fd6aace8570b1251f1d12c44829a9ba6), separating actual marked line from trace. The norm-circle transport lower bound observes H colors on this marked carrier; its 3×11 pairing cannot be made a single projective two-coordinate clock merely because those separate phase data are available. No quantitative improvement on the H-only average read bound is inferred.

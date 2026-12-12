# Dyadic doubled rails: the first deep defect is exactly order three

This complements the [fresh-prime sector construction](https://github.com/eliottcassidy2000/math/commit/4c4ad631657bba8da56d7e0432606f5e5191e306) at the prime it must invert. Let g≥3 and b≥3 both be odd, and let k be a unit modulo 2g. Consider the graph with rails Z/(2g), Z/(gb), with cross edges joining equal residues mod g and the k-offset cycle on the first rail. Mark F as simultaneous translation by one. The 2-primary cycle discriminant, as a Z_2[F]-module, is independent of k and is the direct sum of:

1. The kernel of the natural reduction map F_2[Z/(gb)] → F_2[Z/g], i.e. the sum-zero variations within each fiber of the second rail.
2. The nonconstant sectors of Z_2[Z/g], one per irreducible unramified factor. In every such sector take the quotient by 2, except on the order-three factor (present if 3|g), where the quotient is by 2^(1+v_2(b+1)). F acts by the corresponding root of unity. The trivial sector contributes no torsion.

In particular the deep order-three block has rank two over Z/2^(1+v_2(b+1)). All other blocks have exponent two. This is a module classification, not a classification of the quadratic pairing on the discriminant.

## Proof

Use the critical group identification with the integral cycle discriminant. Do not eliminate the degree-two vertices by dividing by 2. Instead, split each residue fiber of the second rail as the constant vector plus its sum-zero complement. This is integral because its size b is a 2-adic unit, and the splitting is F-equivariant. The Laplacian acts by 2 on the complement, and cross incidence kills it, giving (1).

On the remaining module the two first-rail ports over a residue and the constant vector of the second rail over the same residue form a three-coordinate block. Since g is odd, write the first-rail clock as the product of a g-clock and a two-clock. On a sector of the first clock with generator u satisfying u^g=1, F on the two first-rail coordinates is u times the swap, while on the last coordinate F is u. Write s=u^k+u^(−k). The Laplacian with first-rail coordinates a,a′ and second-rail fiber value z has matrix
```
        [ b+2  −s   −b ]
        [ −s   b+2  −b ]
        [ −1   −1    2 ]
```
over the unramified sector ring. Its upper-right/lower-left 2×2 minor formed by rows 1,3 and columns 1,3 has determinant b+4, a unit. So two Smith factors are units. The last factor is the determinant 2(2−s)(b+2+s). At u=1 this determinant is zero and only a free quotient remains. At every other sector 2−s is a unit (in characteristic two, u^k+u^−k vanishes only when u=1). The multiplier b+2+s is a unit unless the reduction of u^k has order three: the condition is s≡1, equivalent to the two roots of X²+X+1. On that sector s=−1 exactly, so the multiplier is b+1.

To identify the action on the last quotient, note that the class of the last basis vector is a generator: the first two columns on the first two rows have determinant (b+2)²−s², a unit when s≡0, and in the remaining case the class of either first-rail basis vector generates modulo 2. More uniformly, the difference F−u acts by u times the first-rail swap minus the identity, and its image vanishes in the cokernel: the difference between the first two Laplacian columns gives (b+2+s)(e_1−e_2)=0, while the third column gives b(e_1+e_2)=2e_3. For nontrivial sectors one may invert 2−s, and adding the first two columns yields (b+2−s)(e_1+e_2)=2e_3. Subtract the equalities to get (2−s)(e_1+e_2)=0, hence e_1+e_2=0 and 2e_3=0. The first column now gives (b+2+s)e_1=e_3. It follows that 2(b+2+s)e_1=0; the swap therefore acts by −1 on this cyclic quotient, not +1 in general. Thus the action on each nontrivial cyclic factor in (2) is **−u** (equivalent to u on the exponent-two factors), including the order-three-origin block where it has order six at depths greater than one. This sign is the dyadic part of the retained marking.

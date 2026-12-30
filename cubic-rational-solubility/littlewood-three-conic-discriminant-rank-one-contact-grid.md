# The three-conic discriminant gives a physical 3×3 rank-one contact grid

2026-12-30. This is a further geometric interface conditional on [the transitive three-conic classification and invertible projections](https://github.com/eliottcassidy2000/each-problem/commit/1022a48f6b964e8b2166349e606efeaede968ca5). It neither eliminates the remaining conic pattern nor gives an E-point by itself. The proof concerns actual conics and actual projected nodes, not a formal pair-spectrum analogy.

Keep the actual marked norm-trace chart and suppose the sextic is
    D=c²+4q1q2q3 = B p1p2p3,
with p_i three smooth pairwise transverse conics, all twelve projected nodes the twelve distinct intersections of the p_i, each invertible (c q1 q2 q3≠0). All D singularities are those twelve intersections, by the delta budget equality. The p_i and q_i are two triples of actual conjugate conics, over the same cubic étale field as proved in the classification.

## 1. Every cross-contact divisor is even

The q_i are distinct. If all were proportional, q_i=c=0 has some geometric point (Bézout, c≠0); there D and dD both vanish, contradicting that every D singular point is invertible. Equality partition of the conjugate triple excludes the case exactly two coincide. Likewise no p_i equals a q_j: then q_j divides D and c², hence c, and conjugation would force all three distinct conics to divide a cubic.

At any point of p_i∩q_j we have c=0. No second q_k vanishes there, since c=q_j=q_k=0 would force dD=0 and give a boundary singularity of D, forbidden. No second p_k vanishes there either, since the p-p intersections are precisely the invertible nodes. On the smooth conic q_j the restricted sextic is c², so every zero has even order. At any p_i∩q_j only the p_i factor of the sextic vanishes, giving even intersection multiplicity of p_i and q_j. Thus each cross-pair of these smooth distinct conics has either two tangencies of order two or a single contact of order four (total intersection number four). In particular the three cross-contact supports on each p_i are disjoint.

Equivalently, the divisor of the restricted quadratic q_j on the smooth p_i is twice an effective divisor of degree two. Over an algebraic closure a smooth conic is P¹, and O_{p_i}(1) has degree two, so this divisor is cut out by a linear form ℓ_ij. Then q_j|p_i is a nonzero scalar multiple of ℓ_ij². Lifting the degree-two equality to the plane gives
    q_j − b_ij p_i = a_ij ℓ_ij²
with a_ij,b_ij both nonzero (otherwise the smooth q_j would be a double line or equal to p_i). The parameter b_ij is unique: two choices would express a nonzero multiple of the rank-three matrix p_i as a difference of two rank-one matrices. It therefore descends to the joint coefficient field of p_i,q_j. The rank-one matrix itself is defined there; its projective covector ℓ_ij consequently descends as an actual line. The scalar can be recovered by normalization of any nonzero coefficient. This gives a finite linear-algebra rank-one chart, irrespective of whether the conic has a point over that joint field.

## 2. The named three-to-three pairing register

Fix distinct p_i,p_k. For every q_j, compare the two rank-one relations:
    b_ij p_i − b_kj p_k
       = a_kj ℓ_kj² − a_ij ℓ_ij².
This is a singular member of the pencil spanned by p_i,p_k. The four geometric points of p_i∩p_k are distinct and no three collinear. Their conic pencil has exactly three singular members, each rank two: the unions of the two lines joining the three possible pairings of the four points. (These are three distinct members, and singularity of a 3×3 symmetric pencil is a cubic determinant which is not identically zero because p_i is smooth.) Thus each q_j supplies one exact pairing of four named projected parent nodes. The map from the three q labels to the three pairings is equivariant under the relevant stabilizer. **It need not yet be assumed injective.**

Equivalently, simultaneously diagonalize the two smooth transverse conic matrices over the closure: p_i⁻¹p_k has three distinct eigenvalues from the three simple pencil roots and is self-adjoint for p_i. The selected rank-two combination has kernel one of its three diagonal axes. Its rank-one difference has image the two-dimensional complementary covector plane, so both rank-one summands live in that plane. In that frame q_j is block diagonal along the selected missing axis. This is a physical common-axis mark that can be compared across all three p-p pencils rather than inferred from aggregate traces.

## 3. Why the repeated-line trace-zero trick does not automatically extend

On a fixed p_i, the above three q_j restrict to a_j l_j². The discriminant identity gives c|p_i=C l1 l2 l3, with C²+4a1a2a3=0, because all restrictions are nonzero and the conic is integral. The previous repeated-line argument relied on the three linear forms l_j having a linear relation (two base coefficients). On a plane conic, H⁰(O(1)) has dimension three and these forms may be independent. There is then no automatic trace-zero relation.

For independent l_j, consider just the simple diagonal graph candidate x_j=v_j l_j, with scalar v_j. On p_i, the restricted cubic is
    a1 v1 l1³ + a2 v2 l2³ + a3 v3 l3³
       +(v1v2v3+C) l1l2l3.
If all v_j are nonzero this is a Hesse cubic in the three independent l coordinates. After scaling by cube roots, it is x³+y³+z³−3λ xyz. It is smooth unless λ³=1 (the gradient equations force nonzero x,y,z and 1=λ³), in which case it is the product of three lines by the familiar cubic identity. Neither case contains the smooth conic p_i. If exactly one v_j is zero, the polynomial in the missing variable is linear with coefficient C l_k l_l and constant sum of two nonzero cubes. Those two coefficients are coprime in the other two variables, so it is irreducible (primitive linear polynomial). If exactly two v_j vanish, the polynomial has a conic factor of the special type A l_j²+C l_k l_l; it contains p_i only if p_i is exactly that conic. If all vanish it is three lines. This is an obstruction only to that restricted diagonal graph ansatz, not to arbitrary graphs or to the existence of points on the fourfold.

If instead the three l_j have a relation with all coefficients nonzero, one may use the split trace-zero identity as in the line theorem to make a linear graph over the field of the conic, provided the coefficients descend to that field as an invertible element of its cubic étale algebra. That field is cubic over E, not automatically E itself, so the resulting conic/line is not the degree-five descent the user seeks. Do not substitute a geometric square root choice for an actual descent.

The remaining target is the compatibility across the three pairing registers and the physical rank-one relations. The nine pairwise even divisors and the shared-field quadratic identity are much stronger than one marked determinant-chart spectrum, but no global point selection theorem is established.

Archive crosswalk: [three-conic contact triangle rank gate](https://github.com/eliottcassidy2000/each-problem/blob/main/cubic-rational-solubility/three-conic-contact-triangle-covector-rank-gate-20261230.md) concerns a different conic-contact atlas; [the actual physical cyclic matching](https://github.com/eliottcassidy2000/each-problem/blob/main/cubic-rational-solubility/nemenyi-same-field-diagonal-cyclic-matching-line-gate-20261230.md) warns against forgetting the named pair map; [the repeated line trace-zero decoder](https://github.com/eliottcassidy2000/each-problem/commit/f4297034dbe24977b0311f6b620ebbde57a40663) illustrates exactly why two base dimensions mattered. No unrestricted primitive-recursive cubic decision follows.

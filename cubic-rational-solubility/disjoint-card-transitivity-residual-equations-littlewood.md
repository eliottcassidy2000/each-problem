# Disjoint-card polar registers and four explicit residual equations for transitivity

This adds a finite algebraic exceptional-locus gate beyond the Zariski-open exclusion in [the intrinsic-card theorem](https://github.com/eliottcassidy2000/each-problem/commit/bc24a889838169f5e402c959c989e0f8257e94a1) and [direct contact hyperplane construction](https://github.com/eliottcassidy2000/each-problem/commit/bcb92e29558a0de0e99a81775f15777f622ec7e0). The functions below are explicit although deliberately large. Their vanishing is necessary for a transitive rational form on the stated chart, not sufficient and not a claim of global exclusion.

## 1. The four-point commutation register uses only seven named nodes

Let T be a symmetric trilinear polarization of the cubic F. Let A1,A2,A3 be the three candidate marked nodes with μ=T(A1,A2,A3)≠0. Put d_i(X)=T(A_j,A_k,X)/μ and πX=X−Σd_i(X)A_i, with {i,j,k}={1,2,3}. As before W=ker(d1,d2,d3) is the canonical three-dimensional base plane and Q_i(y)=T(A_i,y,y) on W.

For any other singular node B, T(A_i,B,B)=0 and T(A_i,A_i,X)=0. Expanding the projection gives the **exact identity**
```
Q_i(πB)=−2 μ d_j(B)d_k(B)
       =−(2/μ) T(A_i,A_j,B) T(A_i,A_k,B).
```
Only the two distinct other indices contribute: the linear cross term is −4 μ d_jd_k, and the quadratic cross term is +2 μ d_jd_k.

Suppose B0,B1,B2,B3 are the four nodes whose projections are the distinct transverse intersections of a simple pencil of two nonsingular plane conics P_j,P_k. Each three projected points are independent. In the canonical complement W their unique linear relation has coefficients, up to a common nonzero scalar,
```
c_t=(-1)^t det[A1,A2,A3,B0,...,omit B_t,...,B3].
```
This follows by projecting the last four columns (or rows) along span(A1,A2,A3); the common determinant factor is the choice of frame for W. The signed minors are nonzero.

Jointly diagonalize the simple pencil over the algebraic closure. Its four common points have representatives (±r1,±r2,±r3) with fixed product of signs, all r_i nonzero; their sum is zero. By uniqueness of the relation, the four c_t πB_t are these representatives up to a common scalar. For a symmetric quadratic Q, their evaluations are equal precisely when its three cross coefficients vanish: the three nonconstant Walsh characters on the four-point sign frame are independent in characteristic zero. This is exactly simultaneous diagonalization with the simple P pencil, equivalently [P_j⁻¹P_k,P_j⁻¹Q]=0. Applying the identity above proves that the commutation with Q_i holds precisely when the four numbers
```
V_t(A,B,i) = det[A1,A2,A3,B_others]²
              · T(A_i,A_j,B_t) · T(A_i,A_k,B_t)
```
are equal.

This register is relative to arbitrary nonzero vector representatives, but equality is projectively intrinsic: rescaling A_l and B_s multiplies every V_t by the same nonzero product of representative scalars, and a change of ambient basis multiplies the four determinants by a common determinant. Rescaling F likewise multiplies the two polar factors uniformly. We will only use the homogeneous **equality**, never assert numerical invariance of a later Fermat indicator. No conic reconstruction or invertible 3×3 pencil matrices are needed to compute the register once the seven nodes are named.

## 2. Regularity forces at least four disjoint qualifying cards

Take an actual exactly-two card with original three-node set A0. Its geometric Galois orbit in any rational form is a 3-uniform hypergraph on the fifteen nodes, invariant under Galois regardless of whether the original chart descends. Every card in this orbit has the same physical incidence structure: three hyperplanes through eight nodes, complement the mark, their three pair intersections four nodes each, and the simple commuting pencil at its mark. This follows by applying the same field automorphism to its exact equations. If the rational form has transitive node action, every vertex has a common positive hypergraph degree d. Counting incidences gives M=5d cards. At most 3d−2 of these cards meet A0, because the total degree on its three vertices is 3d, while A0 itself contributes three to that total. Hence at least 2d+2≥4 cards are disjoint from A0. This uses no additional assumption about a canonical five-triple partition or pairwise linearity of the hypergraph.

## 3. A specified finite polynomial obstruction in a fixed affine gauge

Label the fifteen node representatives with the three original axes named and twelve outside nodes. For every unordered set A of three of the outside nodes (220 choices), partition its twelve complementary nodes into three unordered four-sets B1,B2,B3 (5775 choices). Define H_i=B_j∪B_k (an eight-node set, not yet assumed coplanar in a hyperplane).

For an eight-node set H define a polynomial
```
R_H=1−∏_{six-subsets L of H}(1−det(L)^192).
```
If it is contained in a hyperplane then R_H=0 exactly, because all 6×6 minors vanish. For each mark index i and four-block B define
```
C_{A,B,i}=1−∏_{t<u}(1−(V_t(A,B,i)−V_u(A,B,i))^192).
```
If the corresponding Q_i commutes with the P-pair represented by B (under the simple sign-frame guard of section 1), then C=0 exactly. These are polynomial expressions in the vector representatives and the coefficients of T. The exponent 192 is even so the signs of determinant row permutations and the ordering of differences do not matter.

Put
```
J_{A,partition}
 =1−[∏_{i=1}^3(1−R_Hi)]·[1−∏_{B∈partition,i=1..3} C_{A,B,i}],
F_A=∏_{all 5775 partitions} J_{A,partition}.
```
Any qualifying conjugate card with mark A gives exactly one such partition of its complement into the three genuine pair-intersection four-sets, possibly more if other incidence descriptions exist. All three rank witnesses vanish, and at least one of the nine commutation witnesses vanishes (exactly-two supplies three). Thus its J=0 and F_A=0. Other factors can vanish for unrelated reasons; that does not weaken this necessary implication.

By section 2 at least four distinct F_A must vanish for a transitive form. Hence the following **four specified symmetric equations** are necessary:
```
Φ_220=e_220((F_A)_A)=0,
Φ_219=e_219((F_A)_A)=0,
Φ_218=e_218((F_A)_A)=0,
Φ_217=e_217((F_A)_A)=0.
```
Equivalently the polynomial ∏_A(t+F_A) has a root at zero of multiplicity at least four. This equivalence holds over any field for the actual F_A values, including zero and repeated F_A values.

These polynomials are huge but finite, and require only determinants, evaluations of the given cubic polar, and products. Their **numerical values are gauge dependent**, deliberately so; the necessary vanishing implication holds in every choice of nonzero representatives, by the homogeneous rank and register equalities. We next fix a concrete gauge to make them parameter functions.

## 4. Rational functions of the four squared parameters

In the earlier normalized parameter family, let A=a²,C0=c², and b2=b²,d2=d² be the rational functions of (B,C,A,C0) from that construction. Replace old plane coordinates by (X/a,dY/(bc),Z/b). Then P1=αX²+βY²+γZ² with α=1/A, β=d2/(b2 C0), γ=1/b2; P2=αX²+BβY²+CγZ². The updates are
```
Q1−P1=(d2/b2)(Y+Z)²,
Q2−P1=(X+Z)²,
Q3−P1=(B/C−1)βY²,
P3=Q2−[K/(A b2 C0)](−b2 C0 X−A d2 Y+A C0 Z)².
```
Thus all six conics lie over K0=Q(B,C,A,C0). The normalized c0 and Δ are rational over K0 by the unique half-line gluing theorem: each half-line rational direction can be multiplied by a scalar square root, which cancels in the ratio of product to determinant, and the determinant squared is rational. In this gauge Δ=(d2/b2)²(B/C−1)/C0. The constructed F=−4Δ x1x2x3+ΣxiQi+c0 therefore lies over K0.

Fix the standard coordinate vectors for the three axes and choose the other twelve node representatives by Z=1. This normalization holds on a nonempty open of the parameter scheme, including the explicit split sample. It is used only there; the complement is an additional exceptional chart locus, not discarded globally. Restrict also to the earlier open guards giving exactly fifteen ordinary nodes and the actual three eight-node hyperplanes from the conic-ratio construction. On this open the outside node scheme consists of the three length-four transverse projected conic intersection schemes, lifted by the explicit critical x_i formulas, and is finite étale. Thus the polynomials of section 3 become regular functions on the finite étale labeling cover after localizing the displayed coefficients. Their total symmetric expressions Φ are invariant under permutations of the twelve normalized outside node labels: the set of disjoint marks, partitions, minor witnesses, four-register difference pairs and mark indices are all transported bijectively. They descend to rational functions on the base (or use Galois invariance in the finite splitting field over K0). The numerators after clearing denominators give explicit algebraic equations in (B,C,A,C0), computable by finite field extensions/symmetric elimination on the three degree-four point schemes. No symmetry under arbitrary projective node scalings is needed for this descent; the scales were fixed by the affine gauge. The proof of the necessary vanishing applies to any descended Q-form of the geometric member, even if none of its given coordinates descend.

## 5. The equations are genuinely nontrivial

Evaluate at the split sample B=2,C=3,A=1,C0=4, using p=193. Its rationalized gauge gives the same sample conic coefficients as before and the cubic differs by simultaneous x-coordinate sign change and overall sign; these do not affect the test of a witness being zero mod193. All fifteen nodes have distinct split reductions, the twelve outside lifts in this gauge have Z=1, and their tangent/intersection guards hold as previously proved.

Over F_193, a witness w contributes 1−w^192 equal to 1 if w=0 and 0 otherwise. Thus R_H=1 for every invalid rank-six eight-subset, and C=1 whenever a register has unequal values. Any partition having an invalid H gives J=1 immediately, irrespective of its register. The [pinned finite-field replay](https://github.com/eliottcassidy2000/each-problem/blob/a29bdec18b18ab318fab4a742dbe90b581f6411d/cubic-rational-solubility/disjoint-card-polar-register-littlewood.js) enumerates all rank-five eight-node hyperplanes and their incidence triples at 193. Exactly sixteen of the thirty-five complement cards are disjoint from the original axes. For each of these sixteen, **all nine** of its four-value registers have exactly two distinct values, so every C=1; their J is again 1. There is no rank-valid partition left untested: the maximal eight-subset occupancy of a rank-five plane is eight, and the maximal rank-four occupancy is four, so an eight-node rank≤5 set is exactly one of the enumerated hyperplanes; each of the three H's determines its complement pair block uniquely. Their union/triple-intersection incidences are exactly the partition incidence conditions by construction.

It follows without explicitly looping over the roughly 1.27 million rank-invalid partitions that every F_A≡1 mod193, so Φ_220≡1 mod193. In particular Φ_220 is nonzero in the rational parameter field, and the four necessary simultaneous equations define a proper residual locus on this normalization open. The proof does not exclude solutions on that locus and supplies no unconditional rational point there. It provides explicit finite equations for the next symbolic-elimination step, not merely the existence of an unspecified proper closed subset.

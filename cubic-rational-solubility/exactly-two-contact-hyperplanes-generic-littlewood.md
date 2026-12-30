# The three eight-node hyperplanes arise directly from the exactly-two grid

This removes the physical-chart-existence qualification from the generic arithmetic exclusion in [the intrinsic commutation-card theorem](https://github.com/eliottcassidy2000/each-problem/commit/bc24a889838169f5e402c959c989e0f8257e94a1). It does not assert that every generic member has a full symmetric determinant presentation; the intrinsic test needs only the three contact hyperplanes.

## 1. An elementary conic-section mechanism

Take the irreducible four-parameter exactly-two norm-cubic family of [the previous construction](https://github.com/eliottcassidy2000/each-problem/commit/d542d7403fe7cad74a83ee539ccb8c077ac080d0):
```
F = −4Δ x1x2x3+ΣxiQi+c0,
c0²−Q1Q2Q3/Δ=α P1P2P3.
```
The three P conics are smooth and transverse, no triple point, with all Q_i nonzero at their intersections; all are open guards already established in that note. Work over the geometric parameter field. For a given P_i, its three half-lines ℓ_1,ℓ_2,ℓ_3 satisfy Q_j|P_i=ℓ_j², and c0|P_i is their nonzero scalar product. Suppose they cut six distinct points on P_i. Suppose moreover that for each ℓ_j=0, the ratio
```
(P_k P_l)/(Q_r Q_s),   {i,k,l}={1,2,3}, {j,r,s}={1,2,3},
```
is constant at its two zeros on P_i (the denominator is nonzero there because the six zeros are distinct).

Then there is a nonzero linear form h(x,y)=Σh_xj x_j+h_base(y) vanishing on all eight lifted nodes above P_i∩(P_k∪P_l). Indeed choose the scalar h_xj so that the quartic section −h_xj Q_rQ_s/(2Δ) agrees with P_kP_l at the two zeros of ℓ_j. The other two terms in that sum vanish there. The residual
```
P_kP_l + Σ h_xj Q_rQ_s/(2Δ)
```
on P_i is a section of O_P_i(4), i.e. degree 8 on the smooth conic identified with P1. It vanishes at the six distinct zeros of c0|P_i. Division by c0|P_i therefore leaves a global section of O_P_i(1); every such section is restriction of an ambient linear form h_base, since the plane conic is embedded by the complete degree-two linear system. Thus
```
−Σ h_xj Q_rQ_s/(2Δ)+c0 h_base=P_kP_l on P_i.
```
On a lifted contact x_j=−c0/(2Q_j), all Q_j and c0 nonzero and c0²=Q1Q2Q3/Δ. Multiplying h by c0 gives exactly the left side, hence h=0. The linear form is not zero since P_kP_l is not identically zero on P_i. In fact each h_xj is nonzero because P_kP_l is nonzero at all half-line zeros (the given crossing guard Q_j≠0). This construction is independent of all choice of half-line signs.

## 2. All three ratio tests hold in the exactly-two normal form

Normalize the first two conics to P1=I,P2=diag(1,B,C), and write plane coordinates z=(X,Y,Z). The previously proved exactly-two normal form is
```
u=(a,0,b), v=(0,c,d), w=u×v,
P3=I+uu^t−Kww^t,
Q1=I+vv^t, Q2=I+uu^t, Q3=diag(1,B/C,1).
```
The parameters a,b,c,d are nonzero, B,C nonzero and distinct from 1 and each other; simple P3 implies U=u·u≠0. On P1 the half-lines, ignoring nonzero scalars, are
L1=v·z=cY+dZ, L2=u·z=aX+bZ, L3=Y,
and Q1=L1², Q2=L2², Q3=tY² with t=B/C−1≠0.

- On L1=0∩P1, Y=−dZ/c, so P2=(B−1)Y²+(C−1)Z² is a fixed multiple of Y². The isotropic-vector Gram determinant identity yields (w·z)²=−(v·v)(u·z)², since v·z=z·z=0. Hence P3=(1+K v·v)L2². The ratio P2P3/(Q2Q3) is constant.
- On L2=0∩P1, X=−bZ/a, so Y²=−(U/a²)Z², with U≠0. Again P2 is a fixed multiple of Y². The same Gram identity yields (w·z)²=−U(v·z)², hence P3=KU L1². The ratio P2P3/(Q1Q3) is constant.
- On L3=0∩P1, X²+Z²=0, so (−bX+aZ)²=−(aX+bZ)². Here w·z=c(−bX+aZ), hence P3=(1+Kc²)L2², while P2=(C−1)Z² and L1=dZ. The ratio P2P3/(Q1Q2) is constant.

This proves the hyperplane construction for P1. It applies verbatim to P2 and P3 by simultaneous relabeling of the matched triples and reapplying the necessary exactly-two normal form with the chosen conic first. This normalization is geometric: the proof uses simple reciprocal pencils, bijective missing axes, the matched commuting labels and nonzero entries, not arithmetic transitivity. In our family these guards hold on a nonempty open: the multiplier bank is [1,1,1];[1,1/B,1/C];[A0,1,D] with distinct pairwise ratios for both row and column pairs (checked at the sample), and the exact commutation pattern was verified in the family-construction note. Rescaling conics and the plane gauge changes the displayed ratios only by constant factors. Thus the constancy result descends back to the original parameter coordinates.

The six-distinct-half-line guard is also open and nonempty. At the split rational sample use residue 193 and any nonzero row of each rank-one matrix Q_j−a_ij P_i as a linear representative ℓ_j. For each P_i the three tangency tests ℓ_j^t adj(P_i)ℓ_j give respectively
```
[59,127,93], [179,182,84], [178,162,154]
```
and the three cross-point conic values P_i(ℓ_1×ℓ_2),P_i(ℓ_1×ℓ_3),P_i(ℓ_2×ℓ_3) give
```
[75,109,136], [74,101,42], [123,27,158].
```
All are nonzero, so none of the half-lines is tangent and no two share a point of the conic. The [matrix replay](https://github.com/eliottcassidy2000/each-problem/blob/20803823988d55aa04e066abd964e0a0ef520663/cubic-rational-solubility/exactly-two-halfline-guard-littlewood.js) uses the exact sample matrices and multiplier bank [1,1,1];[1,1/2,1/3];[−1/7,1,2/7] in the rational plane gauge.

## 3. Stronger generic conclusion

On the above open each P_i has a hyperplane containing its eight distinct lifted nodes, constructed directly from the grid. Intersect with the nonempty open where every hyperplane contains at most eight nodes and every rank-four vector subspace at most four: these finite subset rank conditions hold at the explicit sample. Then each of our hyperplanes contains **exactly** its assigned eight nodes; two cannot coincide because their union has twelve nodes; each pair meets in exactly its four contact nodes and no node lies on all three. Their complement is the three coordinate axes. The canonical polar projection is the norm coordinate projection, the three Q/P commutators have the prescribed exactly-two pattern, and the eight projected distinct points determine each smooth P conic uniquely by Bézout. Consequently these hyperplanes give a qualifying intrinsic commutation card, with no need for an independent physical symmetric determinant chart.

Intersect this open with the nonempty open of intrinsic uniqueness from the preceding theorem. The ambient four-parameter family is irreducible, so the intersection is nonempty. **Every member of that resulting open has exactly one intrinsic marked three-node set. Any Q-form projectively equivalent to it has nontransitive Galois action on its fifteen nodes.** The previously needed physical-chart-existence qualification has been removed for this open. The theorem relies on the exactly-two grid and full-rank gluing, and does not settle the proper exceptional locus or the branches with different commutation patterns. It does not establish a general primitive-recursive cubic algorithm.
